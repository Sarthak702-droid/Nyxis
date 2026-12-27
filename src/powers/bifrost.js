export class BifrostPower {
  constructor() {
    this.id = "bifrost";
    this.active = false;
    this.elapsed = 0;
    this.duration = 4.6;
    this.centerX = 0.5;
    this.handPos = { x: 0.5, y: 0.2 };
  }

  trigger(options = {}) {
    this.active = true;
    this.elapsed = 0;
    this.centerX = options.anchor?.x ? Math.min(0.7, Math.max(0.3, options.anchor.x)) : 0.5;
    this.handPos = { x: this.centerX, y: 0.18 };
  }

  stop() {
    this.active = false;
    this.elapsed = 0;
  }

  needsSegmentation() {
    return this.active && this.elapsed >= 0.8 && this.elapsed <= 2.3;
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
      this.centerX += (tracking.faceLandmarks[1].x - this.centerX) * Math.min(1, dt * 8);
    }
    if (tracking?.hands?.length) {
      const h = tracking.hands[0][9];
      this.handPos = { x: h.x, y: h.y };
    }

    let charge = 0;
    let warmMix = 0;
    let beamWidthFrac = 0;
    let beamAlpha = 0;
    let ringsAlpha = 0;
    let vanishAlpha = 1;
    let personLiftY = 0;

    if (t < 0.85) {
      // Phase 1: Overhead white-blue/lavender light warming into amber (28.2-28.9s)
      const p = t / 0.85;
      charge = Math.min(1, p * 1.4);
      warmMix = Math.max(0, (p - 0.55) / 0.45);
    } else if (t < 2.15) {
      // Phase 2: Full vertical rainbow shaft + concentric base rings (29.6s)
      const p = (t - 0.85) / 1.3;
      charge = 1 - p * 0.6;
      beamWidthFrac = 0.28 + 0.06 * Math.sin(p * Math.PI);
      beamAlpha = Math.min(1, p * 3.5);
      ringsAlpha = Math.min(1, p * 3.0);
      vanishAlpha = Math.max(0, 1 - Math.pow(p, 1.55));
      personLiftY = -Math.pow(p, 2.0) * height * 0.45;
    } else if (t < 3.45) {
      // Phase 3: Empty chair & room visible behind narrowing residual rainbow shaft (30.3s!)
      const p = (t - 2.15) / 1.3;
      beamWidthFrac = Math.max(0.06, 0.28 * (1 - p * 0.72));
      beamAlpha = Math.max(0, 1 - p * 1.05);
      ringsAlpha = Math.max(0, 1 - p * 1.15);
      vanishAlpha = 0;
    } else if (t < 4.0) {
      vanishAlpha = 0;
    } else {
      vanishAlpha = Math.min(1, (t - 4.0) / 0.6);
    }

    return {
      active: true,
      vanishAlpha,
      personOffsetY: personLiftY,
      shakeX: beamAlpha > 0.5 ? (Math.random() - 0.5) * 6 : 0,
      shakeY: 0,
      overlay: {
        t,
        cx: this.centerX * width,
        hx: this.handPos.x * width,
        hy: this.handPos.y * height,
        charge,
        warmMix,
        beamWidth: beamWidthFrac * width,
        beamAlpha,
        ringsAlpha,
      },
    };
  }

  draw2DOverlay(ctx, width, height, o) {
    if (!o) return;

    // Overhead white-blue -> amber charge bloom
    if (o.charge > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const r = Math.min(width, height) * 0.26;
      const cg = ctx.createRadialGradient(o.hx, o.hy, 8, o.hx, o.hy, r);
      const midColor = o.warmMix > 0.3 ? `rgba(255, 200, 110, ${0.72 * o.charge})` : `rgba(186, 210, 255, ${0.72 * o.charge})`;
      cg.addColorStop(0, `rgba(255, 255, 255, ${0.95 * o.charge})`);
      cg.addColorStop(0.35, midColor);
      cg.addColorStop(1, "rgba(120, 85, 200, 0)");
      ctx.fillStyle = cg;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    // Cooler lavender environmental wash during beam
    if (o.beamAlpha > 0.05) {
      ctx.save();
      ctx.fillStyle = `rgba(92, 68, 152, ${0.18 * o.beamAlpha})`;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    // Massive vertical multicolour Bifrost column (exact left->right palette from 29.6s!)
    if (o.beamAlpha > 0.02 && o.beamWidth > 2) {
      const left = o.cx - o.beamWidth * 0.5;
      ctx.save();
      ctx.globalAlpha = o.beamAlpha;
      ctx.globalCompositeOperation = "screen";

      const grad = ctx.createLinearGradient(left, 0, left + o.beamWidth, 0);
      grad.addColorStop(0.00, "rgba(255, 168, 36, 0)");
      grad.addColorStop(0.10, "rgba(255, 190, 56, 0.85)");  // yellow/orange
      grad.addColorStop(0.22, "rgba(255, 92, 168, 0.90)");  // pink
      grad.addColorStop(0.32, "rgba(235, 42, 145, 0.92)");  // red-magenta
      grad.addColorStop(0.42, "rgba(255, 245, 168, 0.95)"); // pale yellow
      grad.addColorStop(0.50, "rgba(255, 255, 255, 1.00)"); // blinding white center
      grad.addColorStop(0.60, "rgba(130, 255, 195, 0.95)"); // mint green
      grad.addColorStop(0.72, "rgba(38, 226, 232, 0.92)");  // turquoise/cyan
      grad.addColorStop(0.84, "rgba(132, 190, 255, 0.86)"); // pale blue
      grad.addColorStop(0.94, "rgba(138, 86, 240, 0.55)");  // violet
      grad.addColorStop(1.00, "rgba(110, 60, 220, 0)");

      ctx.fillStyle = grad;
      ctx.fillRect(left, 0, o.beamWidth, height);

      // Parallel shimmering vertical energy streaks
      for (let i = 0; i < 20; i++) {
        const u = (i / 19);
        const sx = left + u * o.beamWidth + Math.sin(o.t * 14 + i * 3.1) * 8;
        const sw = 2 + (i % 4) * 2.5;
        ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,0.72)" : "rgba(220,245,255,0.38)";
        ctx.fillRect(sx, 0, sw, height);
      }

      // Soft bottom purple-blue glow base
      const baseGlow = ctx.createRadialGradient(o.cx, height * 0.92, 10, o.cx, height * 0.92, o.beamWidth * 1.45);
      baseGlow.addColorStop(0, `rgba(255, 255, 255, ${0.85 * o.beamAlpha})`);
      baseGlow.addColorStop(0.4, `rgba(145, 92, 255, ${0.55 * o.beamAlpha})`);
      baseGlow.addColorStop(1, "rgba(40, 20, 120, 0)");
      ctx.fillStyle = baseGlow;
      ctx.fillRect(0, height * 0.55, width, height * 0.45);

      ctx.restore();
    }

    // Concentric perspective-flattened white-gold elliptical base rings (29.6s & 30.3s!)
    if (o.ringsAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = o.ringsAlpha;
      ctx.globalCompositeOperation = "screen";
      const cy = height * 0.89;
      for (let i = 0; i < 4; i++) {
        const pulse = 1 + 0.05 * Math.sin(o.t * 10 - i * 1.4);
        const rx = (width * (0.20 + i * 0.095)) * pulse;
        const ry = rx * 0.22;
        ctx.strokeStyle = i % 2 === 0 ? "rgba(255, 250, 232, 0.9)" : "rgba(255, 214, 130, 0.72)";
        ctx.lineWidth = 4 - i * 0.6;
        ctx.shadowColor = "#ffffff";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.ellipse(o.cx, cy - i * 6, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
}
