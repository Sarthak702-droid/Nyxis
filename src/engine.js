import {
  DEFAULT_POWER_ID,
  OUTPUT_FPS,
  getPowerById,
} from "./config.js";
import { MediaPipeTracker } from "./tracker.js";
import { GestureDetector } from "./gestures.js";
import { CleanBackgroundManager } from "./background.js";
import { ThreeFXRenderer } from "./three-fx.js";
import { OpticBlastPower } from "./powers/optic-blast.js";
import { SorcererPortalPower } from "./powers/sorcerer-portal.js";

export class MainCharacterEngine {
  constructor({
    baseUrl,
    assetFetcher = null,
    outputCanvas = null,
    onStateChange = () => {},
  }) {
    this.baseUrl = baseUrl;
    this.onStateChange = onStateChange;

    this.canvas = outputCanvas || document.createElement("canvas");
    this.canvas.width = 1280;
    this.canvas.height = 720;
    this.ctx = this.canvas.getContext("2d", { alpha: false });

    this.video = null;
    this.running = false;
    this.rafId = 0;
    this.fallbackTimer = 0;
    this.lastFrameMs = 0;
    this.startMs = performance.now();

    this.activePowerId = DEFAULT_POWER_ID;
    this.gesturesEnabled = true;
    this.showDebug = false;
    this.mirrorInput = false;

    this.tracker = new MediaPipeTracker({
      baseUrl,
      assetFetcher,
      onStatus: (status) => {
        this.trackingStatus = status;
        this._emitState();
      },
    });
    this.trackingStatus = { phase: "idle", message: "Waiting for camera…" };

    this.gestures = new GestureDetector();
    this.background = new CleanBackgroundManager();
    this.background.onStateChange = () => this._emitState();

    this.threeFX = null;
    this.powers = {
      "optic-blast": new OpticBlastPower(),
      "sorcerer-portal": new SorcererPortalPower(),
    };
    this.currentActivePower = null;
    this.outputStream = null;
  }

  _ensureThreeFX() {
    if (!this.threeFX) {
      this.threeFX = new ThreeFXRenderer(this.canvas.width, this.canvas.height);
    }
  }

  _emitState() {
    this.onStateChange(this.getState());
  }

  getState() {
    return {
      activePowerId: this.activePowerId,
      gesturesEnabled: this.gesturesEnabled,
      hasCleanBg: this.background.hasCleanBg,
      countdownActive: this.background.countdownActive,
      countdownSec: this.background.countdownActive ? this.background.lastDisplayedSec : 0,
      powerRunning: Boolean(this.currentActivePower?.active),
      trackingStatus: this.trackingStatus,
      showDebug: this.showDebug,
      hasFace: Boolean(this.tracker.latest.faceLandmarks),
      handCount: this.tracker.latest.hands?.length || 0,
    };
  }

  setPower(powerId) {
    const info = getPowerById(powerId);
    if (!info) return;
    if (this.currentActivePower && this.currentActivePower.id !== info.id) {
      this.currentActivePower.stop();
      this.currentActivePower = null;
    }
    this.activePowerId = info.id;
    this.gestures.resetHold();
    this._emitState();
  }

  setGesturesEnabled(enabled) {
    this.gesturesEnabled = Boolean(enabled);
    if (!this.gesturesEnabled) this.gestures.resetHold();
    this._emitState();
  }

  setShowDebug(enabled) {
    this.showDebug = Boolean(enabled);
    this._emitState();
  }

  triggerPower(powerId = this.activePowerId, options = {}) {
    const info = getPowerById(powerId);
    const power = this.powers[info.id];
    if (!power) return false;

    if (this.currentActivePower && this.currentActivePower !== power) {
      this.currentActivePower.stop();
    }
    this.activePowerId = info.id;
    this.currentActivePower = power;
    power.trigger(options);
    this._emitState();
    return true;
  }

  stopPower() {
    if (this.currentActivePower) {
      this.currentActivePower.stop();
      this.currentActivePower = null;
    }
    if (this.threeFX) {
      this.threeFX.setOpticBlast({ visible: false, time: 0 });
      this.threeFX.setSorcererPortal({ visible: false, time: 0 });
    }
    this._emitState();
  }

  startCleanBgCapture() {
    this.background.startCountdown();
  }

  clearCleanBg() {
    this.background.clear();
  }

