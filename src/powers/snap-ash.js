export class SnapToAshPower {
  constructor() {
    this.id = "snap";
    this.active = false;
    this.elapsed = 0;
    this.duration = 5.0;
    this.snapPoint = { x: 0.62, y: 0.46 };
    this.particles = [];
    this.seeded = false;
  }

  trigger(options = {}) {
    this.active = true;
    this.elapsed = 0;
    this.particles = [];
    this.seeded = false;
    if (options.anchor && Number.isFinite(options.anchor.x)) {
      this.snapPoint = { x: options.anchor.x, y: options.anchor.y };
    } else {
      this.snapPoint = { x: 0.62, y: 0.46 };
    }
  }

  stop() {
    this.active = false;
    this.elapsed = 0;
    this.particles = [];
    this.seeded = false;
  }

  needsSegmentation() {
    return this.active && this.elapsed <= 3.6;
  }

  /**
   * Mirrors heroes.js `ashToWind(f.mask, t)` — seeds thousands of glowing ember-edged
   * ash flakes directly from the segmented person mask silhouette!
   */
  _seedAshFromMask(tracking, width, height) {
    this.seeded = true;
    const mask = tracking?.personMask;
    const mw = tracking?.maskWidth || 0;
    const mh = tracking?.maskHeight || 0;

    if (mask && mw > 0 && mh > 0) {
      const stepX = Math.max(2, Math.floor(mw / 44));
      const stepY = Math.max(2, Math.floor(mh / 38));
      for (let y = 0; y < mh; y += stepY) {
        for (let x = 0; x < mw; x += stepX) {
          if (mask[y * mw + x] > 0.48) {
            const nx = x / mw;
            const ny = y / mh;
            // Start crumbling from upper-right edge sweeping across the silhouette
            const delay = (1 - nx) * 0.95 + ny * 0.35 + Math.random() * 0.25;
            this.particles.push({
              x: nx * width,
              y: ny * height,
              vx: 95 + Math.random() * 190,
              vy: -35 - Math.random() * 110,
              delay,
              size: 3 + Math.random() * 6.5,
              life: 1,
              ember: Math.random() < 0.26,
            });
          }
        }
      }
    }

    // Guarantee rich ash burst even if segmentation mask wasn't warmed yet
    if (this.particles.length < 180) {
      for (let i = 0; i < 420; i++) {
        const nx = 0.28 + Math.random() * 0.44;
        const ny = 0.16 + Math.random() * 0.78;
        this.particles.push({
          x: nx * width,
          y: ny * height,
          vx: 110 + Math.random() * 210,
          vy: -40 - Math.random() * 120,
          delay: (1 - nx) * 0.8 + Math.random() * 0.4,
          size: 3.5 + Math.random() * 6.5,
          life: 1,
          ember: Math.random() < 0.28,
        });
      }
    }
  }

  update({ dt, tracking, width, height }) {
    if (!this.active) return { active: false, vanishAlpha: 1, overlay: null };
    this.elapsed += dt;
    const t = this.elapsed;
    if (t >= this.duration) {
      this.stop();
      return { active: false, vanishAlpha: 1, overlay: null };
    }

    if (!this.seeded && t >= 0.38) {
      this._seedAshFromMask(tracking, width, height);
    }

    let snapRing = 0;
    let wipeRightX = width + 40;
    let vanishAlpha = 1;

    if (t < 0.42) {
      // Sharp golden snap flash ring at fingertips
      snapRing = Math.sin((t / 0.42) * Math.PI);
    } else if (t < 3.15) {
      const p = (t - 0.42) / 2.73;
      wipeRightX = width * (1.05 - p * 1.15);
      vanishAlpha = Math.max(0, 1 - Math.pow(p, 1.35));
      for (const pt of this.particles) {
        if (t - 0.42 >= pt.delay * 0.75) {
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt + Math.sin(pt.x * 0.03 + t * 8) * 32 * dt;
          pt.vx += 45 * dt;
          pt.life = Math.max(0, pt.life - dt * 0.65);
        }
      }
    } else if (t < 4.25) {
      vanishAlpha = 0;
      for (const pt of this.particles) {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life = Math.max(0, pt.life - dt * 1.2);
      }
    } else {
      vanishAlpha = Math.min(1, (t - 4.25) / 0.75);
    }

    return {
      active: true,
      vanishAlpha,
      wipeRightX: t >= 0.42 && t < 3.15 ? wipeRightX : -1,
      overlay: {
        t,
        sx: this.snapPoint.x * width,
        sy: this.snapPoint.y * height,
        snapRing,
        particles: this.particles,
      },
    };
  }

  draw2DOverlay(ctx, width, height, o) {
    if (!o) return;

    // Golden-white snap shockwave burst
    if (o.snapRing > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const r = 18 + (1 - o.snapRing) * 140;
      ctx.strokeStyle = `rgba(255, 240, 180, ${o.snapRing})`;
      ctx.lineWidth = 6 * o.snapRing;
      ctx.beginPath();
      ctx.arc(o.sx, o.sy, r, 0, Math.PI * 2);
      ctx.stroke();

      const flash = ctx.createRadialGradient(o.sx, o.sy, 4, o.sx, o.sy, 95);
      flash.addColorStop(0, `rgba(255, 255, 255, ${o.snapRing})`);
      flash.addColorStop(0.45, `rgba(245, 158, 11, ${o.snapRing * 0.75})`);
      flash.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = flash;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    // Drifting charcoal/grey/ember ash flakes swept into the wind
    if (o.particles?.length) {
      ctx.save();
      for (const pt of o.particles) {
        if (pt.life <= 0.02 || o.t - 0.42 < pt.delay * 0.75) continue;
        if (pt.ember) {
          ctx.fillStyle = `rgba(255, ${Math.round(145 + pt.life * 95)}, 45, ${pt.life * 0.92})`;
        } else {
          const shade = Math.round(42 + (pt.size / 10) * 58);
          ctx.fillStyle = `rgba(${shade}, ${shade - 4}, ${shade - 8}, ${pt.life * 0.88})`;
        }
        ctx.fillRect(pt.x, pt.y, pt.size, pt.size * 0.72);
      }
      ctx.restore();
    }
  }
}
