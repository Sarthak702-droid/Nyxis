(() => {
  const MSG_SOURCE_BRIDGE = "mcm-bridge";
  const MSG_SOURCE_ENGINE = "mcm-engine";

  const POWERS = [
    { id: "optic-blast", slot: 1, name: "Optic Blast", icon: "⚡", gesture: "2 fingers @ temple", accent: "#ff2a3c", implemented: true },
    { id: "sorcerer-portal", slot: 2, name: "Portal", icon: "🌀", gesture: "Index finger circle", accent: "#ff8c1a", implemented: true },
    { id: "steel-mask", slot: 3, name: "Steel Mask", icon: "🛡️", gesture: "Soon", accent: "#2ee68a", implemented: false },
    { id: "teleport-fade", slot: 4, name: "Teleport", icon: "💨", gesture: "Soon", accent: "#60a5fa", implemented: false },
    { id: "claw-slashes", slot: 5, name: "Claws", icon: "⚔️", gesture: "Soon", accent: "#e2e8f0", implemented: false },
    { id: "bifrost-beam", slot: 6, name: "Bifrost", icon: "🌈", gesture: "Soon", accent: "#a855f7", implemented: false },
    { id: "snap-ash", slot: 7, name: "Snap Ash", icon: "✨", gesture: "Soon", accent: "#f59e0b", implemented: false },
    { id: "gold-rings", slot: 8, name: "Gold Rings", icon: "💫", gesture: "Soon", accent: "#facc15", implemented: false },
  ];

  const mediapipeBaseUrl = chrome.runtime.getURL("assets/mediapipe/");
  const hudCssUrl = chrome.runtime.getURL("content/hud.css");

  let uiState = {
    activePowerId: "optic-blast",
    gesturesEnabled: true,
    hasCleanBg: false,
    countdownActive: false,
    countdownSec: 0,
    powerRunning: false,
    trackingStatus: { phase: "idle", message: "Waiting for camera…" },
    cameraHooked: false,
  };

  let hudMounted = false;
  let refs = null;

  function postToEngine(payload) {
    window.postMessage({ source: MSG_SOURCE_BRIDGE, ...payload }, "*");
  }

  function loadInitialConfig() {
    chrome.storage.local.get(["activePowerId", "gesturesEnabled"], (res) => {
      if (res.activePowerId) uiState.activePowerId = res.activePowerId;
      if (typeof res.gesturesEnabled === "boolean") uiState.gesturesEnabled = res.gesturesEnabled;
      postToEngine({
        type: "init-config",
        mediapipeBaseUrl,
        activePowerId: uiState.activePowerId,
        gesturesEnabled: uiState.gesturesEnabled,
      });
      renderUI();
    });
  }

  function savePrefs() {
    chrome.storage.local.set({
      activePowerId: uiState.activePowerId,
      gesturesEnabled: uiState.gesturesEnabled,
    });
  }

  function selectPower(powerId) {
    const p = POWERS.find((item) => item.id === powerId);
    if (!p || !p.implemented) return;
    uiState.activePowerId = p.id;
    savePrefs();
    postToEngine({ type: "set-power", powerId: p.id });
    renderUI();
  }

  // Listen to messages from MAIN world engine
  window.addEventListener("message", async (event) => {
    if (event.source !== window) return;
    const data = event.data;
    if (!data || data.source !== MSG_SOURCE_ENGINE) return;

    if (data.type === "engine-ready" || data.type === "request-config") {
      loadInitialConfig();
    } else if (data.type === "camera-hooked") {
      uiState.cameraHooked = Boolean(data.active);
      renderUI();
    } else if (data.type === "state" && data.state) {
      uiState = { ...uiState, ...data.state };
      renderUI();
    } else if (data.type === "request-asset") {
      try {
        const url = chrome.runtime.getURL(data.relativePath);
        const resp = await fetch(url);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const buffer = await resp.arrayBuffer();
        window.postMessage(
          { source: MSG_SOURCE_BRIDGE, type: "asset-data", requestId: data.requestId, buffer },
          "*",
          [buffer]
        );
      } catch (err) {
        window.postMessage(
          {
            source: MSG_SOURCE_BRIDGE,
            type: "asset-data",
            requestId: data.requestId,
            error: err?.message || String(err),
          },
          "*"
        );
      }
    }
  });

  // Alt+Shift+1..8 keyboard shortcuts
  window.addEventListener(
    "keydown",
    (e) => {
      if (!e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey) return;
      const num = parseInt(e.code.replace("Digit", ""), 10);
      if (num >= 1 && num <= 8) {
        const power = POWERS.find((p) => p.slot === num);
        if (power && power.implemented) {
          e.preventDefault();
          selectPower(power.id);
        }
      }
    },
    true
  );

  function renderUI() {
    if (!refs) return;
    const activePower = POWERS.find((p) => p.id === uiState.activePowerId) || POWERS[0];
    refs.fabLabel.textContent = `${activePower.icon} ${activePower.name}`;

    const phase = uiState.trackingStatus?.phase || "idle";
    refs.dot.className = `mcm-dot ${phase === "ready" ? "ready" : phase === "loading" ? "loading" : phase === "error" ? "error" : ""}`;
    refs.status.textContent = uiState.trackingStatus?.message || (uiState.cameraHooked ? "Camera hooked" : "Waiting for camera…");

    refs.bgBtn.textContent = uiState.countdownActive
      ? `Capturing in ${uiState.countdownSec}…`
      : uiState.hasCleanBg
        ? "✓ Clean BG (Retake)"
        : "Capture Clean BG (3s)";
    refs.bgBtn.className = `mcm-btn ${uiState.hasCleanBg ? "captured" : ""}`;
    refs.clearBgBtn.style.display = uiState.hasCleanBg ? "inline-flex" : "none";

    refs.gestureSwitch.className = `mcm-switch ${uiState.gesturesEnabled ? "on" : ""}`;
    refs.gestureSwitch.setAttribute("aria-pressed", String(uiState.gesturesEnabled));

    refs.triggerBtn.textContent = uiState.powerRunning ? "Stop Effect" : `Fire ${activePower.name}`;

    refs.powerButtons.forEach((btn) => {
      const id = btn.dataset.powerId;
      btn.classList.toggle("selected", id === uiState.activePowerId);
    });
  }

  function mountHUD() {
    if (hudMounted || !document.body) return;
    hudMounted = true;

    const host = document.createElement("div");
    host.id = "mcm-hud-host";
    const shadow = host.attachShadow({ mode: "open" });

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = hudCssUrl;
    shadow.appendChild(link);

    const wrap = document.createElement("div");
    wrap.className = "mcm-wrap";

    const panel = document.createElement("div");
    panel.className = "mcm-panel hidden";
    panel.innerHTML = `
      <div class="mcm-header">
        <div>
          <div class="mcm-title">Main Character Mode</div>
          <div class="mcm-status" data-ref="status">Waiting for camera…</div>
        </div>
        <button class="mcm-close" data-ref="closeBtn" title="Minimize">×</button>
      </div>

      <div class="mcm-actions">
        <button class="mcm-btn" data-ref="bgBtn">Capture Clean BG (3s)</button>
        <button class="mcm-btn ghost" data-ref="clearBgBtn" title="Clear clean background" style="display:none">Reset</button>
      </div>

      <button class="mcm-btn primary" data-ref="triggerBtn">Fire Optic Blast</button>

      <div class="mcm-toggle-row">
        <div class="mcm-toggle-meta">
          <span>Gesture Triggers</span>
          <span class="mcm-toggle-sub">Hold 0.6s to fire</span>
        </div>
        <button class="mcm-switch on" data-ref="gestureSwitch" aria-label="Toggle gesture triggers"></button>
      </div>

      <div class="mcm-grid" data-ref="grid"></div>
      <div class="mcm-hint">Shortcuts: Alt+Shift+1..8 · Keep Meet blur Off</div>
    `;

    const fab = document.createElement("button");
    fab.className = "mcm-fab";
    fab.innerHTML = `<span class="mcm-dot" data-ref="dot"></span><span data-ref="fabLabel">⚡ Optic Blast</span>`;

    wrap.appendChild(panel);
    wrap.appendChild(fab);
    shadow.appendChild(wrap);
    document.body.appendChild(host);

    const grid = panel.querySelector('[data-ref="grid"]');
    const powerButtons = [];
    for (const p of POWERS) {
      const btn = document.createElement("button");
      btn.className = "mcm-power";
      btn.dataset.powerId = p.id;
      btn.style.setProperty("--accent", p.accent);
      btn.disabled = !p.implemented;
      btn.innerHTML = `
        <div class="mcm-power-top">
          <span>${p.icon} ${p.name}</span>
          <span class="mcm-power-key">${p.slot}</span>
        </div>
        <div class="mcm-power-sub">${p.gesture}</div>
      `;
      if (p.implemented) {
        btn.addEventListener("click", () => selectPower(p.id));
      }
      grid.appendChild(btn);
      powerButtons.push(btn);
    }

    refs = {
      fab,
      panel,
      dot: fab.querySelector('[data-ref="dot"]'),
      fabLabel: fab.querySelector('[data-ref="fabLabel"]'),
      status: panel.querySelector('[data-ref="status"]'),
      closeBtn: panel.querySelector('[data-ref="closeBtn"]'),
      bgBtn: panel.querySelector('[data-ref="bgBtn"]'),
      clearBgBtn: panel.querySelector('[data-ref="clearBgBtn"]'),
      triggerBtn: panel.querySelector('[data-ref="triggerBtn"]'),
      gestureSwitch: panel.querySelector('[data-ref="gestureSwitch"]'),
      powerButtons,
    };

    fab.addEventListener("click", () => panel.classList.toggle("hidden"));
    refs.closeBtn.addEventListener("click", () => panel.classList.add("hidden"));
    refs.bgBtn.addEventListener("click", () => postToEngine({ type: "capture-bg" }));
    refs.clearBgBtn.addEventListener("click", () => postToEngine({ type: "clear-bg" }));
    refs.triggerBtn.addEventListener("click", () => {
      if (uiState.powerRunning) {
        postToEngine({ type: "stop-power" });
      } else {
        postToEngine({ type: "trigger-power", powerId: uiState.activePowerId });
      }
    });
    refs.gestureSwitch.addEventListener("click", () => {
      uiState.gesturesEnabled = !uiState.gesturesEnabled;
      savePrefs();
      postToEngine({ type: "set-gestures", enabled: uiState.gesturesEnabled });
      renderUI();
    });

    renderUI();
  }

  // Send initial config immediately at document_start
  loadInitialConfig();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountHUD, { once: true });
  } else {
    mountHUD();
  }
})();
