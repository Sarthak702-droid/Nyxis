import {
  FaceLandmarker,
  HandLandmarker,
  ImageSegmenter,
} from "@mediapipe/tasks-vision";

// Capture the classic-script ModuleFactory immediately on module load
// so we never trigger dynamic <script> injection (which violates Meet's Trusted Types).
let cachedModuleFactory =
  typeof globalThis !== "undefined" && globalThis.ModuleFactory
    ? globalThis.ModuleFactory
    : null;

export function captureModuleFactory(factory) {
  if (typeof factory === "function") {
    cachedModuleFactory = factory;
  } else if (typeof globalThis !== "undefined" && typeof globalThis.ModuleFactory === "function") {
    cachedModuleFactory = globalThis.ModuleFactory;
  }
  return cachedModuleFactory;
}

function getOrCaptureFactory() {
  if (!cachedModuleFactory) {
    captureModuleFactory();
  }
  if (!cachedModuleFactory) {
    throw new Error(
      "MediaPipe ModuleFactory not found. Ensure assets/mediapipe/wasm/vision_wasm_internal.js loads before the engine."
    );
  }
  return cachedModuleFactory;
}

async function fetchAssetBytes(url, relativePath, assetFetcher) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return new Uint8Array(await res.arrayBuffer());
  } catch (err) {
    if (typeof assetFetcher === "function") {
      const buf = await assetFetcher(relativePath);
      if (buf) return new Uint8Array(buf);
    }
    throw err;
  }
}

export class MediaPipeTracker {
  constructor({ baseUrl, assetFetcher = null, onStatus = () => {} }) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
    this.assetFetcher = assetFetcher;
    this.onStatus = onStatus;

    this.faceLandmarker = null;
    this.handLandmarker = null;
    this.imageSegmenter = null;

    this.ready = false;
    this.loading = false;
    this.delegate = "GPU";
    this.lastError = null;

    this.lastTimestampMs = -1;
    this.lastSegTimeMs = 0;
    this.segIntervalMs = 33; // ~30Hz max

