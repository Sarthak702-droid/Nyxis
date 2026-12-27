function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutQuad(x) {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function drawGoldenMandala(ctx, x, y, radius, angle, alpha) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = "screen";

  const glow = ctx.createRadialGradient(0, 0, radius * 0.05, 0, 0, radius * 1.45);
  glow.addColorStop(0, "rgba(255, 252, 225, 0.95)");
  glow.addColorStop(0.35, "rgba(255, 203, 85, 0.62)");
  glow.addColorStop(0.7, "rgba(235, 146, 47, 0.28)");
  glow.addColorStop(1, "rgba(183, 96, 27, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.45, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#FFE990";
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#FFCB55";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.82, 0, Math.PI * 2);
  ctx.stroke();

  // Concentric segmented glyph ticks
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * radius * 0.82, Math.sin(a) * radius * 0.82);
    ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
    ctx.stroke();
  }

  // Two interlocking rotated squares
  for (const rot of [0, Math.PI / 4]) {
    ctx.save();
    ctx.rotate(rot);
    const s = radius * 0.56;
    ctx.strokeStyle = "#FFFCE1";
    ctx.lineWidth = 2.2;
    ctx.strokeRect(-s, -s, s * 2, s * 2);
    ctx.restore();
  }

  // Bright orange palm core
  ctx.fillStyle = "rgba(235, 146, 47, 0.72)";
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.26, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export class SorcererPortalPower {
  constructor() {
    this.id = "portal";
    this.active = false;
    this.elapsed = 0;
    this.duration = 6.2;
    this.center = { x: 0.62, y: 0.48 }; // Right side of frame matching video demo 1!
    this.glyphPos = { x: 0.36, y: 0.54 };
    this.sparks = [];
  }

  trigger(options = {}) {
    this.active = true;
    this.elapsed = 0;
    this.sparks = [];
    if (options.anchor && Number.isFinite(options.anchor.x)) {
      this.center = {
        x: Math.min(0.72, Math.max(0.32, options.anchor.x)),
        y: Math.min(0.65, Math.max(0.36, options.anchor.y)),
      };
    } else {
      this.center = { x: 0.62, y: 0.48 };
    }
    this.glyphPos = { x: Math.max(0.22, this.center.x - 0.24), y: Math.min(0.72, this.center.y + 0.08) };
  }

  stop() {
    this.active = false;
    this.elapsed = 0;
    this.sparks = [];
  }

  needsSegmentation() {
    return this.active && this.elapsed >= 0.7 && this.elapsed <= 3.6;
  }

  update({ dt, time, tracking, threeFX, width, height }) {
    if (!this.active) {
      threeFX.setSorcererPortal({ visible: false, time });
      return { active: false, vanishAlpha: 1, personTransform: null, drawPortalBehindPerson: false, overlay: null };
    }

    this.elapsed += dt;
    const t = this.elapsed;
    if (t >= this.duration) {
      this.stop();
      threeFX.setSorcererPortal({ visible: false, time });
      return { active: false, vanishAlpha: 1, personTransform: null, drawPortalBehindPerson: false, overlay: null };
    }

    // Track extended palm for the opening golden mandala glyph
    if (tracking?.hands?.length) {
      const h = tracking.hands[0];
      this.glyphPos = {
        x: (h[0].x + h[5].x + h[9].x + h[13].x + h[17].x) / 5,
        y: (h[0].y + h[5].y + h[9].y + h[13].y + h[17].y) / 5,
      };
    }

    let glyphAlpha = 0;
    let portalVisible = false;
    let open = 0;
    let ringGlow = 0;
    let flare = 0;
    let vanishAlpha = 1;
    let personTransform = null;
    let streakStrength = 0;
    const radius = 0.42;

    if (t < 0.95) {
      // Phase 1: Golden mandala glyph over open palm (7.4-7.6s in video)
      const p = t / 0.95;
      glyphAlpha = p < 0.75 ? Math.min(1, p * 2.2) : 1 - (p - 0.75) / 0.25;
      if (p > 0.65) {
        portalVisible = true;
        open = easeOutCubic((p - 0.65) / 0.35) * 0.45;
        ringGlow = (p - 0.65) / 0.35;
      }
    } else if (t < 1.9) {
      // Phase 2: Beach portal opens wide (8.2s in video)
      const p = (t - 0.95) / 0.95;
      portalVisible = true;
      open = 0.45 + easeOutCubic(p) * 0.55;
      ringGlow = 1;
    } else if (t < 3.1) {
      // Phase 3: Amber radial stretching / absorption distortion pulls person into portal! (8.9s & 31.8s)
      const p = (t - 1.9) / 1.2;
      const e = easeInOutQuad(p);
      portalVisible = true;
      open = 1;
      ringGlow = 1;
      flare = Math.sin(p * Math.PI) * 0.85;
      streakStrength = Math.sin(p * Math.PI);
      vanishAlpha = Math.max(0, 1 - Math.pow(p, 1.9));
      personTransform = {
        scale: Math.max(0.06, 1 - e * 0.92),
        offsetX: (this.center.x - 0.5) * width * e,
        offsetY: (this.center.y - 0.5) * height * e,
        rotation: e * 0.12,
        centerX: this.center.x * width,
        centerY: this.center.y * height,
      };
    } else if (t < 5.05) {
      // Phase 4: Empty chair & room restored while BEACH PORTAL STAYS OPEN & SPARKING! (9.6s & 32.6-33.4s)
      portalVisible = true;
      open = 1;
      ringGlow = 1;
      vanishAlpha = 0;
    } else if (t < 5.65) {
      const p = (t - 5.05) / 0.6;
      portalVisible = true;
      open = Math.max(0, 1 - Math.pow(p, 1.5));
      ringGlow = Math.max(0, 1 - p);
      vanishAlpha = 0;
    } else {
      portalVisible = false;
      vanishAlpha = Math.min(1, (t - 5.65) / 0.55);
    }

    threeFX.setSorcererPortal({
      visible: portalVisible,
      time,
      center: this.center,
      radius,
      open,
      ringGlow,
      flare,
      dt,
    });

    // Tangential golden-white welding sparks around vertical oval edge
    if (portalVisible && ringGlow > 0.25 && this.sparks.length < 130) {
      const cx = this.center.x * width;
      const cy = this.center.y * height;
      const rx = radius * height * 0.36 * open;
      const ry = radius * height * 0.52 * open;
      for (let i = 0; i < 5; i++) {
        const a = Math.random() * Math.PI * 2;
        const speed = 130 + Math.random() * 260;
        this.sparks.push({
          x: cx + Math.cos(a) * rx,
          y: cy + Math.sin(a) * ry,
          vx: -Math.sin(a) * speed + Math.cos(a) * 55,
          vy: Math.cos(a) * speed + 70,
          life: 1,
          size: 1.4 + Math.random() * 2.5,
        });
      }
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.96;
      s.vy = s.vy * 0.96 + 110 * dt;
      s.life -= dt * 1.65;
      if (s.life <= 0) this.sparks.splice(i, 1);
    }

    return {
      active: true,
      vanishAlpha,
      personTransform,
      drawPortalBehindPerson: true,
      shakeX: 0,
      shakeY: 0,
      overlay: {
        time,
        glyphX: this.glyphPos.x * width,
        glyphY: this.glyphPos.y * height,
        glyphRadius: Math.min(width, height) * 0.16,
        glyphAlpha,
        cx: this.center.x * width,
        cy: this.center.y * height,
        streakStrength,
        sparks: this.sparks,
      },
    };
  }

  draw2DOverlay(ctx, width, height, overlay) {
    if (!overlay) return;

    // 1. Golden concentric palm mandala before portal opens
    if (overlay.glyphAlpha > 0.01) {
      drawGoldenMandala(ctx, overlay.glyphX, overlay.glyphY, overlay.glyphRadius, overlay.time * 1.8, overlay.glyphAlpha);
    }

    // 2. Amber-brown fan-like suction streaks pulling inward toward portal (8.9s & 31.8s in video!)
    if (overlay.streakStrength > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let i = 0; i < 22; i++) {
        const a = (i / 22) * Math.PI * 2 + Math.sin(overlay.time * 3 + i) * 0.12;
        const len = width * (0.28 + 0.18 * Math.sin(i * 1.7 + overlay.time * 5));
        const x1 = overlay.cx + Math.cos(a) * len;
        const y1 = overlay.cy + Math.sin(a) * len * 0.72;
        const grad = ctx.createLinearGradient(x1, y1, overlay.cx, overlay.cy);
        grad.addColorStop(0, "rgba(183, 96, 27, 0)");
        grad.addColorStop(0.55, `rgba(235, 146, 47, ${0.42 * overlay.streakStrength})`);
        grad.addColorStop(1, `rgba(255, 252, 225, ${0.72 * overlay.streakStrength})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 10 + (i % 4) * 7;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(overlay.cx, overlay.cy);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. Fine tangential welding sparks
    if (overlay.sparks?.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const s of overlay.sparks) {
        ctx.strokeStyle = `rgba(255, ${Math.round(170 + s.life * 80)}, ${Math.round(65 + s.life * 145)}, ${s.life})`;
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
