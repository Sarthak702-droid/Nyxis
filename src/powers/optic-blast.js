import * as THREE from "three";

const _mat4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();
const _forward = new THREE.Vector3(0, 0, 1);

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

function lookingAtLens(quat) {
  _forward.set(0, 0, 1).applyQuaternion(quat);
  // Looking nearly straight toward camera (+Z)
  return _forward.z > 0.965 && Math.abs(_forward.x) < 0.24 && Math.abs(_forward.y) < 0.24;
}

export class OpticBlastPower {
  constructor() {
    this.id = "optic";
    this.active = false;
    this.elapsed = 0;
    this.vanishStart = null;
    this.duration = 4.9;
    this.smoothQuat = new THREE.Quaternion();
    this.lastQuat = new THREE.Quaternion();
    this.smoothCenter = { x: 0.5, y: 0.42 };
    this.smoothSpan = 0.13;
  }

  trigger() {
    this.active = true;
    this.elapsed = 0;
    this.vanishStart = null;
  }

  stop() {
    this.active = false;
    this.elapsed = 0;
    this.vanishStart = null;
  }

  needsSegmentation() {
    return false; // Video uses full-frame red flash straight into clean background!
  }

  update({ dt, time, tracking, threeFX, width, height }) {
    if (!this.active) {
      threeFX.setOpticBlast({ visible: false, time });
      return { active: false, vanishAlpha: 1, shakeX: 0, shakeY: 0, overlay: null };
    }

    this.elapsed += dt;
    const t = this.elapsed;

    const pose = computeFacePose(tracking, this.lastQuat);
    const lerpF = Math.min(1, dt * 16);
    this.smoothCenter.x += (pose.eyeCenter.x - this.smoothCenter.x) * lerpF;
    this.smoothCenter.y += (pose.eyeCenter.y - this.smoothCenter.y) * lerpF;
    this.smoothSpan += (pose.eyeSpan - this.smoothSpan) * lerpF;
    this.smoothQuat.slerp(pose.quat, lerpF);

    // Match heroes.js from video: fire sideways freely; trigger red flash vanish when lookingAtLens(dir)
    if (this.vanishStart === null) {
      if ((t > 1.55 && tracking?.faceLandmarks && lookingAtLens(this.smoothQuat)) || t >= 2.75) {
        this.vanishStart = t;
      }
    }

    let charge = 0;
    let fire = 0;
    let visorVisible = true;
    let vanishAlpha = 1;
    let beamScaleY = 1;
    let redFlash = 0;

    if (this.vanishStart === null) {
      if (t < 0.7) {
        // Visor materializes & charges crimson
        charge = Math.min(1, t / 0.7);
      } else {
        // Single combined white/cyan/magenta/red beam firing wherever head turns
        charge = 1;
        const fIn = Math.min(1, (t - 0.7) / 0.14);
        fire = fIn * (0.94 + 0.12 * Math.sin(t * 54));
        beamScaleY = 1.05 + 0.15 * Math.sin(t * 36);
      }
    } else {
      const vt = t - this.vanishStart;
      if (vt < 0.55) {
        // Full webcam tile flooded saturated red with bright upper-center pink-white hotspot
        const p = vt / 0.55;
        fire = Math.max(0, 1 - p * 1.4);
        charge = 1;
        visorVisible = p < 0.35;
        redFlash = Math.sin(Math.min(1, p * 1.35) * Math.PI * 0.5) * 0.94;
        if (p > 0.45) vanishAlpha = 0;
      } else if (vt < 1.55) {
        // Clean empty room fades in cleanly as red clears
        const p = (vt - 0.55) / 1.0;
        visorVisible = false;
        vanishAlpha = 0;
        redFlash = Math.max(0, (1 - p * 1.8) * 0.94);
      } else if (vt < 2.25) {
        // Return gently into call
        visorVisible = false;
        vanishAlpha = Math.min(1, (vt - 1.55) / 0.7);
      } else {
        this.stop();
        threeFX.setOpticBlast({ visible: false, time });
        return { active: false, vanishAlpha: 1, shakeX: 0, shakeY: 0, overlay: null };
      }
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

    return {
      active: true,
      vanishAlpha,
      shakeX: 0,
      shakeY: 0,
      overlay: {
        eyeX: this.smoothCenter.x * width,
        eyeY: this.smoothCenter.y * height,
        faceRadius: Math.max(80, this.smoothSpan * width * 1.65),
        glowStrength: Math.min(1, charge * 0.45 + fire * 0.95),
        flare: fire,
        redFlash,
      },
    };
  }

  draw2DOverlay(ctx, width, height, overlay) {
    if (!overlay) return;

    // Broad additive crimson environmental lighting across face, shirt, hair & walls
    if (overlay.glowStrength > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const grad = ctx.createRadialGradient(
        overlay.eyeX,
        overlay.eyeY,
        overlay.faceRadius * 0.08,
        overlay.eyeX,
        overlay.eyeY,
        overlay.faceRadius * 2.8
      );
      grad.addColorStop(0, `rgba(255, 240, 245, ${0.52 * overlay.glowStrength})`);
      grad.addColorStop(0.22, `rgba(255, 58, 102, ${0.65 * overlay.glowStrength})`);
      grad.addColorStop(0.55, `rgba(238, 16, 45, ${0.38 * overlay.glowStrength})`);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    // Thin horizontal white anamorphic lens flare line from visor origin
    if (overlay.flare > 0.08) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const fg = ctx.createLinearGradient(0, overlay.eyeY, width, overlay.eyeY);
      fg.addColorStop(0, "rgba(255, 255, 255, 0)");
      fg.addColorStop(Math.max(0.05, Math.min(0.95, overlay.eyeX / width)), `rgba(255, 245, 250, ${0.72 * overlay.flare})`);
      fg.addColorStop(1, "rgba(255, 90, 120, 0)");
      ctx.fillStyle = fg;
      ctx.fillRect(0, overlay.eyeY - 4, width, 8);
      ctx.restore();
    }

    // Full-frame saturated red disappearance flash with pale pink-white upper hotspot (5.2s in video)
    if (overlay.redFlash > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(238, 16, 45, ${overlay.redFlash})`;
      ctx.fillRect(0, 0, width, height);
      const hot = ctx.createRadialGradient(width * 0.5, height * 0.36, 10, width * 0.5, height * 0.36, width * 0.45);
      hot.addColorStop(0, `rgba(255, 225, 232, ${overlay.redFlash * 0.72})`);
      hot.addColorStop(1, "rgba(238, 16, 45, 0)");
      ctx.fillStyle = hot;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }
  }
}