    this.latest = {
      faceLandmarks: null,
      faceMatrix: null,
      hands: [],
      handedness: [],
      personMask: null,
      maskWidth: 0,
      maskHeight: 0,
      trackingActive: false,
    };
  }

  async init() {
    if (this.ready || this.loading) return;
    this.loading = true;
    this.lastError = null;

    try {
      this.onStatus({ phase: "loading", message: "Loading local MediaPipe WASM & models…" });
      const factory = getOrCaptureFactory();

      const wasmPath = `${this.baseUrl}/wasm/vision_wasm_internal.wasm`;
      // Pre-fetch model bytes once so both GPU & CPU fallback reuse them with zero double-fetch
      const [faceModel, handModel, segModel] = await Promise.all([
        fetchAssetBytes(
          `${this.baseUrl}/face_landmarker.task`,
          "assets/mediapipe/face_landmarker.task",
          this.assetFetcher
        ),
        fetchAssetBytes(
          `${this.baseUrl}/hand_landmarker.task`,
          "assets/mediapipe/hand_landmarker.task",
          this.assetFetcher
        ),
        fetchAssetBytes(
          `${this.baseUrl}/selfie_segmenter.tflite`,
          "assets/mediapipe/selfie_segmenter.tflite",
          this.assetFetcher
        ),
      ]);

      // Create tasks sequentially because MediaPipe consumes and clears self.ModuleFactory each time
      const createFileset = () => {
        globalThis.ModuleFactory = factory;
        return {
          wasmLoaderPath: "", // Falsy skips dynamic <script> tag creation (Trusted Types safe!)
          wasmBinaryPath: wasmPath,
        };
      };

      // Try GPU first, fall back to CPU automatically if WebGL delegate fails
      const tryCreate = async (delegate) => {
        const face = await FaceLandmarker.createFromOptions(createFileset(), {
          baseOptions: { modelAssetBuffer: faceModel.slice(), delegate },
          runningMode: "VIDEO",
          numFaces: 1,
          outputFacialTransformationMatrixes: true,
          outputFaceBlendshapes: false,
          minFaceDetectionConfidence: 0.45,
          minFacePresenceConfidence: 0.45,
          minTrackingConfidence: 0.45,
        });

        const hand = await HandLandmarker.createFromOptions(createFileset(), {
          baseOptions: { modelAssetBuffer: handModel.slice(), delegate },
          runningMode: "VIDEO",
          numHands: 2,
          minHandDetectionConfidence: 0.45,
          minHandPresenceConfidence: 0.45,
          minTrackingConfidence: 0.45,
        });

        const seg = await ImageSegmenter.createFromOptions(createFileset(), {
          baseOptions: { modelAssetBuffer: segModel.slice(), delegate },
          runningMode: "VIDEO",
          outputCategoryMask: false,
          outputConfidenceMasks: true,
        });

        return { face, hand, seg };
      };

      try {
        const created = await tryCreate("GPU");
        this.faceLandmarker = created.face;
        this.handLandmarker = created.hand;
        this.imageSegmenter = created.seg;
        this.delegate = "GPU";
      } catch (gpuErr) {
        console.warn("[MCM] MediaPipe GPU delegate failed, falling back to CPU:", gpuErr);
        const created = await tryCreate("CPU");
        this.faceLandmarker = created.face;
        this.handLandmarker = created.hand;
        this.imageSegmenter = created.seg;
        this.delegate = "CPU";
      } finally {
        // Don't leave stray ModuleFactory global lingering on Google Meet
        try {
          globalThis.ModuleFactory = undefined;
        } catch {
          // ignore
        }
      }

      this.ready = true;
      this.onStatus({
        phase: "ready",
        delegate: this.delegate,
        message: `Tracking ready (${this.delegate})`,
      });
    } catch (err) {
      this.lastError = err?.message || String(err);
      console.error("[MCM] MediaPipe init failed:", err);
      this.onStatus({ phase: "error", message: `Tracking error: ${this.lastError}` });
    } finally {
      this.loading = false;
    }
  }

  /**
   * Process a video frame synchronously.
   * @param {HTMLVideoElement} video
   * @param {number} timestampMs
   * @param {boolean} needSegmentation Only run segmentation when compositing clean bg or vanish FX
   */
  detect(video, timestampMs, needSegmentation = false) {
    if (!this.ready || !video || video.readyState < 2 || video.videoWidth === 0) {
      return this.latest;
    }

    // MediaPipe requires strictly monotonically increasing timestamps
    const ts = Math.max(timestampMs, this.lastTimestampMs + 1);
    this.lastTimestampMs = ts;

    try {
      const faceResult = this.faceLandmarker.detectForVideo(video, ts);
      if (faceResult?.faceLandmarks?.length) {
        this.latest.faceLandmarks = faceResult.faceLandmarks[0];
        this.latest.faceMatrix = faceResult.facialTransformationMatrixes?.[0]?.data || null;
      } else {
        this.latest.faceLandmarks = null;
        this.latest.faceMatrix = null;
      }

      const handResult = this.handLandmarker.detectForVideo(video, ts);
      this.latest.hands = handResult?.landmarks || [];
      this.latest.handedness = handResult?.handedness || [];

      if (needSegmentation && this.imageSegmenter && ts - this.lastSegTimeMs >= this.segIntervalMs) {
        this.lastSegTimeMs = ts;
        this.imageSegmenter.segmentForVideo(video, ts, (segResult) => {
          const masks = segResult?.confidenceMasks;
          if (masks && masks.length > 0) {
            // selfie_segmenter outputs 1 confidence mask (person probability in [0, 1])
            const mask = masks[0];
            const data = mask.getAsFloat32Array();
            if (!this.latest.personMask || this.latest.personMask.length !== data.length) {
              this.latest.personMask = new Float32Array(data.length);
            }
            this.latest.personMask.set(data);
            this.latest.maskWidth = mask.width;
            this.latest.maskHeight = mask.height;
          }
        });
      }

      this.latest.trackingActive = true;
    } catch (err) {
      console.warn("[MCM] Frame detection error:", err);
    }

    return this.latest;
  }

  dispose() {
    this.ready = false;
    try {
      this.faceLandmarker?.close();
      this.handLandmarker?.close();
      this.imageSegmenter?.close();
    } catch {
      // ignore
    }
    this.faceLandmarker = null;
    this.handLandmarker = null;
    this.imageSegmenter = null;
  }
}
