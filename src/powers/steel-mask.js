import * as THREE from "three";

const _mat4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();

function computeHeadPose(tracking, fallbackQuat) {
  const lm = tracking?.faceLandmarks;
  let center = { x: 0.5, y: 0.44 };
  let eyeSpan = 0.13;
  let quat = fallbackQuat;

  if (lm && lm.length > 263) {
    const le = lm[33];
    const re = lm[263];
    center = { x: (le.x + re.x) * 0.5, y: (le.y + re.y) * 0.5 + 0.02 };
    eyeSpan = Math.max(0.085, Math.hypot(re.x - le.x, re.y - le.y));
    if (tracking.faceMatrix?.length === 16) {
      _mat4.fromArray(tracking.faceMatrix);
      _mat4.decompose(_pos, _quat, _scale);
      quat.copy(_quat);
    } else {
      quat.identity();
    }
  } else {
    quat.identity();
  }
  return { center, eyeSpan, quat };
}

function drawGreenEnergySphere(ctx, x, y, r, time, alpha) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Bright mint-white translucent core glow
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const g = ctx.createRadialGradient(x, y, r * 0.06, x, y, r * 1.45);
  g.addColorStop(0, "rgba(240, 255, 245, 0.95)");
  g.addColorStop(0.28, "rgba(134, 245, 185, 0.78)");
  g.addColorStop(0.62, "rgba(22, 163, 98, 0.42)");
  g.addColorStop(1, "rgba(7, 56, 46, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 1.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Dark irregular green/black orbiting fragments (signature look from 12.1s in video!)
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + time * (1.8 + (i % 3) * 0.5);
    const orbit = r * (0.72 + 0.24 * Math.sin(time * 3.5 + i * 2.1));
    const px = x + Math.cos(a) * orbit;
    const py = y + Math.sin(a) * orbit;
    const pr = 4 + (i % 4) * 3.2;
    ctx.fillStyle = i % 2 === 0 ? "rgba(8, 28, 22, 0.85)" : "rgba(16, 98, 68, 0.78)";
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawArc(ctx, x1, y1, x2, y2, time, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = "screen";
  ctx.strokeStyle = "#b8ffd4";
  ctx.lineWidth = 2.6;
  ctx.shadowColor = "#16c172";
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  const segs = 12;
  for (let i = 1; i < segs; i++) {
    const t = i / segs;
    const jitter = Math.sin(time * 42 + i * 9.3) * 24 * Math.sin(t * Math.PI);
    ctx.lineTo(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + jitter);
  }
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function drawOverheadGreenDisc(ctx, cx, cy, rx, ry, time, alpha) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Translucent emerald interior fill
  const fill = ctx.createRadialGradient(cx, cy, rx * 0.05, cx, cy, rx);
  fill.addColorStop(0, "rgba(210, 255, 228, 0.78)");
  fill.addColorStop(0.5, "rgba(22, 168, 102, 0.56)");
  fill.addColorStop(0.85, "rgba(7, 56, 46, 0.72)");
  fill.addColorStop(1, "rgba(7, 56, 46, 0)");
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // Concentric luminous green rings
  for (const frac of [1.0, 0.84, 0.66, 0.42]) {
    ctx.strokeStyle = frac > 0.8 ? "#cfffdf" : "#22d37b";
    ctx.lineWidth = frac === 1.0 ? 4.5 : 2.2;
    ctx.shadowColor = "#16c172";
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * frac, ry * frac, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Dark smoky specks & bright white-green rim sparks
  ctx.shadowBlur = 0;
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2 + time * 1.4;
    const ex = cx + Math.cos(a) * rx * (0.98 + 0.05 * Math.sin(i * 4 + time * 6));
    const ey = cy + Math.sin(a) * ry * (0.98 + 0.05 * Math.cos(i * 4 + time * 6));
    ctx.fillStyle = i % 3 === 0 ? "rgba(8, 22, 18, 0.82)" : "rgba(225, 255, 236, 0.92)";
    ctx.beginPath();
    ctx.arc(ex, ey, i % 3 === 0 ? 5.2 : 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export class SteelMaskPower {
  constructor() {
    this.id = "steel-mask";
    this.active = false;
    this.elapsed = 0;
    this.duration = 6.2;
    this.smoothQuat = new THREE.Quaternion();
    this.lastQuat = new THREE.Quaternion();
    this.smoothCenter = { x: 0.5, y: 0.44 };
    this.smoothSpan = 0.13;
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
    return this.active && this.elapsed >= 3.7;
  }

  update({ dt, time, tracking, threeFX, width, height }) {
    if (!this.active) {
      threeFX.setSteelMask({ visible: false, time });
      return { active: false, vanishAlpha: 1, overlay: null };
    }

    this.elapsed += dt;
    const t = this.elapsed;
    if (t >= this.duration) {
      this.stop();
      threeFX.setSteelMask({ visible: false, time });
      return { active: false, vanishAlpha: 1, overlay: null };
    }

    const pose = computeHeadPose(tracking, this.lastQuat);
    const lf = Math.min(1, dt * 15);
    this.smoothCenter.x += (pose.center.x - this.smoothCenter.x) * lf;
    this.smoothCenter.y += (pose.center.y - this.smoothCenter.y) * lf;
    this.smoothSpan += (pose.eyeSpan - this.smoothSpan) * lf;
    this.smoothQuat.slerp(pose.quat, lf);

    // Track actual hands if visible, else symmetric hero positions beside head
    let leftPalm = { x: width * 0.28, y: height * 0.48 };
    let rightPalm = { x: width * 0.72, y: height * 0.48 };
    if (tracking?.hands?.length >= 1) {
      const h0 = tracking.hands[0];
      rightPalm = { x: h0[9].x * width, y: h0[9].y * height };
      if (tracking.hands.length >= 2) {
        const h1 = tracking.hands[1];
        leftPalm = { x: h1[9].x * width, y: h1[9].y * height };
      }
    }

    let singleSphere = 0;
    let dualSpheres = 0;
    let scanProgress = 0;
    let maskVisible = false;
    let arcAlpha = 0;
    let discAlpha = 0;
    let discY = height * 0.14;
    let wipeY = -1; // >= 0 activates TOP-TO-BOTTOM clean room reveal!
    let greenWash = 0;
    let vanishAlpha = 1;

    if (t < 0.75) {
      // Phase 1: Single palm green-white energy orb (10.4s)
      singleSphere = Math.min(1, t / 0.35);
      greenWash = singleSphere * 0.25;
    } else if (t < 1.65) {
      // Phase 2: Top-to-bottom horizontal scan reveals forged steel mask & green hood (10.6-11.1s)
      const p = (t - 0.75) / 0.9;
      maskVisible = true;
      scanProgress = Math.min(1, p);
      singleSphere = Math.max(0, 1 - p * 1.6);
      greenWash = 0.28;
    } else if (t < 3.05) {
      // Phase 3: Dual green energy spheres + dark orbiting particles + electrical arcs (11.8-12.6s)
      const p = (t - 1.65) / 1.4;
      maskVisible = true;
      scanProgress = 1;
      dualSpheres = Math.min(1, p * 2.2);
      arcAlpha = p > 0.35 ? Math.min(1, (p - 0.35) * 2.5) : 0;
      greenWash = 0.42;
    } else if (t < 3.95) {
      // Phase 4: Large overhead horizontal perspective green disc (13.3s)
      const p = (t - 3.05) / 0.9;
      maskVisible = true;
      scanProgress = 1;
      dualSpheres = Math.max(0, 1 - p * 2.5);
      discAlpha = Math.min(1, p * 1.8);
      discY = height * 0.14;
      greenWash = 0.5;
    } else if (t < 4.9) {
      // Phase 5: DEFINITIVE TOP-TO-BOTTOM DESCENDING WIPE (13.6s)!
      // Above discY = clean empty room; below discY = live masked person!
      const p = (t - 3.95) / 0.95;
      maskVisible = true;
      scanProgress = 1;
      discAlpha = 1;
      discY = height * (0.14 + p * 0.96);
      wipeY = discY;
      greenWash = (1 - p) * 0.45;
    } else if (t < 5.65) {
      // Hold empty clean room
      maskVisible = false;
      vanishAlpha = 0;
      discAlpha = 0;
    } else {
      // Return softly
      maskVisible = false;
      vanishAlpha = Math.min(1, (t - 5.65) / 0.55);
    }

    threeFX.setSteelMask({
      visible: maskVisible,
      time,
      center: this.smoothCenter,
      eyeSpan: this.smoothSpan,
      quaternion: this.smoothQuat,
      scanProgress,
      greenGlow: greenWash,
    });

    return {
      active: true,
      vanishAlpha,
      wipeTopY: wipeY, // Engine clips person+mask BELOW wipeY and shows clean room ABOVE wipeY!
      shakeX: 0,
      shakeY: 0,
      overlay: {
        time,
        leftPalm,
        rightPalm,
        singleSphere,
        dualSpheres,
        arcAlpha,
        discAlpha,
        discY,
        greenWash,
      },
    };
  }

  draw2DOverlay(ctx, width, height, overlay) {
    if (!overlay) return;

    // Emerald ambient clothing/room tint
    if (overlay.greenWash > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const wg = ctx.createRadialGradient(width * 0.5, height * 0.45, 40, width * 0.5, height * 0.5, width * 0.6);
      wg.addColorStop(0, `rgba(22, 193, 114, ${overlay.greenWash * 0.35})`);
      wg.addColorStop(1, "rgba(7, 56, 46, 0)");
      ctx.fillStyle = wg;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    const r = Math.min(width, height) * 0.14;
    if (overlay.singleSphere > 0.02) {
      drawGreenEnergySphere(ctx, overlay.rightPalm.x, overlay.rightPalm.y, r, overlay.time, overlay.singleSphere);
    }
    if (overlay.dualSpheres > 0.02) {
      drawGreenEnergySphere(ctx, overlay.leftPalm.x, overlay.leftPalm.y, r * 1.12, overlay.time, overlay.dualSpheres);
      drawGreenEnergySphere(ctx, overlay.rightPalm.x, overlay.rightPalm.y, r * 1.12, -overlay.time, overlay.dualSpheres);
    }

    // Electrical green-white arcs connecting hands & mask (12.6s in video)
    if (overlay.arcAlpha > 0.02) {
      drawArc(ctx, overlay.leftPalm.x, overlay.leftPalm.y, overlay.rightPalm.x, overlay.rightPalm.y, overlay.time, overlay.arcAlpha);
      drawArc(ctx, overlay.leftPalm.x, overlay.leftPalm.y, width * 0.5, height * 0.42, overlay.time + 1.3, overlay.arcAlpha * 0.85);
      drawArc(ctx, overlay.rightPalm.x, overlay.rightPalm.y, width * 0.5, height * 0.42, overlay.time + 2.7, overlay.arcAlpha * 0.85);
    }

    // Wide horizontal perspective overhead green disc (63-68% width, 20-25% height)
    if (overlay.discAlpha > 0.02) {
      drawOverheadGreenDisc(
        ctx,
        width * 0.5,
        overlay.discY,
        width * 0.33,
        height * 0.11,
        overlay.time,
        overlay.discAlpha
      );
    }
  }
}
