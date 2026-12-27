import * as THREE from "three";

const _mat4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();

function computeFacePose(tracking, fallbackQuat) {
  const lm = tracking?.faceLandmarks;
  let eyeCenter = { x: 0.5, y: 0.42 };
  let eyeSpan = 0.13;
  let quat = fallbackQuat;

  if (lm && lm.length > 263) {
    const leftEye = lm[33];
    const rightEye = lm[263];
    eyeCenter = {
      x: (leftEye.x + rightEye.x) * 0.5,
      y: (leftEye.y + rightEye.y) * 0.5,
    };
    eyeSpan = Math.max(0.085, Math.hypot(rightEye.x - leftEye.x, rightEye.y - leftEye.y));

    if (tracking.faceMatrix && tracking.faceMatrix.length === 16) {
      _mat4.fromArray(tracking.faceMatrix);
      _mat4.decompose(_pos, _quat, _scale);
      quat.copy(_quat);
    } else {
      // Fallback yaw/pitch/roll from eye + nose landmarks
      const nose = lm[1] || lm[4];
      const roll = -Math.atan2(rightEye.y - leftEye.y, rightEye.x - leftEye.x);
      const yaw = ((nose.x - eyeCenter.x) / eyeSpan) * 1.15;
      const pitch = ((nose.y - eyeCenter.y) / eyeSpan - 0.52) * 0.9;
      quat.setFromEuler(new THREE.Euler(pitch, yaw, roll, "YXZ"));
    }
  } else {
    quat.identity();
  }

  return { eyeCenter, eyeSpan, quat };
}

export class OpticBlastPower {
  constructor() {
    this.id = "optic-blast";
    this.active = false;
    this.elapsed = 0;
    this.duration = 4.4;
    this.smoothQuat = new THREE.Quaternion();
    this.lastQuat = new THREE.Quaternion();
    this.smoothCenter = { x: 0.5, y: 0.42 };
    this.smoothSpan = 0.13;
    this.embers = [];
  }

  trigger() {
    this.active = true;
    this.elapsed = 0;
    this.embers = [];
  }

  stop() {
    this.active = false;
    this.elapsed = 0;
    this.embers = [];
  }

  needsSegmentation() {
    // Only run selfie segmentation once the vanish transition approaches
    return this.active && this.elapsed >= 1.9;
  }

