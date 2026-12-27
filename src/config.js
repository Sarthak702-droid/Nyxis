export const GESTURE_HOLD_MS = 600;
export const CLEAN_BG_COUNTDOWN_S = 3;
export const OUTPUT_FPS = 30;
export const MSG_SOURCE_BRIDGE = "mcm-bridge";
export const MSG_SOURCE_ENGINE = "mcm-engine";

export const POWERS = [
  {
    id: "optic-blast",
    slot: 1,
    shortcut: "Alt+Shift+1",
    name: "Optic Blast",
    gesture: "Two fingers near temple",
    accent: "#ff2a3c",
    icon: "⚡",
    implemented: true,
    description:
      "3D ruby quartz visor locks to your head pose, fires a volumetric GLSL laser along your gaze, shakes the frame, and vanishes you into the clean background.",
  },
  {
    id: "sorcerer-portal",
    slot: 2,
    shortcut: "Alt+Shift+2",
    name: "Sorcerer's Portal",
    gesture: "Circular index-finger spin",
    accent: "#ff8c1a",
    icon: "🌀",
    implemented: true,
    description:
      "Spinning sparks open a glowing fiery ring portal, revealing a cosmic sanctum backdrop before pulling you out of frame into your clean room.",
  },
  {
    id: "steel-mask",
    slot: 3,
    shortcut: "Alt+Shift+3",
    name: "Forged Steel Mask",
    gesture: "Coming soon",
    accent: "#2ee68a",
    icon: "🛡️",
    implemented: false,
    description: "Metallic 3D mask with emerald fire ring.",
  },
  {
    id: "teleport-fade",
    slot: 4,
    shortcut: "Alt+Shift+4",
    name: "Teleport Fade",
    gesture: "Coming soon",
    accent: "#60a5fa",
    icon: "💨",
    implemented: false,
    description: "Chromatic smoke-puff teleport vanish.",
  },
  {
    id: "claw-slashes",
    slot: 5,
    shortcut: "Alt+Shift+5",
    name: "Claw Slashes",
    gesture: "Coming soon",
    accent: "#e2e8f0",
    icon: "⚔️",
    implemented: false,
    description: "Three metallic claws slash across the lens.",
  },
  {
    id: "bifrost-beam",
    slot: 6,
    shortcut: "Alt+Shift+6",
    name: "Bifrost Beam",
    gesture: "Coming soon",
    accent: "#a855f7",
    icon: "🌈",
    implemented: false,
    description: "Rainbow prismatic beam sweeps upward.",
  },
  {
    id: "snap-ash",
    slot: 7,
    shortcut: "Alt+Shift+7",
    name: "Snap to Ash",
    gesture: "Coming soon",
    accent: "#f59e0b",
    icon: "✨",
    implemented: false,
    description: "Finger snap disintegrates your silhouette into ash.",
  },
  {
    id: "gold-rings",
    slot: 8,
    shortcut: "Alt+Shift+8",
    name: "Gold Rings",
    gesture: "Coming soon",
    accent: "#facc15",
    icon: "💫",
    implemented: false,
    description: "Orbiting mystic golden energy rings.",
  },
];

export const DEFAULT_POWER_ID = "optic-blast";

export function getPowerById(id) {
  return POWERS.find((p) => p.id === id) || POWERS[0];
}

export function getPowerBySlot(slot) {
  return POWERS.find((p) => p.slot === slot) || null;
}
