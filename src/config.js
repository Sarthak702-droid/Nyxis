export const GESTURE_HOLD_MS = 600;
export const CLEAN_BG_COUNTDOWN_S = 3;
export const OUTPUT_FPS = 30;
export const MSG_SOURCE_BRIDGE = "mcm-bridge";
export const MSG_SOURCE_ENGINE = "mcm-engine";

// Desaturated studio-safe accents (15-20% reduced chroma for obsidian-zinc UI)
export const POWERS = [
  {
    id: "optic",
    slot: 1,
    shortcut: "Alt+Shift+1",
    name: "Optic Blast",
    gesture: "Two fingers on temple",
    accent: "#dc4c5d",
    implemented: true,
    description:
      "Visor locks to head pose and projects a single beam along your gaze. Turning toward the lens triggers a crimson flash to the clean plate.",
  },
  {
    id: "steel-mask",
    slot: 2,
    shortcut: "Alt+Shift+2",
    name: "Steel Mask",
    gesture: "Open palm raised",
    accent: "#3ba874",
    implemented: true,
    description:
      "Vertical emerald scan forms the metallic mask and hood, builds dual hand spheres, then sweeps an overhead disc downward to reveal the plate.",
  },
  {
    id: "portal",
    slot: 3,
    shortcut: "Alt+Shift+3",
    name: "Sorcerer's Portal",
    gesture: "Palm out + sweep",
    accent: "#d98d45",
    implemented: true,
    description:
      "Golden mandala opens a vertical oval portal to the beach backdrop, pulls your silhouette inward, and holds open over the empty chair.",
  },
  {
    id: "telepath",
    slot: 4,
    shortcut: "Alt+Shift+4",
    name: "Telepath Fade",
    gesture: "Flat palm near temple",
    accent: "#5ba4cf",
    implemented: true,
    description:
      "Concentric waves pulse from your temples with split ghost trails as your silhouette dissolves smoothly into the clean plate.",
  },
  {
    id: "claws",
    slot: 5,
    shortcut: "Alt+Shift+5",
    name: "Claw Slashes",
    gesture: "Three fingers raised",
    accent: "#a1a1aa",
    implemented: true,
    description:
      "Three staggered diagonal metallic slashes sweep across the frame with brief lens shake and sparks before cutting to the clean plate.",
  },
  {
    id: "bifrost",
    slot: 6,
    shortcut: "Alt+Shift+6",
    name: "Bifrost Beam",
    gesture: "Hand raised overhead",
    accent: "#9a7bd8",
    implemented: true,
    description:
      "Overhead charge drops a vertical chromatic column with concentric base rings, extracting your silhouette and lingering over the chair.",
  },
  {
    id: "snap",
    slot: 7,
    shortcut: "Alt+Shift+7",
    name: "Snap to Ash",
    gesture: "Thumb + middle snap",
    accent: "#cf9948",
    implemented: true,
    description:
      "Pinch release fires a shockwave ring and seeds ember-edged ash particles from your segmented silhouette, swept sideways into the plate.",
  },
  {
    id: "gold-rings",
    slot: 8,
    shortcut: "Alt+Shift+8",
    name: "Gold Rings",
    gesture: "Both palms forward",
    accent: "#c9ae58",
    implemented: true,
    description:
      "Three tilted geometric rings orbit your torso, then collapse inward with a warm exposure flash into the clean plate.",
  },
];

export const DEFAULT_POWER_ID = "optic";

export function getPowerById(id) {
  return POWERS.find((p) => p.id === id) || POWERS[0];
}

export function getPowerBySlot(slot) {
  return POWERS.find((p) => p.slot === slot) || null;
}
