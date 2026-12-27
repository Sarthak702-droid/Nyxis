export class GoldRingsPower {
  constructor() {
    this.id = "gold-rings";
    this.active = false;
    this.elapsed = 0;
    this.duration = 5.1;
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
    return this.active && this.elapsed >= 1.2 && this.elapsed <= 4.3;
  }

  update({ dt, time, threeFX, width, height }) {
    if (!this.active) {
      threeFX.setGoldRings({ visible: false, time });
      return { active: false, vanishAlpha: 1, overlay: null };
    }
    this.elapsed += dt;
    const t = this.elapsed;
    if (t >= this.duration) {
      this.stop();
      threeFX.setGoldRings({ visible: false, time });
      return { active: false, vanishAlpha: 1, overlay: null };
    }

    let opacity = 0;
    let scale = 1;
    let vanishAlpha = 1;
    let flash = 0;

    if (t < 1.1) {
      const p = t / 1.1;
      opacity = Math.min(1, p * 1.4);
      scale = 0.55 + p * 0.72;
    } else if (t < 2.35) {
      const p = (t - 1.1) / 1.25;
      opacity = 1;
      scale = 1.27 + Math.sin(p * Math.PI) * 0.16;
    } else if (t < 3.15) {
      // Rings contract sharply & vanish you in a warm golden flash!
      const p = (t - 2.35) / 0.8;
      scale = Math.max(0.08, 1.27 * (1 - p * 0.92));
      opacity = 1 - p * 0.35;
      flash = Math.sin(p * Math.PI) * 0.72;
      vanishAlpha = Math.max(0, 1 - Math.pow(p, 1.6));
    } else if (t < 4.35) {
      opacity = 0;
      vanishAlpha = 0;
    } else {
      opacity = 0;
      vanishAlpha = Math.min(1, (t - 4.35) / 0.75);
    }

    threeFX.setGoldRings({
      visible: opacity > 0.02,
      time,
      center: { x: 0.5, y: 0.52 },
      scale,
      opacity,
    });

    return {
      active: true,
      vanishAlpha,
      overlay: { t, flash, opacity },
    };
  }

  draw2DOverlay(ctx, width, height, o) {
    if (!o) return;
    if (o.opacity > 0.04) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const g = ctx.createRadialGradient(width * 0.5, height * 0.52, 20, width * 0.5, height * 0.52, width * 0.48);
      g.addColorStop(0, `rgba(255, 252, 225, ${0.28 * o.opacity})`);
      g.addColorStop(0.5, `rgba(255, 203, 85, ${0.24 * o.opacity})`);
      g.addColorStop(1, "rgba(235, 146, 47, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }
    if (o.flash > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(255, 224, 130, ${o.flash})`;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }
  }
}
