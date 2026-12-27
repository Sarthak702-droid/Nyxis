export class ClawSlashesPower {
  constructor() {
    this.id = "claws";
    this.active = false;
    this.elapsed = 0;
    this.duration = 4.4;
    this.sparks = [];
  }

  trigger() {
    this.active = true;
    this.elapsed = 0;
    this.sparks = [];
  }

  stop() {
    this.active = false;
    this.elapsed = 0;
    this.sparks = [];
  }

  needsSegmentation() {
    return this.active && this.elapsed >= 0.8 && this.elapsed <= 3.6;
  }

  update({ dt, width, height }) {
    if (!this.active) return { active: false, vanishAlpha: 1, overlay: null };
    this.elapsed += dt;
    const t = this.elapsed;
    if (t >= this.duration) {
      this.stop();
      return { active: false, vanishAlpha: 1, overlay: null };
    }

    // Three staggered metallic diagonal slashes tearing across the lens!
    const slashTimes = [0.22, 0.78, 1.32];
    const slashes = slashTimes.map((start, idx) => {
      const local = t - start;
      if (local < 0 || local > 1.35) return null;
      const drawP = Math.min(1, local / 0.16);
      const fade = local < 0.35 ? 1 : Math.max(0, 1 - (local - 0.35) / 1.0);
      return { idx, drawP, fade, isLeft: idx % 2 === 0 };
    }).filter(Boolean);

    // Spawn bright silver-blue spark burst at slash impact
    for (const s of slashes) {
      if (s.drawP > 0.1 && s.drawP < 0.98 && this.sparks.length < 95) {
        for (let i = 0; i < 4; i++) {
          this.sparks.push({
            x: (s.isLeft ? s.drawP : 1 - s.drawP) * width * 0.85 + width * 0.08,
            y: s.drawP * height * 0.75 + height * 0.12 + (i - 1.5) * 42,
            vx: (Math.random() - 0.5) * 420,
            vy: (Math.random() - 0.5) * 320,
            life: 1,
            size: 2 + Math.random() * 3.5,
          });
        }
      }
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const p = this.sparks[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 260 * dt;
      p.life -= dt * 2.2;
      if (p.life <= 0) this.sparks.splice(i, 1);
    }

    let vanishAlpha = 1;
    let shakeAmt = 0;
    if (t >= 0.2 && t < 1.65) {
      shakeAmt = slashes.some((s) => s.drawP < 0.95) ? 14 : 3;
    }
    if (t >= 1.35 && t < 2.2) {
      vanishAlpha = Math.max(0, 1 - (t - 1.35) / 0.85);
    } else if (t >= 2.2 && t < 3.65) {
      vanishAlpha = 0;
    } else if (t >= 3.65) {
      vanishAlpha = Math.min(1, (t - 3.65) / 0.75);
    }

    return {
      active: true,
      vanishAlpha,
      shakeX: (Math.random() * 2 - 1) * shakeAmt,
      shakeY: (Math.random() * 2 - 1) * shakeAmt,
      overlay: { slashes, sparks: this.sparks },
    };
  }

  draw2DOverlay(ctx, width, height, o) {
    if (!o) return;
    ctx.save();
    for (const s of o.slashes) {
      ctx.save();
      ctx.globalAlpha = s.fade;
      ctx.globalCompositeOperation = "screen";
      // 3 parallel razor claw marks per slash
      for (const offset of [-58, 0, 58]) {
        const x0 = s.isLeft ? width * 0.08 : width * 0.92;
        const y0 = height * 0.10 + offset;
        const x1 = s.isLeft ? width * 0.92 : width * 0.08;
        const y1 = height * 0.88 + offset;
        const cx = x0 + (x1 - x0) * s.drawP;
        const cy = y0 + (y1 - y0) * s.drawP;

        // Outer metallic cyan-white slash glow
        ctx.strokeStyle = "rgba(186, 230, 253, 0.72)";
        ctx.lineWidth = 18 * s.fade;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        // Razor bright white steel core
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 5.5 * s.fade;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(cx, cy);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Metallic white-gold spark shower
    if (o.sparks.length) {
      ctx.globalCompositeOperation = "lighter";
      for (const p of o.sparks) {
        ctx.fillStyle = `rgba(240, 249, 255, ${p.life})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
}
