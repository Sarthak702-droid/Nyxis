import { POWERS, getPowerById, getPowerBySlot } from "./config.js";
import { POWER_ICONS, UI_ICONS } from "./icons.js";
import { captureModuleFactory } from "./tracker.js";
import { MainCharacterEngine } from "./engine.js";

captureModuleFactory();

const baseUrl =
  typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getURL
    ? chrome.runtime.getURL("assets/mediapipe/")
    : new URL("./assets/mediapipe/", window.location.href).href;

// Static SVG icon mounts
document.getElementById("brandMark").innerHTML = UI_ICONS.brand;
document.getElementById("cameraPromptIcon").innerHTML = UI_ICONS.camera;
document.getElementById("detailGestureIcon").innerHTML = UI_ICONS.hand;
document.getElementById("clearBgBtn").innerHTML = UI_ICONS.reset;

const stageCanvas = document.getElementById("stageCanvas");
const webcamVideo = document.getElementById("webcamVideo");
const cameraOverlay = document.getElementById("cameraOverlay");
const startCamBtn = document.getElementById("startCamBtn");
const cameraError = document.getElementById("cameraError");

const statusDot = document.getElementById("statusDot");
const statusText = document.getElementById("statusText");
const faceBadge = document.getElementById("faceBadge");
const faceVal = document.getElementById("faceVal");
const handVal = document.getElementById("handVal");

const triggerBtn = document.getElementById("triggerBtn");
const triggerIcon = document.getElementById("triggerIcon");
const triggerLabel = document.getElementById("triggerLabel");
const captureBgBtn = document.getElementById("captureBgBtn");
const captureBgIcon = document.getElementById("captureBgIcon");
const captureBgLabel = document.getElementById("captureBgLabel");
const clearBgBtn = document.getElementById("clearBgBtn");
const gestureToggle = document.getElementById("gestureToggle");
const debugToggle = document.getElementById("debugToggle");
const mirrorToggle = document.getElementById("mirrorToggle");
const powerList = document.getElementById("powerList");

const detailDot = document.getElementById("detailDot");
const detailName = document.getElementById("detailName");
const detailShortcut = document.getElementById("detailShortcut");
const detailGesture = document.getElementById("detailGesture");
const detailDesc = document.getElementById("detailDesc");

const powerButtons = [];
for (const p of POWERS) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "effect-row";
  btn.role = "option";
  btn.dataset.powerId = p.id;
  btn.style.setProperty("--accent", p.accent);
  btn.disabled = !p.implemented;
  btn.innerHTML = `
    <span class="effect-icon" aria-hidden="true">${POWER_ICONS[p.id] || ""}</span>
    <span class="effect-text">
      <span class="effect-name">${p.name}</span>
      <span class="effect-gesture">${p.gesture}</span>
    </span>
    <span class="effect-key">${p.slot}</span>
  `;
  if (p.implemented) {
    btn.addEventListener("click", () => {
      engine.setPower(p.id);
      if (typeof chrome !== "undefined" && chrome.storage?.local) {
        chrome.storage.local.set({ activePowerId: p.id });
      }
    });
  }
  powerList.appendChild(btn);
  powerButtons.push(btn);
}

const engine = new MainCharacterEngine({
  baseUrl,
  outputCanvas: stageCanvas,
  onStateChange: updateUI,
});

function formatStatus(status) {
  const phase = status?.phase || "idle";
  const raw = status?.message || "";
  if (phase === "ready") {
    return /cpu/i.test(raw) ? "CPU ready" : "GPU ready";
  }
  if (phase === "loading") return "Loading model";
  if (phase === "error") return "Tracker error";
  return "Standby";
}

