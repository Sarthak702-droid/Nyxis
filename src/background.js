import { CLEAN_BG_COUNTDOWN_S } from "./config.js";

export class CleanBackgroundManager {
  constructor() {
    this.cleanCanvas = document.createElement("canvas");
    this.cleanCtx = this.cleanCanvas.getContext("2d");
    this.hasCleanBg = false;

    this.personCanvas = document.createElement("canvas");
    this.personCtx = this.personCanvas.getContext("2d");

    this.maskCanvas = document.createElement("canvas");
    this.maskCtx = this.maskCanvas.getContext("2d");
    this.maskImageData = null;

    this.countdownActive = false;
    this.countdownEndMs = 0;
    this.lastDisplayedSec = 0;
    this.flashAlpha = 0;
    this.onStateChange = () => {};
  }

  startCountdown(durationSec = CLEAN_BG_COUNTDOWN_S) {
    this.countdownActive = true;
    this.countdownEndMs = performance.now() + durationSec * 1000;
    this.lastDisplayedSec = durationSec;
    this.onStateChange({
      countdownActive: true,
      countdownSec: durationSec,
      hasCleanBg: this.hasCleanBg,
    });
  }

  cancelCountdown() {
    if (!this.countdownActive) return;
    this.countdownActive = false;
    this.onStateChange({
      countdownActive: false,
      countdownSec: 0,
      hasCleanBg: this.hasCleanBg,
    });
  }

  clear() {
    this.hasCleanBg = false;
    this.cleanCtx.clearRect(0, 0, this.cleanCanvas.width, this.cleanCanvas.height);
    this.onStateChange({
      countdownActive: false,
      countdownSec: 0,
      hasCleanBg: false,
    });
  }

  captureNow(video) {
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) return false;
    this.cleanCanvas.width = video.videoWidth;
    this.cleanCanvas.height = video.videoHeight;
    this.cleanCtx.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
    this.hasCleanBg = true;
    this.countdownActive = false;
    this.flashAlpha = 0.85;
    this.onStateChange({
      countdownActive: false,
      countdownSec: 0,
      hasCleanBg: true,
      justCaptured: true,
    });
    return true;
  }

  update(video, nowMs, dt) {
    if (this.flashAlpha > 0) {
      this.flashAlpha = Math.max(0, this.flashAlpha - dt * 2.8);
    }

    if (!this.countdownActive) return 0;

    const remainingMs = this.countdownEndMs - nowMs;
    if (remainingMs <= 0) {
      this.captureNow(video);
      return 0;
    }

    const sec = Math.ceil(remainingMs / 1000);
    if (sec !== this.lastDisplayedSec) {
      this.lastDisplayedSec = sec;
      this.onStateChange({
        countdownActive: true,
        countdownSec: sec,
        hasCleanBg: this.hasCleanBg,
      });
    }
    return remainingMs / 1000;
  }

  /**
   * Builds a transparent canvas containing only the segmented person silhouette.
   */
  extractPersonCanvas(video, personMask, maskWidth, maskHeight) {
    const w = video.videoWidth;
    const h = video.videoHeight;
    if (!w || !h) return null;

    if (this.personCanvas.width !== w || this.personCanvas.height !== h) {
      this.personCanvas.width = w;
      this.personCanvas.height = h;
    }

    if (!personMask || !maskWidth || !maskHeight) {
      // Fallback: full video frame if segmentation mask isn't ready yet
      this.personCtx.clearRect(0, 0, w, h);
      this.personCtx.drawImage(video, 0, 0, w, h);
      return this.personCanvas;
    }

    if (this.maskCanvas.width !== maskWidth || this.maskCanvas.height !== maskHeight) {
      this.maskCanvas.width = maskWidth;
      this.maskCanvas.height = maskHeight;
      this.maskImageData = this.maskCtx.createImageData(maskWidth, maskHeight);
    }

    const pixels = this.maskImageData.data;
    const len = maskWidth * maskHeight;
    for (let i = 0; i < len; i++) {
      // Smoothstep around 0.45..0.72 for crisp anti-aliased silhouette edges
      const v = personMask[i];
      let a = (v - 0.35) / 0.38;
      if (a < 0) a = 0;
      else if (a > 1) a = 1;
      a = a * a * (3 - 2 * a);
      const p = i * 4;
      pixels[p] = 255;
      pixels[p + 1] = 255;
      pixels[p + 2] = 255;
      pixels[p + 3] = Math.round(a * 255);
    }
    this.maskCtx.putImageData(this.maskImageData, 0, 0);

    const ctx = this.personCtx;
    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(video, 0, 0, w, h);
    ctx.globalCompositeOperation = "destination-in";
    ctx.filter = "blur(2px)";
    ctx.drawImage(this.maskCanvas, 0, 0, w, h);
    ctx.restore();

    return this.personCanvas;
  }

  /**
   * Draws either the captured clean room or a dark cinematic blurred fallback room.
   */
  drawCleanBackground(ctx, width, height, fallbackVideo = null) {
    if (this.hasCleanBg && this.cleanCanvas.width > 0) {
      ctx.drawImage(this.cleanCanvas, 0, 0, width, height);
      return;
    }
    if (fallbackVideo && fallbackVideo.videoWidth > 0) {
      ctx.save();
      ctx.filter = "blur(18px) brightness(0.35)";
      ctx.drawImage(fallbackVideo, -20, -20, width + 40, height + 40);
      ctx.restore();
    } else {
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        width * 0.08,
        width * 0.5,
        height * 0.5,
        width * 0.75
      );
      grad.addColorStop(0, "#1d2230");
      grad.addColorStop(1, "#07090e");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }
  }
}
