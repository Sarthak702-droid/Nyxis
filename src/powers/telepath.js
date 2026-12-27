export class TelepathFadePower {
  constructor() {
    this.id = "telepath";
    this.active = false;
    this.elapsed = 0;
    this.duration = 4.6;
    this.center = { x: 0.5, y: 0.42 };
  }

  trigger() {
    this.active = true;
    this.elapsed = 0;
  }

  stop() {
    this.active = false;
    this.elapsed = 0;
  }

  needsSegmentation() {
    return this.active && this.elapsed >= 0.45 && this.elapsed <= 3.9;
  }

  update({ dt, tracking, width, height }) {
    if (!this.active) return { active: false, vanishAlpha: 1, overlay: null };
    this.elapsed += dt;
    const t = this.elapsed;
    if (t >= this.duration) {
      this.stop();
      return { active: false, vanishAlpha: 1, overlay: null };
    }

    if (tracking?.faceLandmarks?.[1]) {
      this.center = { x: tracking.faceLandmarks[1].x, y: tracking.faceLandmarks[1].y - 0.05 };
    }

    let rippleAlpha = 0;
    let vanishAlpha = 1;
    let ghostSpread = 0;

    if (t < 0.75) {
      rippleAlpha = Math.min(1, t / 0.55);
    } else if (t < 2.65) {
      const p = (t - 0.75) / 1.9;
      rippleAlpha = 1 - p * 0.3;
      vanishAlpha = Math.max(0, 1 - Math.pow(p, 1.35));
      ghostSpread = Math.sin(p * Math.PI) * 34;
    } else if (t < 3.9) {
      rippleAlpha = Math.max(0, 0.7 * (1 - (t - 2.65) / 0.8));
      vanishAlpha = 0;
    } else {
      vanishAlpha = Math.min(1, (t - 3.9) / 0.7);
    }

    return {
      active: true,
      vanishAlpha,
      ghostSpread,
      overlay: {
        t,
        cx: this.center.x * width,
        cy: this.center.y * height,
        rippleAlpha,
      },
    };
  }

  draw2DOverlay(ctx, width, height, o) {
    if (!o || o.rippleAlpha <= 0.02) return;
    ctx.save();
    ctx.globalCompositeOperation = "screen";

    // Soft cyan-violet psychic vignette
    const vg = ctx.createRadialGradient(o.cx, o.cy, 20, o.cx, o.cy, width * 0.55);
    vg.addColorStop(0, `rgba(125, 211, 252, ${0.34 * o.rippleAlpha})`);
    vg.addColorStop(0.5, `rgba(139, 92, 246, ${0.22 * o.rippleAlpha})`);
    vg.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, width, height);

    // Expanding concentric telepathic wave rings
    for (let i = 0; i < 4; i++) {
      const phase = ((o.t * 1.45 + i * 0.25) % 1.0);
      const r = 30 + phase * width * 0.42;
      const a = (1 - phase) * o.rippleAlpha * 0.75;
      ctx.strokeStyle = i % 2 === 0 ? `rgba(56, 189, 248, ${a})` : `rgba(192, 132, 252, ${a})`;
      ctx.lineWidth = 3.5 * (1 - phase * 0.5);
      ctx.beginPath();
      ctx.arc(o.cx, o.cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}