  update({ dt, time, tracking, threeFX, width, height }) {
    // Idle visor lock preview when not firing? Keep clean during normal meeting;
    // show subtle lock-on only when triggered.
    if (!this.active) {
      threeFX.setOpticBlast({ visible: false, time });
      return {
        active: false,
        vanishAlpha: 1,
        shakeX: 0,
        shakeY: 0,
        overlay: null,
      };
    }

    this.elapsed += dt;
    const t = this.elapsed;
    if (t >= this.duration) {
      this.stop();
      threeFX.setOpticBlast({ visible: false, time });
      return {
        active: false,
        vanishAlpha: 1,
        shakeX: 0,
        shakeY: 0,
        overlay: null,
      };
    }

    const pose = computeFacePose(tracking, this.lastQuat);
    const lerpF = Math.min(1, dt * 16);
    this.smoothCenter.x += (pose.eyeCenter.x - this.smoothCenter.x) * lerpF;
    this.smoothCenter.y += (pose.eyeCenter.y - this.smoothCenter.y) * lerpF;
    this.smoothSpan += (pose.eyeSpan - this.smoothSpan) * lerpF;
    this.smoothQuat.slerp(pose.quat, lerpF);

    // Phase envelopes
    let charge = 0;
    let fire = 0;
    let visorVisible = true;
    let vanishAlpha = 1; // 1 = full person visible, 0 = vanished to clean room
    let beamScaleY = 1;
    let shakeAmt = 0;
    let flash = 0;

    if (t < 0.55) {
      // Phase 1: Visor locks & charges
      charge = Math.min(1, t / 0.55);
      beamScaleY = 0.2;
      shakeAmt = charge * 3.0;
    } else if (t < 2.25) {
      // Phase 2: Full volumetric blast
      const fIn = Math.min(1, (t - 0.55) / 0.12);
      const pulse = 0.92 + 0.12 * Math.sin(t * 58);
      charge = 1;
      fire = fIn * pulse;
      beamScaleY = 1.1 + 0.25 * Math.sin(t * 42);
      shakeAmt = (10 + 6 * Math.sin(t * 31)) * fIn;
      if (t < 0.72) {
        flash = (1 - (t - 0.55) / 0.17) * 0.48;
      }
    } else if (t < 2.95) {
      // Phase 3: Beam collapses & person vanishes into clean background
      const p = (t - 2.25) / 0.7;
      fire = Math.max(0, 1 - p * 2.2);
      charge = Math.max(0, 1 - p * 1.4);
      visorVisible = p < 0.55;
      beamScaleY = Math.max(0.1, 1 - p);
      shakeAmt = (1 - p) * 10;
      vanishAlpha = Math.max(0, 1 - Math.pow(p, 1.35));
      flash = Math.sin(p * Math.PI) * 0.62;
    } else if (t < 3.85) {
      // Phase 4: Hold empty clean room
      visorVisible = false;
      vanishAlpha = 0;
    } else {
      // Phase 5: Smoothly fade back into frame
      visorVisible = false;
      const p = (t - 3.85) / (this.duration - 3.85);
      vanishAlpha = p * p * (3 - 2 * p);
    }

    threeFX.setOpticBlast({
      visible: visorVisible,
      time,
      charge,
      fire,
      eyeCenter: this.smoothCenter,
      eyeSpan: this.smoothSpan,
      quaternion: this.smoothQuat,
      beamScaleY,
    });

    // Spawn glowing ruby sparks from visor during charge & fire
    if ((charge > 0.25 || fire > 0.1) && this.embers.length < 110) {
      const spawnCount = fire > 0.2 ? 6 : 2;
      for (let i = 0; i < spawnCount; i++) {
        const ang = (Math.random() - 0.5) * Math.PI * 1.1;
        const speed = (140 + Math.random() * 340) * (fire > 0.2 ? 1.5 : 0.7);
        this.embers.push({
          x: this.smoothCenter.x * width + (Math.random() - 0.5) * this.smoothSpan * width * 0.9,
          y: this.smoothCenter.y * height + (Math.random() - 0.5) * 18,
          vx: Math.cos(ang) * speed * (Math.random() < 0.5 ? -1 : 1),
          vy: Math.sin(ang) * speed * 0.6 - 40,
          life: 1,
          size: 2 + Math.random() * 4.5,
        });
      }
    }

    // Update embers
    for (let i = this.embers.length - 1; i >= 0; i--) {
      const e = this.embers[i];
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      e.vy += 120 * dt;
      e.life -= dt * (1.2 + Math.random() * 0.9);
      if (e.life <= 0) this.embers.splice(i, 1);
    }

    const shakeX = (Math.random() * 2 - 1) * shakeAmt;
    const shakeY = (Math.random() * 2 - 1) * shakeAmt;

    return {
      active: true,
      vanishAlpha,
      shakeX,
      shakeY,
      overlay: {
        eyeX: this.smoothCenter.x * width,
        eyeY: this.smoothCenter.y * height,
        faceRadius: Math.max(70, this.smoothSpan * width * 1.35),
        glowStrength: Math.min(1, charge * 0.55 + fire * 0.9),
        flash,
        embers: this.embers,
      },
    };
  }

  draw2DOverlay(ctx, width, height, overlay) {
    if (!overlay) return;

    // Warm crimson glow cast across face & surrounding room
    if (overlay.glowStrength > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const grad = ctx.createRadialGradient(
        overlay.eyeX,
        overlay.eyeY,
        overlay.faceRadius * 0.1,
        overlay.eyeX,
        overlay.eyeY,
        overlay.faceRadius * 2.4
      );
      grad.addColorStop(0, `rgba(255, 190, 190, ${0.42 * overlay.glowStrength})`);
      grad.addColorStop(0.28, `rgba(255, 30, 48, ${0.58 * overlay.glowStrength})`);
      grad.addColorStop(0.7, `rgba(180, 10, 26, ${0.24 * overlay.glowStrength})`);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    // Drifting ruby sparks/embers
    if (overlay.embers?.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const e of overlay.embers) {
        ctx.fillStyle = `rgba(255, ${Math.round(70 + e.life * 165)}, ${Math.round(60 + e.life * 130)}, ${e.life})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size * e.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Peak optic flash
    if (overlay.flash > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(255, 65, 75, ${overlay.flash})`;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }
  }
}
