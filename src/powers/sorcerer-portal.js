function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutQuad(x) {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

export class SorcererPortalPower {
  constructor() {
    this.id = "sorcerer-portal";
    this.active = false;
    this.elapsed = 0;
    this.duration = 5.3;
    this.center = { x: 0.52, y: 0.5 };
    this.burstSparks = [];
  }

  trigger(options = {}) {
    this.active = true;
    this.elapsed = 0;
    this.burstSparks = [];
    // Anchor portal near hand-circle center if provided, else slightly off-center hero framing
    if (options.anchor && Number.isFinite(options.anchor.x) && Number.isFinite(options.anchor.y)) {
      this.center = {
        x: Math.min(0.75, Math.max(0.25, options.anchor.x)),
        y: Math.min(0.72, Math.max(0.28, options.anchor.y)),
      };
    } else {
      this.center = { x: 0.5, y: 0.5 };
    }
  }

  stop() {
    this.active = false;
    this.elapsed = 0;
    this.burstSparks = [];
  }

  needsSegmentation() {
    // Run selfie segmentation throughout pull-in & portal backdrop phases
    return this.active && this.elapsed >= 0.4 && this.elapsed <= 4.35;
  }

  update({ dt, time, threeFX, width, height }) {
    if (!this.active) {
      threeFX.setSorcererPortal({ visible: false, time });
      return {
        active: false,
        vanishAlpha: 1,
        personTransform: null,
        drawPortalBehindPerson: false,
        shakeX: 0,
        shakeY: 0,
        overlay: null,
      };
    }

    this.elapsed += dt;
    const t = this.elapsed;
    if (t >= this.duration) {
      this.stop();
      threeFX.setSorcererPortal({ visible: false, time });
      return {
        active: false,
        vanishAlpha: 1,
        personTransform: null,
        drawPortalBehindPerson: false,
        shakeX: 0,
        shakeY: 0,
        overlay: null,
      };
    }

    let open = 0;
    let ringGlow = 0;
    let portalRadius = 0.44;
    let vanishAlpha = 1;
    let personTransform = null; // { scale, offsetX, offsetY, rotation, clipCircle }
    let warmGlow = 0;
    let shakeAmt = 0;
    let portalVisible = true;

    if (t < 0.85) {
      // Phase 1: Fiery ring ignites from sparks
      const p = t / 0.85;
      open = easeOutCubic(p) * 0.48;
      ringGlow = Math.min(1, p * 1.45);
      warmGlow = ringGlow * 0.42;
      shakeAmt = ringGlow * 1.8;
    } else if (t < 2.05) {
      // Phase 2: Expands smoothly to full doorway & reveals cosmic sanctum backdrop
      const p = (t - 0.85) / 1.2;
      open = 0.48 + easeOutCubic(p) * 0.52;
      ringGlow = 1;
      warmGlow = 0.42 + p * 0.35;
      shakeAmt = 2.4 + Math.sin(t * 19) * 0.8;
    } else if (t < 3.35) {
      // Phase 3: Person gets pulled toward the portal center and disappears!
      const p = (t - 2.05) / 1.3;
      const eased = easeInOutQuad(p);
      open = 1;
      ringGlow = 1;
      warmGlow = 0.78;
      shakeAmt = 4.2 * Math.sin(p * Math.PI);

      // Pull person silhouette smoothly toward portal center
      const scale = Math.max(0.05, 1 - eased * 0.92);
      const tx = (this.center.x - 0.5) * width * eased;
      const ty = (this.center.y - 0.5) * height * eased;
      const rotation = eased * 0.38;
      vanishAlpha = Math.max(0, 1 - Math.pow(p, 2.2));
      personTransform = {
        scale,
        offsetX: tx,
        offsetY: ty,
        rotation,
        centerX: this.center.x * width,
        centerY: this.center.y * height,
      };
    } else if (t < 4.25) {
      // Phase 4: Empty clean room while portal collapses back into sparks
      const p = (t - 3.35) / 0.9;
      open = Math.max(0, 1 - Math.pow(p, 1.45));
      ringGlow = Math.max(0, 1 - Math.pow(p, 2.4));
      warmGlow = (1 - p) * 0.65;
      vanishAlpha = 0;
      if (p > 0.7 && this.burstSparks.length < 40) {
        for (let i = 0; i < 6; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 120 + Math.random() * 280;
          this.burstSparks.push({
            x: this.center.x * width,
            y: this.center.y * height,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            life: 1,
            size: 2.2 + Math.random() * 4,
          });
        }
      }
    } else {
      // Phase 5: Hold clean room briefly then fade back in
      portalVisible = false;
      const p = (t - 4.25) / (this.duration - 4.25);
      vanishAlpha = p < 0.3 ? 0 : Math.min(1, (p - 0.3) / 0.7);
    }

    threeFX.setSorcererPortal({
      visible: portalVisible,
      time,
      center: this.center,
      radius: portalRadius,
      open,
      ringGlow,
      dt,
    });

    // 2D tangent flying sparks for cinematic streak trails
    if (portalVisible && ringGlow > 0.2 && this.burstSparks.length < 130) {
      const rPx = portalRadius * height * (0.1 + 0.85 * open);
      const cx = this.center.x * width;
      const cy = this.center.y * height;
      const spawn = open > 0.5 ? 5 : 3;
      for (let i = 0; i < spawn; i++) {
        const ang = Math.random() * Math.PI * 2;
        const speed = 130 + Math.random() * 260;
        // Tangential vector (-sin, cos) + slight outward drift
        this.burstSparks.push({
          x: cx + Math.cos(ang) * rPx,
          y: cy + Math.sin(ang) * rPx,
          vx: -Math.sin(ang) * speed + Math.cos(ang) * 75,
          vy: Math.cos(ang) * speed + Math.sin(ang) * 75,
          life: 1,
          size: 1.5 + Math.random() * 2.8,
        });
      }
    }

    for (let i = this.burstSparks.length - 1; i >= 0; i--) {
      const s = this.burstSparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.96;
      s.vy = s.vy * 0.96 + 90 * dt;
      s.life -= dt * 1.65;
      if (s.life <= 0) this.burstSparks.splice(i, 1);
    }

    const shakeX = (Math.random() * 2 - 1) * shakeAmt;
    const shakeY = (Math.random() * 2 - 1) * shakeAmt;

    return {
      active: true,
      vanishAlpha,
      personTransform,
      drawPortalBehindPerson: true,
      shakeX,
      shakeY,
      overlay: {
        cx: this.center.x * width,
        cy: this.center.y * height,
        radius: portalRadius * height * (0.3 + 0.7 * open),
        warmGlow,
        sparks: this.burstSparks,
      },
    };
  }

  draw2DOverlay(ctx, width, height, overlay) {
    if (!overlay) return;

    // Warm golden ambient glow cast onto the room
    if (overlay.warmGlow > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const grad = ctx.createRadialGradient(
        overlay.cx,
        overlay.cy,
        overlay.radius * 0.15,
        overlay.cx,
        overlay.cy,
        overlay.radius * 2.2
      );
      grad.addColorStop(0, `rgba(255, 195, 95, ${0.32 * overlay.warmGlow})`);
      grad.addColorStop(0.5, `rgba(255, 110, 15, ${0.26 * overlay.warmGlow})`);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    // Crisp hot spark streaks (motion-blurred line segments)
    if (overlay.sparks?.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const s of overlay.sparks) {
        ctx.strokeStyle = `rgba(255, ${Math.round(130 + s.life * 115)}, ${Math.round(35 + s.life * 130)}, ${s.life})`;
        ctx.lineWidth = s.size * s.life;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 0.032, s.y - s.vy * 0.032);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
}