function updateUI(state) {
  const power = getPowerById(state.activePowerId);
  const phase = state.trackingStatus?.phase || "idle";

  statusDot.className = `status-dot ${
    phase === "ready" ? "ready" : phase === "loading" ? "loading" : phase === "error" ? "error" : ""
  }`;
  statusText.textContent = formatStatus(state.trackingStatus);
  statusText.title = state.trackingStatus?.message || "";

  faceBadge.classList.toggle("locked", Boolean(state.hasFace));
  faceVal.textContent = state.hasFace ? "Locked" : "—";
  handVal.textContent = String(state.handCount || 0);

  // Trigger button state
  triggerBtn.classList.toggle("running", Boolean(state.powerRunning));
  triggerIcon.innerHTML = state.powerRunning ? UI_ICONS.stop : UI_ICONS.play;
  triggerLabel.textContent = state.powerRunning ? `Stop ${power.name}` : "Trigger";

  // Clean plate button state
  captureBgBtn.classList.toggle("captured", Boolean(state.hasCleanBg && !state.countdownActive));
  if (state.countdownActive) {
    captureBgIcon.innerHTML = UI_ICONS.plate;
    captureBgLabel.textContent = `Capturing in ${state.countdownSec}s`;
  } else if (state.hasCleanBg) {
    captureBgIcon.innerHTML = UI_ICONS.check;
    captureBgLabel.textContent = "Plate ready · Retake";
  } else {
    captureBgIcon.innerHTML = UI_ICONS.plate;
    captureBgLabel.textContent = "Capture plate · 3s";
  }
  clearBgBtn.classList.toggle("hidden", !state.hasCleanBg);

  gestureToggle.checked = Boolean(state.gesturesEnabled);
  debugToggle.checked = Boolean(state.showDebug);

  // Active row selection
  powerButtons.forEach((btn) => {
    const selected = btn.dataset.powerId === state.activePowerId;
    btn.classList.toggle("selected", selected);
    btn.setAttribute("aria-selected", String(selected));
  });

  // Docked inspector detail
  detailDot.style.setProperty("--accent", power.accent);
  detailName.textContent = power.name;
  detailShortcut.textContent = power.shortcut;
  detailGesture.textContent = power.gesture;
  detailDesc.textContent = power.description;
}

// Refresh live face/hand telemetry smoothly
setInterval(() => {
  if (engine.running) updateUI(engine.getState());
}, 250);

async function startCamera() {
  cameraError.classList.add("hidden");
  startCamBtn.disabled = true;
  startCamBtn.textContent = "Starting camera…";

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" },
      audio: false,
    });
    webcamVideo.srcObject = stream;
    await webcamVideo.play();
    cameraOverlay.classList.add("hidden");
    engine.attachVideo(webcamVideo);
    updateUI(engine.getState());
  } catch (err) {
    startCamBtn.disabled = false;
    startCamBtn.textContent = "Retry Camera";
    cameraError.textContent = `Camera access denied: ${err?.message || err}`;
    cameraError.classList.remove("hidden");
  }
}

startCamBtn.addEventListener("click", startCamera);

triggerBtn.addEventListener("click", () => {
  if (engine.currentActivePower?.active) {
    engine.stopPower();
  } else {
    engine.triggerPower(engine.activePowerId);
  }
});

captureBgBtn.addEventListener("click", () => engine.startCleanBgCapture());
clearBgBtn.addEventListener("click", () => engine.clearCleanBg());

gestureToggle.addEventListener("change", () => {
  engine.setGesturesEnabled(gestureToggle.checked);
  if (typeof chrome !== "undefined" && chrome.storage?.local) {
    chrome.storage.local.set({ gesturesEnabled: gestureToggle.checked });
  }
});

debugToggle.addEventListener("change", () => {
  engine.setShowDebug(debugToggle.checked);
});

mirrorToggle.addEventListener("change", () => {
  stageCanvas.classList.toggle("mirrored", mirrorToggle.checked);
});

// Keyboard shortcuts: Alt+Shift+1..8 and Space to trigger
window.addEventListener("keydown", (e) => {
  if (e.code === "Space" && (e.target === document.body || e.target === document.documentElement)) {
    e.preventDefault();
    if (engine.currentActivePower?.active) engine.stopPower();
    else engine.triggerPower(engine.activePowerId);
    return;
  }

  if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey) {
    const slot = parseInt(e.code.replace("Digit", ""), 10);
    if (slot >= 1 && slot <= 8) {
      const p = getPowerBySlot(slot);
      if (p && p.implemented) {
        e.preventDefault();
        engine.setPower(p.id);
      }
    }
  }
});

// Restore saved preferences and auto-start webcam
if (typeof chrome !== "undefined" && chrome.storage?.local) {
  chrome.storage.local.get(["activePowerId", "gesturesEnabled"], (res) => {
    if (res.activePowerId) engine.setPower(res.activePowerId);
    if (typeof res.gesturesEnabled === "boolean") engine.setGesturesEnabled(res.gesturesEnabled);
    updateUI(engine.getState());
  });
} else {
  updateUI(engine.getState());
}

startCamera();
