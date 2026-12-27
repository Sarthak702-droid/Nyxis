import {
  MSG_SOURCE_BRIDGE,
  MSG_SOURCE_ENGINE,
  OUTPUT_FPS,
} from "./config.js";
import { captureModuleFactory } from "./tracker.js";
import { MainCharacterEngine } from "./engine.js";

// Immediately capture the classic-script MediaPipe factory before anything clears or overwrites it
captureModuleFactory();

const pendingAssetRequests = new Map();
let reqSeq = 1;
let mediapipeBaseUrl = null;
let engine = null;
let activeCameraStream = null;
let hiddenVideo = null;
let hookInstalled = false;

function postToBridge(payload) {
  window.postMessage({ source: MSG_SOURCE_ENGINE, ...payload }, "*");
}

function requestAssetFromBridge(relativePath) {
  return new Promise((resolve, reject) => {
    const requestId = reqSeq++;
    const timer = setTimeout(() => {
      pendingAssetRequests.delete(requestId);
      reject(new Error(`Timed out fetching ${relativePath} via bridge`));
    }, 15000);

    pendingAssetRequests.set(requestId, { resolve, reject, timer });
    postToBridge({ type: "request-asset", requestId, relativePath });
  });
}

function ensureEngine() {
  if (engine) return engine;
  if (!mediapipeBaseUrl) {
    // Request config if bridge hasn't posted yet
    postToBridge({ type: "request-config" });
    return null;
  }

  engine = new MainCharacterEngine({
    baseUrl: mediapipeBaseUrl,
    assetFetcher: requestAssetFromBridge,
    onStateChange: (state) => postToBridge({ type: "state", state }),
  });
  return engine;
}

function installGetUserMediaHook() {
  if (hookInstalled) return;
  if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
    return;
  }
  hookInstalled = true;

  const originalGetUserMedia = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);

  navigator.mediaDevices.getUserMedia = async function (constraints) {
    const rawStream = await originalGetUserMedia(constraints);

    // Leave audio-only calls untouched
    if (!constraints || !constraints.video || rawStream.getVideoTracks().length === 0) {
      return rawStream;
    }

    try {
      const eng = ensureEngine();
      if (!eng) {
        console.warn("[MCM] Base URL not ready yet; passing through raw camera stream.");
        return rawStream;
      }

      if (!hiddenVideo) {
        hiddenVideo = document.createElement("video");
        hiddenVideo.muted = true;
        hiddenVideo.playsInline = true;
        hiddenVideo.autoplay = true;
        hiddenVideo.style.cssText =
          "position:fixed;left:-9999px;top:-9999px;width:2px;height:2px;opacity:0;pointer-events:none;";
        (document.documentElement || document.body).appendChild(hiddenVideo);
      }

      // Stop previous raw video tracks if Meet switches cameras
      if (activeCameraStream && activeCameraStream !== rawStream) {
        activeCameraStream.getVideoTracks().forEach((t) => {
          try {
            t.stop();
          } catch {
            // ignore
          }
        });
      }
      activeCameraStream = rawStream;
      hiddenVideo.srcObject = rawStream;
      await hiddenVideo.play().catch(() => {});

      eng.attachVideo(hiddenVideo);
      const canvasStream = eng.captureStream(OUTPUT_FPS);
      const canvasVideoTrack = canvasStream.getVideoTracks()[0];

      // Mirror real video track settings/stop lifecycle cleanly so Meet's camera toggle works
      const realVideoTrack = rawStream.getVideoTracks()[0];
      if (canvasVideoTrack && realVideoTrack) {
        const origStop = canvasVideoTrack.stop.bind(canvasVideoTrack);
        canvasVideoTrack.stop = () => {
          try {
            realVideoTrack.stop();
          } catch {
            // ignore
          }
          try {
            origStop();
          } catch {
            // ignore
          }
        };
      }

      const outStream = new MediaStream();
      if (canvasVideoTrack) outStream.addTrack(canvasVideoTrack);
      for (const audioTrack of rawStream.getAudioTracks()) {
        outStream.addTrack(audioTrack);
      }

      postToBridge({ type: "camera-hooked", active: true });
      postToBridge({ type: "state", state: eng.getState() });
      return outStream;
    } catch (err) {
      console.error("[MCM] Failed to wrap getUserMedia stream, falling back to raw:", err);
      return rawStream;
    }
  };
}

// Listen for configuration, commands, and asset bytes from ISOLATED world bridge
window.addEventListener("message", (event) => {
  if (event.source !== window) return;
  const data = event.data;
  if (!data || data.source !== MSG_SOURCE_BRIDGE) return;

  switch (data.type) {
    case "init-config":
      mediapipeBaseUrl = data.mediapipeBaseUrl;
      const eng = ensureEngine();
      if (eng) {
        if (typeof data.activePowerId === "string") eng.setPower(data.activePowerId);
        if (typeof data.gesturesEnabled === "boolean") eng.setGesturesEnabled(data.gesturesEnabled);
        postToBridge({ type: "state", state: eng.getState() });
      }
      break;

    case "asset-data": {
      const pending = pendingAssetRequests.get(data.requestId);
      if (pending) {
        clearTimeout(pending.timer);
        pendingAssetRequests.delete(data.requestId);
        if (data.error) pending.reject(new Error(data.error));
        else pending.resolve(data.buffer);
      }
      break;
    }

    case "set-power":
      ensureEngine()?.setPower(data.powerId);
      break;

    case "trigger-power":
      ensureEngine()?.triggerPower(data.powerId);
      break;

    case "stop-power":
      ensureEngine()?.stopPower();
      break;

    case "capture-bg":
      ensureEngine()?.startCleanBgCapture();
      break;

    case "clear-bg":
      ensureEngine()?.clearCleanBg();
      break;

    case "set-gestures":
      ensureEngine()?.setGesturesEnabled(data.enabled);
      break;

    default:
      break;
  }
});

// Hook immediately at document_start before Meet initializes WebRTC
installGetUserMediaHook();
postToBridge({ type: "engine-ready" });