  attachVideo(videoEl) {
    this.video = videoEl;
    if (videoEl.videoWidth > 0 && videoEl.videoHeight > 0) {
      this._syncDimensions(videoEl.videoWidth, videoEl.videoHeight);
    }
    if (!this.tracker.ready && !this.tracker.loading) {
      this.tracker.init();
    }
    this._ensureThreeFX();
    this.start();
  }

  captureStream(fps = OUTPUT_FPS) {
    if (!this.outputStream) {
      this.outputStream = this.canvas.captureStream(fps);
    }
    return this.outputStream;
  }

  _syncDimensions(w, h) {
    if (!w || !h) return;
    // Cap internal canvas resolution at 1280x720 for consistent 30fps performance
    const maxW = 1280;
    const scale = w > maxW ? maxW / w : 1;
    const targetW = Math.round(w * scale);
    const targetH = Math.round(h * scale);

    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
      this.threeFX?.resize(targetW, targetH);
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastFrameMs = performance.now();

    const tick = () => {
      if (!this.running) return;
      this._renderFrame(performance.now());
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);

    // Light keep-alive timer for backgrounded tabs where rAF throttles
    this.fallbackTimer = window.setInterval(() => {
      if (!this.running) return;
      if (performance.now() - this.lastFrameMs > 90) {
        this._renderFrame(performance.now());
      }
    }, Math.round(1000 / OUTPUT_FPS));
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.rafId);
    clearInterval(this.fallbackTimer);
  }

  _renderFrame(nowMs) {
    const dt = Math.min(0.08, Math.max(0.001, (nowMs - this.lastFrameMs) / 1000));
    this.lastFrameMs = nowMs;
    const time = (nowMs - this.startMs) / 1000;

    const video = this.video;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    if (!video || video.readyState < 2 || video.videoWidth === 0) {
      ctx.fillStyle = "#0b0f17";
      ctx.fillRect(0, 0, w, h);
      return;
    }

    this._syncDimensions(video.videoWidth, video.videoHeight);
    this._ensureThreeFX();

    // Update clean background countdown & snapshot flash
    const countdownRem = this.background.update(video, nowMs, dt);

    // Detect landmarks + optional segmentation
    const activePower = this.currentActivePower;
    const needSeg = Boolean(activePower?.active && activePower.needsSegmentation());
    const tracking = this.tracker.detect(video, nowMs, needSeg);

    // Evaluate gesture triggers (0.6s hold)
    const gestureRes = this.gestures.update({
      tracking,
      activePowerId: this.activePowerId,
      enabled: this.gesturesEnabled && !this.background.countdownActive && !activePower?.active,
      nowMs,
    });
    if (gestureRes.triggeredPowerId) {
      this.triggerPower(gestureRes.triggeredPowerId, {
        anchor: gestureRes.spinCenter || gestureRes.anchor,
      });
    }

    // Render active power state
    let powerState = { active: false, vanishAlpha: 1, shakeX: 0, shakeY: 0, overlay: null };
    if (this.currentActivePower?.active) {
      powerState = this.currentActivePower.update({
        dt,
        time,
        tracking,
        threeFX: this.threeFX,
        width: w,
        height: h,
      });
      if (!powerState.active) {
        this.currentActivePower = null;
        this._emitState();
      }
    }

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    if (powerState.shakeX || powerState.shakeY) {
      ctx.translate(powerState.shakeX, powerState.shakeY);
    }

    if (!powerState.active) {
      // Zero-overhead clean passthrough video
      ctx.drawImage(video, 0, 0, w, h);
    } else if (powerState.drawPortalBehindPerson) {
      // Sorcerer's Portal layer order:
      // 1) Clean room background
      // 2) Three.js GLSL fiery portal + cosmic sanctum destination backdrop
      // 3) Segmented person pulled/shrunk into portal
      // 4) Spark streaks & warm lighting overlay
      this.background.drawCleanBackground(ctx, w, h, video);
      const glCanvas = this.threeFX.render();
      ctx.drawImage(glCanvas, 0, 0, w, h);

      if (powerState.vanishAlpha > 0.01) {
        const personCanvas = this.background.extractPersonCanvas(
          video,
          tracking.personMask,
          tracking.maskWidth,
          tracking.maskHeight
        );
        if (personCanvas) {
          ctx.save();
          ctx.globalAlpha = powerState.vanishAlpha;
          if (powerState.personTransform) {
            const tr = powerState.personTransform;
            ctx.translate(tr.centerX, tr.centerY);
            ctx.rotate(tr.rotation);
            ctx.scale(tr.scale, tr.scale);
            ctx.translate(-tr.centerX, -tr.centerY);
          }
          ctx.drawImage(personCanvas, 0, 0, w, h);
          ctx.restore();
        }
      }
      this.currentActivePower?.draw2DOverlay(ctx, w, h, powerState.overlay);
    } else {
      // Optic Blast layer order:
      // 1) Clean room background (visible as user vanishes)
      // 2) Live camera or segmented person cutout fading out
      // 3) Three.js 3D Ruby Visor + Volumetric GLSL Beam
      // 4) Face glow, embers, and impact flash
      if (powerState.vanishAlpha < 0.999) {
        this.background.drawCleanBackground(ctx, w, h, video);
        if (powerState.vanishAlpha > 0.01) {
          const personCanvas = this.background.extractPersonCanvas(
            video,
            tracking.personMask,
            tracking.maskWidth,
            tracking.maskHeight
          );
          if (personCanvas) {
            ctx.save();
            ctx.globalAlpha = powerState.vanishAlpha;
            ctx.drawImage(personCanvas, 0, 0, w, h);
            ctx.restore();
          }
        }
      } else {
        ctx.drawImage(video, 0, 0, w, h);
      }

      const glCanvas = this.threeFX.render();
      ctx.drawImage(glCanvas, 0, 0, w, h);
      this.currentActivePower?.draw2DOverlay(ctx, w, h, powerState.overlay);
    }

    ctx.restore();

    // Gesture 0.6s hold progress ring
    if (gestureRes.holdingPowerId && gestureRes.anchor && gestureRes.progress > 0) {
      this._drawHoldRing(
        ctx,
        gestureRes.anchor.x * w,
        gestureRes.anchor.y * h,
        gestureRes.progress,
        getPowerById(gestureRes.holdingPowerId).accent
      );
    }

    // Optional tracking overlay (for practice.html debugging)
    if (this.showDebug) {
      this._drawDebugLandmarks(ctx, w, h, tracking);
    }

    // Clean background countdown overlay & shutter flash
    if (countdownRem > 0) {
      this._drawCountdown(ctx, w, h, countdownRem);
    }
    if (this.background.flashAlpha > 0.01) {
      ctx.fillStyle = `rgba(255, 255, 255, ${this.background.flashAlpha})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  _drawHoldRing(ctx, x, y, progress, accent) {
    ctx.save();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(x, y, 26, -Math.PI / 2, -Math.PI / 2 + progress * Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  _drawCountdown(ctx, w, h, remainingSec) {
    const sec = Math.ceil(remainingSec);
    const frac = remainingSec - Math.floor(remainingSec);
    const cx = w * 0.5;
    const cy = h * 0.5;

    ctx.save();
    ctx.fillStyle = "rgba(8, 12, 22, 0.45)";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(cx, cy, 74, -Math.PI / 2, -Math.PI / 2 + Math.max(0.01, frac) * Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 68px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(sec), cx, cy + 2);

    ctx.font = "600 22px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillText("Step out of frame for clean background", cx, cy + 114);
    ctx.restore();
  }

  _drawDebugLandmarks(ctx, w, h, tracking) {
    ctx.save();
    if (tracking.faceLandmarks) {
      ctx.fillStyle = "rgba(56, 189, 248, 0.7)";
      for (let i = 0; i < tracking.faceLandmarks.length; i += 6) {
        const pt = tracking.faceLandmarks[i];
        ctx.fillRect(pt.x * w - 1.5, pt.y * h - 1.5, 3, 3);
      }
      // Highlight eyes & temples
      ctx.fillStyle = "#ff2a3c";
      for (const idx of [33, 263, 127, 356, 1]) {
        const pt = tracking.faceLandmarks[idx];
        if (!pt) continue;
        ctx.beginPath();
        ctx.arc(pt.x * w, pt.y * h, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (tracking.hands?.length) {
      for (const hand of tracking.hands) {
        ctx.fillStyle = "rgba(255, 165, 30, 0.9)";
        for (const pt of hand) {
          ctx.beginPath();
          ctx.arc(pt.x * w, pt.y * h, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  dispose() {
    this.stop();
    this.tracker.dispose();
    this.threeFX?.dispose();
  }
}
