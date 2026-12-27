import { GESTURE_HOLD_MS } from "./config.js";

function dist(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

function isFingerExtended(hand, tipIdx, pipIdx, mcpIdx) {
  const wrist = hand[0];
  const tipDist = dist(hand[tipIdx], wrist);
  const pipDist = dist(hand[pipIdx], wrist);
  const mcpDist = dist(hand[mcpIdx], wrist);
  return tipDist > pipDist * 1.07 && tipDist > mcpDist * 1.18;
}

function isFingerCurled(hand, tipIdx, pipIdx) {
  const wrist = hand[0];
  return dist(hand[tipIdx], wrist) < dist(hand[pipIdx], wrist) * 1.12;
}

/**
 * Checks if either hand has index + middle fingers extended near either temple.
 */
function detectTwoFingersNearTemple(faceLandmarks, hands) {
  if (!faceLandmarks || !hands || hands.length === 0) return null;

  // Approximate temples using outer face/cheekbone landmarks
  const leftTemple = faceLandmarks[127] || faceLandmarks[234] || faceLandmarks[33];
  const rightTemple = faceLandmarks[356] || faceLandmarks[454] || faceLandmarks[263];
  const faceWidth = Math.max(0.06, dist(leftTemple, rightTemple));
  const threshold = faceWidth * 0.65;

  for (const hand of hands) {
    const indexExt = isFingerExtended(hand, 8, 6, 5);
    const middleExt = isFingerExtended(hand, 12, 10, 9);
    const ringCurled = isFingerCurled(hand, 16, 14);
    const pinkyCurled = isFingerCurled(hand, 20, 18);

    if (indexExt && middleExt && (ringCurled || pinkyCurled)) {
      const tipMid = {
        x: (hand[8].x + hand[12].x) * 0.5,
        y: (hand[8].y + hand[12].y) * 0.5,
      };
      const dLeft = dist(tipMid, leftTemple);
      const dRight = dist(tipMid, rightTemple);
      if (dLeft < threshold || dRight < threshold) {
        return dLeft < dRight ? leftTemple : rightTemple;
      }
    }
  }
  return null;
}

export class GestureDetector {
  constructor() {
    this.holdStartMs = null;
    this.holdingPowerId = null;
    this.holdAnchor = null;
    this.cooldownUntilMs = 0;

    // Trail buffer for index-finger circular spin detection
    this.spinTrail = []; // [{x, y, t}]
    this.lastCircleCenter = null;
    this.lastCircleRadius = 0.14;
  }

  resetHold() {
    this.holdStartMs = null;
    this.holdingPowerId = null;
    this.holdAnchor = null;
  }

  _updateSpinTrail(hands, nowMs) {
    // Keep last 1.05s of index fingertip history
    this.spinTrail = this.spinTrail.filter((p) => nowMs - p.t < 1050);

    if (!hands || hands.length === 0) return null;

    // Pick first hand with index finger extended
    let activeTip = null;
    for (const hand of hands) {
      if (isFingerExtended(hand, 8, 6, 5)) {
        activeTip = hand[8];
        break;
      }
    }
    if (!activeTip) return null;

    const prev = this.spinTrail[this.spinTrail.length - 1];
    if (!prev || dist(prev, activeTip) > 0.008) {
      this.spinTrail.push({ x: activeTip.x, y: activeTip.y, t: nowMs });
    }

    if (this.spinTrail.length < 10) return null;

    // Compute centroid & average radius
    let cx = 0;
    let cy = 0;
    for (const p of this.spinTrail) {
      cx += p.x;
      cy += p.y;
    }
    cx /= this.spinTrail.length;
    cy /= this.spinTrail.length;

    let avgR = 0;
    for (const p of this.spinTrail) {
      avgR += Math.hypot(p.x - cx, p.y - cy);
    }
    avgR /= this.spinTrail.length;

    // Reject tiny jitters or giant whole-screen sweeps
    if (avgR < 0.045 || avgR > 0.34) return null;

    // Measure radial consistency and cumulative signed angle swept
    let radialDev = 0;
    let totalAngle = 0;
    let prevAngle = Math.atan2(this.spinTrail[0].y - cy, this.spinTrail[0].x - cx);
    for (let i = 0; i < this.spinTrail.length; i++) {
      const p = this.spinTrail[i];
      const r = Math.hypot(p.x - cx, p.y - cy);
      radialDev += Math.abs(r - avgR) / avgR;
      if (i > 0) {
        const ang = Math.atan2(p.y - cy, p.x - cx);
        let delta = ang - prevAngle;
        while (delta > Math.PI) delta -= Math.PI * 2;
        while (delta < -Math.PI) delta += Math.PI * 2;
        totalAngle += delta;
        prevAngle = ang;
      }
    }
    radialDev /= this.spinTrail.length;

    // Require a reasonably circular motion (> 190 degrees swept in one direction)
    if (radialDev < 0.45 && Math.abs(totalAngle) > Math.PI * 1.05) {
      this.lastCircleCenter = { x: cx, y: cy };
      this.lastCircleRadius = avgR;
      return { x: cx, y: cy, radius: avgR };
    }
    return null;
  }

  /**
   * Returns { triggeredPowerId, holdingPowerId, progress, anchor, spinCenter, spinRadius }
   */
  update({ tracking, activePowerId, enabled, nowMs }) {
    const result = {
      triggeredPowerId: null,
      holdingPowerId: null,
      progress: 0,
      anchor: null,
      spinCenter: this.lastCircleCenter,
      spinRadius: this.lastCircleRadius,
    };

    if (!enabled || !tracking || nowMs < this.cooldownUntilMs) {
      this.resetHold();
      return result;
    }

    let matchedPowerId = null;
    let anchor = null;

    if (activePowerId === "optic-blast") {
      anchor = detectTwoFingersNearTemple(tracking.faceLandmarks, tracking.hands);
      if (anchor) matchedPowerId = "optic-blast";
    } else if (activePowerId === "sorcerer-portal") {
      const spin = this._updateSpinTrail(tracking.hands, nowMs);
      if (spin) {
        matchedPowerId = "sorcerer-portal";
        anchor = { x: spin.x, y: spin.y };
        result.spinCenter = anchor;
        result.spinRadius = spin.radius;
      }
    }

    if (matchedPowerId) {
      if (this.holdingPowerId !== matchedPowerId) {
        this.holdingPowerId = matchedPowerId;
        this.holdStartMs = nowMs;
      }
      this.holdAnchor = anchor;
      const elapsed = nowMs - this.holdStartMs;
      const progress = Math.min(1, elapsed / GESTURE_HOLD_MS);

      result.holdingPowerId = matchedPowerId;
      result.progress = progress;
      result.anchor = anchor;

      if (elapsed >= GESTURE_HOLD_MS) {
        result.triggeredPowerId = matchedPowerId;
        this.cooldownUntilMs = nowMs + 1800;
        this.spinTrail = [];
        this.resetHold();
      }
    } else {
      this.resetHold();
    }

    return result;
  }
}
