import { DEFAULT_POWER_ID, OUTPUT_FPS, getPowerById } from "./config.js";
import { MediaPipeTracker } from "./tracker.js";
import { GestureDetector } from "./gestures.js";
import { CleanBackgroundManager } from "./background.js";
import { ThreeFXRenderer } from "./three-fx.js";
import { createHeroes } from "./heroes.js";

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
    this.powers = createHeroes();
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
      this.threeFX?.hideAll();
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
    this.threeFX?.hideAll();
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
    this.threeFX?.hideAll();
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

    const countdownRem = this.background.update(video, nowMs, dt);

    const activePower = this.currentActivePower;
    const needSeg = Boolean(activePower?.active && activePower.needsSegmentation());
    const tracking = this.tracker.detect(video, nowMs, needSeg);

    const gestureRes = this.gestures.update({
      tracking,
      activePowerId: this.activePowerId,
      enabled: this.gesturesEnabled && !this.background.countdownActive && !activePower?.active,
      nowMs,
    });
    if (gestureRes.triggeredPowerId) {
      this.triggerPower(gestureRes.triggeredPowerId, {
        anchor: gestureRes.anchor || gestureRes.spinCenter,
      });
    }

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
        this.threeFX.hideAll();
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
      ctx.drawImage(video, 0, 0, w, h);
    } else if (typeof powerState.wipeTopY === "number" && powerState.wipeTopY >= 0) {
      // DEFINITIVE TOP-TO-BOTTOM GREEN DISC WIPE (13.6s in video!)
      // Clean empty room ABOVE wipeTopY; live masked person BELOW wipeTopY!
      this.background.drawCleanBackground(ctx, w, h, video);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, powerState.wipeTopY, w, Math.max(0, h - powerState.wipeTopY));
      ctx.clip();
      ctx.drawImage(video, 0, 0, w, h);
      const glCanvas = this.threeFX.render();
      ctx.drawImage(glCanvas, 0, 0, w, h);
      ctx.restore();
      this.currentActivePower?.draw2DOverlay(ctx, w, h, powerState.overlay);
    } else if (typeof powerState.wipeRightX === "number" && powerState.wipeRightX >= 0) {
      // SNAP-TO-ASH SILHOUETTE DISINTEGRATION WIPE
      this.background.drawCleanBackground(ctx, w, h, video);
      const personCanvas = this.background.extractPersonCanvas(
        video,
        tracking.personMask,
        tracking.maskWidth,
        tracking.maskHeight
      );
      if (personCanvas && powerState.vanishAlpha > 0.01) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, Math.max(0, powerState.wipeRightX), h);
        ctx.clip();
        ctx.globalAlpha = powerState.vanishAlpha;
        ctx.drawImage(personCanvas, 0, 0, w, h);
        ctx.restore();
      }
      this.currentActivePower?.draw2DOverlay(ctx, w, h, powerState.overlay);
    } else if (powerState.drawPortalBehindPerson) {
      // SORCERER'S PORTAL LAYER ORDER:
      // 1) Clean room background -> 2) Beach oval portal -> 3) Person pulled in -> 4) Suction streaks & sparks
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
            ctx.rotate(tr.rotation || 0);
            ctx.scale(tr.scale, tr.scale);
            ctx.translate(-tr.centerX, -tr.centerY);
          }
          ctx.drawImage(personCanvas, 0, 0, w, h);
          ctx.restore();
        }
      }
      this.currentActivePower?.draw2DOverlay(ctx, w, h, powerState.overlay);
    } else {
      // Standard power layer order (Optic Blast, Steel Mask transform, Bifrost, Telepath, Claws, Gold Rings)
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
            const oy = powerState.personOffsetY || 0;
            // Telepath ghost afterimage trails
            if (powerState.ghostSpread > 0.5) {
              ctx.save();
              ctx.globalCompositeOperation = "screen";
              ctx.globalAlpha = powerState.vanishAlpha * 0.42;
              ctx.drawImage(personCanvas, -powerState.ghostSpread, oy, w, h);
              ctx.drawImage(personCanvas, powerState.ghostSpread, oy, w, h);
              ctx.restore();
            }
            ctx.save();
            ctx.globalAlpha = powerState.vanishAlpha;
            ctx.drawImage(personCanvas, 0, oy, w, h);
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

    if (gestureRes.holdingPowerId && gestureRes.anchor && gestureRes.progress > 0) {
      this._drawHoldRing(
        ctx,
        gestureRes.anchor.x * w,
        gestureRes.anchor.y * h,
        gestureRes.progress,
        getPowerById(gestureRes.holdingPowerId).accent
      );
    }

    if (this.showDebug) {
      this._drawDebugLandmarks(ctx, w, h, tracking);
    }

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
    // Subtle dark backing scrim for legibility over bright rooms
    ctx.fillStyle = "rgba(9, 9, 11, 0.52)";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(244, 244, 245, 0.16)";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = accent || "#f4f4f5";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(x, y, 22, -Math.PI / 2, -Math.PI / 2 + progress * Math.PI * 2);
    ctx.stroke();

    // Inner precision dot
    ctx.fillStyle = "#f4f4f5";
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawCountdown(ctx, w, h, remainingSec) {
    const sec = Math.ceil(remainingSec);
    const frac = remainingSec - Math.floor(remainingSec);
    const cx = w * 0.5;
    const cy = h * 0.5;

    ctx.save();
    ctx.fillStyle = "rgba(9, 9, 11, 0.58)";
    ctx.fillRect(0, 0, w, h);

    // Subtle matte center badge
    ctx.fillStyle = "rgba(17, 17, 19, 0.72)";
    ctx.beginPath();
    ctx.arc(cx, cy, 62, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 62, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#f4f4f5";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(cx, cy, 62, -Math.PI / 2, -Math.PI / 2 + Math.max(0.01, frac) * Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#f4f4f5";
    ctx.font = "500 54px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(sec), cx, cy + 2);

    ctx.font = "500 16px -apple-system, BlinkMacSystemFont, Inter, system-ui, sans-serif";
    ctx.fillStyle = "rgba(244, 244, 245, 0.88)";
    ctx.fillText("Step out of frame to capture clean plate", cx, cy + 96);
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
