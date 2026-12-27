import { GESTURE_HOLD_MS } from "./config.js";

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function isFingerExtended(hand, tipIdx, pipIdx, mcpIdx) {
  const wrist = hand[0];
  const tipDist = dist(hand[tipIdx], wrist);
  const pipDist = dist(hand[pipIdx], wrist);
  const mcpDist = dist(hand[mcpIdx], wrist);
  return tipDist > pipDist * 1.06 && tipDist > mcpDist * 1.15;
}

function isFingerCurled(hand, tipIdx, pipIdx) {
  const wrist = hand[0];
  return dist(hand[tipIdx], wrist) < dist(hand[pipIdx], wrist) * 1.14;
}

function isOpenPalm(hand) {
  return (
    isFingerExtended(hand, 8, 6, 5) &&
    isFingerExtended(hand, 12, 10, 9) &&
    isFingerExtended(hand, 16, 14, 13) &&
    isFingerExtended(hand, 20, 18, 17)
  );
}

function palmCenter(hand) {
  return {
    x: (hand[0].x + hand[5].x + hand[9].x + hand[13].x + hand[17].x) / 5,
    y: (hand[0].y + hand[5].y + hand[9].y + hand[13].y + hand[17].y) / 5,
  };
}

function getTemples(faceLandmarks) {
  if (!faceLandmarks) return null;
  const leftTemple = faceLandmarks[127] || faceLandmarks[234] || faceLandmarks[33];
  const rightTemple = faceLandmarks[356] || faceLandmarks[454] || faceLandmarks[263];
  const faceWidth = Math.max(0.06, dist(leftTemple, rightTemple));
  return { leftTemple, rightTemple, faceWidth };
}

function detectTwoFingersOnTemple(faceLandmarks, hands) {
  const t = getTemples(faceLandmarks);
  if (!t || !hands?.length) return null;
  const threshold = t.faceWidth * 0.68;

  for (const hand of hands) {
    if (
      isFingerExtended(hand, 8, 6, 5) &&
      isFingerExtended(hand, 12, 10, 9) &&
      (isFingerCurled(hand, 16, 14) || isFingerCurled(hand, 20, 18))
    ) {
      const tipMid = {
        x: (hand[8].x + hand[12].x) * 0.5,
        y: (hand[8].y + hand[12].y) * 0.5,
      };
      const dL = dist(tipMid, t.leftTemple);
      const dR = dist(tipMid, t.rightTemple);
      if (dL < threshold || dR < threshold) {
        return dL < dR ? t.leftTemple : t.rightTemple;
      }
    }
  }
  return null;
}

function detectFlatPalmNearTemple(faceLandmarks, hands) {
  const t = getTemples(faceLandmarks);
  if (!t || !hands?.length) return null;
  const threshold = t.faceWidth * 0.9;

  for (const hand of hands) {
    if (isOpenPalm(hand)) {
      const pc = palmCenter(hand);
      const dL = dist(pc, t.leftTemple);
      const dR = dist(pc, t.rightTemple);
      if (dL < threshold || dR < threshold) {
        return dL < dR ? t.leftTemple : t.rightTemple;
      }
    }
  }
  return null;
}

function detectThreeFingersClaws(hands) {
  if (!hands?.length) return null;
  for (const hand of hands) {
    if (
      isFingerExtended(hand, 8, 6, 5) &&
      isFingerExtended(hand, 12, 10, 9) &&
      isFingerExtended(hand, 16, 14, 13) &&
      isFingerCurled(hand, 20, 18)
    ) {
      return hand[12];
    }
  }
  return null;
}

function detectRaisedOpenPalm(faceLandmarks, hands) {
  if (!hands?.length) return null;
  const headY = faceLandmarks ? (faceLandmarks[10]?.y ?? 0.25) : 0.35;
  for (const hand of hands) {
    if (isOpenPalm(hand)) {
      const pc = palmCenter(hand);
      if (pc.y < headY + 0.38) {
        return pc;
      }
    }
  }
  return null;
}

