import { POWERS, getPowerById, getPowerBySlot } from "./config.js";
import { captureModuleFactory } from "./tracker.js";
import { MainCharacterEngine } from "./engine.js";

captureModuleFactory();

const baseUrl =
  typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getURL
    ? chrome.runtime.getURL("assets/mediapipe/")
    : new URL("./assets/mediapipe/", window.location.href).href;

const stageCanvas = document.getElementById("stageCanvas");
const webcamVideo = document.getElementById("webcamVideo");
const cameraOverlay = document.getElementById("cameraOverlay");
const startCamBtn = document.getElementById("startCamBtn");
const cameraError = document.getElementById("cameraError");

const statusDot = document.getElementById("statusDot");
const statusText = document.getElementById("statusText");
const faceBadge = document.getElementById("faceBadge");
const handBadge = document.getElementById("handBadge");

const triggerBtn = document.getElementById("triggerBtn");
const captureBgBtn = document.getElementById("captureBgBtn");
const clearBgBtn = document.getElementById("clearBgBtn");
const gestureToggle = document.getElementById("gestureToggle");
const debugToggle = document.getElementById("debugToggle");
const mirrorToggle = document.getElementById("mirrorToggle");
const powerList = document.getElementById("powerList");

const powerButtons = [];
for (const p of POWERS) {
  const btn = document.createElement("button");
  btn.className = "power-card";
  btn.dataset.powerId = p.id;
  btn.style.setProperty("--accent", p.accent);
  btn.disabled = !p.implemented;
  btn.innerHTML = `
    <span class="power-emoji">${p.icon}</span>
    <div class="power-info">
      <div class="power-row">
        <span>${p.name}</span>
        <span class="power-key">${p.slot}</span>
      </div>
      <div class="power-gesture">${p.gesture}</div>
    </div>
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

function updateUI(state) {
  const power = getPowerById(state.activePowerId);
  const phase = state.trackingStatus?.phase || "idle";

  statusDot.className = `dot ${phase === "ready" ? "ready" : phase === "loading" ? "loading" : phase === "error" ? "error" : ""}`;
  statusText.textContent = state.trackingStatus?.message || "Ready";
  faceBadge.textContent = `Face: ${state.hasFace ? "Locked" : "—"}`;
  handBadge.textContent = `Hands: ${state.handCount}`;

  triggerBtn.textContent = state.powerRunning
    ? `Stop ${power.name}`
    : `Fire ${power.name} (Space)`;

  captureBgBtn.textContent = state.countdownActive
    ? `Capturing in ${state.countdownSec}…`
    : state.hasCleanBg
      ? "✓ Clean Background (Retake)"
      : "Capture Clean Background (3s)";
  captureBgBtn.classList.toggle("captured", state.hasCleanBg);
  clearBgBtn.classList.toggle("hidden", !state.hasCleanBg);

  gestureToggle.checked = state.gesturesEnabled;
  debugToggle.checked = state.showDebug;

  powerButtons.forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.powerId === state.activePowerId);
  });
}

// Refresh live face/hand badges smoothly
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
    startCamBtn.textContent = "Retry Webcam";
    cameraError.textContent = `Could not access webcam: ${err?.message || err}`;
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
  if (e.code === "Space" && e.target === document.body) {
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