function detectOverheadHand(faceLandmarks, hands) {
  if (!hands?.length) return null;
  const topY = faceLandmarks ? (faceLandmarks[10]?.y ?? 0.25) : 0.28;
  for (const hand of hands) {
    const pc = palmCenter(hand);
    if (pc.y < Math.max(0.24, topY + 0.06)) {
      return pc;
    }
  }
  return null;
}

function detectBothPalmsForward(hands) {
  if (!hands || hands.length < 2) return null;
  if (isOpenPalm(hands[0]) && isOpenPalm(hands[1])) {
    const a = palmCenter(hands[0]);
    const b = palmCenter(hands[1]);
    return { x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5 };
  }
  return null;
}

function detectSnapPinch(hands) {
  if (!hands?.length) return null;
  for (const hand of hands) {
    const palmSize = Math.max(0.05, dist(hand[0], hand[9]));
    const pinchDist = dist(hand[4], hand[12]);
    // Thumb tip + middle tip close together = snap ready / firing
    if (pinchDist < palmSize * 0.34) {
      return {
        x: (hand[4].x + hand[12].x) * 0.5,
        y: (hand[4].y + hand[12].y) * 0.5,
      };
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

    this.spinTrail = [];
    this.lastCircleCenter = null;
    this.lastCircleRadius = 0.14;
  }

  resetHold() {
    this.holdStartMs = null;
    this.holdingPowerId = null;
    this.holdAnchor = null;
  }

  _updateSpinTrail(hands, nowMs) {
    this.spinTrail = this.spinTrail.filter((p) => nowMs - p.t < 1050);
    if (!hands?.length) return null;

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

    let cx = 0;
    let cy = 0;
    for (const p of this.spinTrail) {
      cx += p.x;
      cy += p.y;
    }
    cx /= this.spinTrail.length;
    cy /= this.spinTrail.length;

    let avgR = 0;
    for (const p of this.spinTrail) avgR += Math.hypot(p.x - cx, p.y - cy);
    avgR /= this.spinTrail.length;
    if (avgR < 0.045 || avgR > 0.36) return null;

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

    if (radialDev < 0.48 && Math.abs(totalAngle) > Math.PI * 1.0) {
      this.lastCircleCenter = { x: cx, y: cy };
      this.lastCircleRadius = avgR;
      return { x: cx, y: cy, radius: avgR };
    }
    return null;
  }

  _matchActivePower(activePowerId, tracking, nowMs) {
    const { faceLandmarks, hands } = tracking;
    switch (activePowerId) {
      case "optic":
        return detectTwoFingersOnTemple(faceLandmarks, hands);
      case "steel-mask":
        return detectRaisedOpenPalm(faceLandmarks, hands);
      case "portal": {
        const spin = this._updateSpinTrail(hands, nowMs);
        if (spin) return { x: spin.x, y: spin.y };
        // Also support the video's raised forward open palm + second hand
        if (hands && hands.length >= 2 && isOpenPalm(hands[0])) {
          const p = palmCenter(hands[0]);
          return { x: Math.min(0.75, p.x + 0.14), y: p.y };
        }
        return null;
      }
      case "telepath":
        return detectFlatPalmNearTemple(faceLandmarks, hands);
      case "claws":
        return detectThreeFingersClaws(hands);
      case "bifrost":
        return detectOverheadHand(faceLandmarks, hands);
      case "snap":
        return detectSnapPinch(hands);
      case "gold-rings":
        return detectBothPalmsForward(hands);
      default:
        return null;
    }
  }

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

    const anchor = this._matchActivePower(activePowerId, tracking, nowMs);
    if (anchor) {
      if (this.holdingPowerId !== activePowerId) {
        this.holdingPowerId = activePowerId;
        this.holdStartMs = nowMs;
      }
      this.holdAnchor = anchor;
      const requiredHold = activePowerId === "snap" ? 320 : GESTURE_HOLD_MS;
      const elapsed = nowMs - this.holdStartMs;
      const progress = Math.min(1, elapsed / requiredHold);

      result.holdingPowerId = activePowerId;
      result.progress = progress;
      result.anchor = anchor;

      if (elapsed >= requiredHold) {
        result.triggeredPowerId = activePowerId;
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
