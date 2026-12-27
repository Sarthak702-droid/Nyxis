(() => {
  const MSG_SOURCE_BRIDGE = "mcm-bridge";
  const MSG_SOURCE_ENGINE = "mcm-engine";

  const SVG = 'width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';
  const ICONS = {
    optic: `<svg ${SVG}><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><line x1="7" y1="12" x2="21" y2="12"/><circle cx="10" cy="12" r="2"/></svg>`,
    "steel-mask": `<svg ${SVG}><path d="M12 3l7 3v5c0 4.8-3 8.4-7 10-4-1.6-7-5.2-7-10V6l7-3Z"/><path d="M8.5 11.2h2.5"/><path d="M13 11.2h2.5"/><path d="M12 8.5v7"/></svg>`,
    portal: `<svg ${SVG}><circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="4.5" ry="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17" stroke-dasharray="2 3"/></svg>`,
    telepath: `<svg ${SVG}><circle cx="12" cy="12" r="2.2"/><path d="M7.8 16.2a6 6 0 0 1 0-8.4"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4"/><path d="M4.8 19.2a10.2 10.2 0 0 1 0-14.4"/><path d="M19.2 4.8a10.2 10.2 0 0 1 0 14.4"/></svg>`,
    claws: `<svg ${SVG}><path d="M5 19L15 5"/><path d="M9.5 19L19.5 5"/><path d="M14 19L21 9.5"/></svg>`,
    bifrost: `<svg ${SVG}><path d="M9 3v18"/><path d="M15 3v18"/><path d="M12 3v18" stroke-dasharray="3 3"/><ellipse cx="12" cy="19" rx="7" ry="2.2"/></svg>`,
    snap: `<svg ${SVG}><path d="M12 3l1.6 4.8L18.5 9l-4.2 2.9L15.4 17 12 14l-3.4 3 1.1-5.1L5.5 9l4.9-1.2L12 3Z"/><circle cx="19" cy="18.5" r="1"/></svg>`,
    "gold-rings": `<svg ${SVG}><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-24 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(24 12 12)"/><circle cx="12" cy="12" r="1.5"/></svg>`,
    close: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>`,
    check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
    plate: `<svg ${SVG}><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 15l4.5-4.5L12 15l3.5-3.5L21 16"/></svg>`,
    play: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.2v13.6L18.5 12 7 5.2Z"/></svg>`,
    stop: `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
  };

  const POWERS = [
    { id: "optic", slot: 1, name: "Optic", gesture: "2 fingers on temple", accent: "#dc4c5d" },
    { id: "steel-mask", slot: 2, name: "Steel Mask", gesture: "Open palm raised", accent: "#3ba874" },
    { id: "portal", slot: 3, name: "Portal", gesture: "Palm out + sweep", accent: "#d98d45" },
    { id: "telepath", slot: 4, name: "Telepath", gesture: "Flat palm @ temple", accent: "#5ba4cf" },
    { id: "claws", slot: 5, name: "Claws", gesture: "3 fingers raised", accent: "#a1a1aa" },
    { id: "bifrost", slot: 6, name: "Bifrost", gesture: "Hand overhead", accent: "#9a7bd8" },
    { id: "snap", slot: 7, name: "Snap Ash", gesture: "Thumb + middle snap", accent: "#cf9948" },
    { id: "gold-rings", slot: 8, name: "Gold Rings", gesture: "Both palms forward", accent: "#c9ae58" },
  ];

  const mediapipeBaseUrl = chrome.runtime.getURL("assets/mediapipe/");
  const hudCssUrl = chrome.runtime.getURL("content/hud.css");

  let uiState = {
    activePowerId: "optic",
    gesturesEnabled: true,
    hasCleanBg: false,
    countdownActive: false,
    countdownSec: 0,
    powerRunning: false,
    trackingStatus: { phase: "idle", message: "Waiting for camera" },
    cameraHooked: false,
  };

  let hudMounted = false;
  let refs = null;

  function postToEngine(payload) {
    window.postMessage({ source: MSG_SOURCE_BRIDGE, ...payload }, "*");
  }

  function loadInitialConfig() {
    chrome.storage.local.get(["activePowerId", "gesturesEnabled"], (res) => {
      if (res.activePowerId && POWERS.some((p) => p.id === res.activePowerId)) {
        uiState.activePowerId = res.activePowerId;
      }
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
    if (!p) return;
    uiState.activePowerId = p.id;
    savePrefs();
    postToEngine({ type: "set-power", powerId: p.id });
    renderUI();
  }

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

  window.addEventListener(
    "keydown",
    (e) => {
      if (!e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey) return;
      const num = parseInt(e.code.replace("Digit", ""), 10);
      if (num >= 1 && num <= 8) {
        const power = POWERS.find((p) => p.slot === num);
        if (power) {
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
    refs.fabIcon.innerHTML = ICONS[activePower.id] || ICONS.optic;
    refs.fab.title = `Main Character Mode — ${activePower.name}`;

    const phase = uiState.trackingStatus?.phase || "idle";
    refs.dot.className = `mcm-dot ${
      phase === "ready" ? "ready" : phase === "loading" ? "loading" : phase === "error" ? "error" : ""
    }`;
    refs.status.textContent =
      uiState.trackingStatus?.message || (uiState.cameraHooked ? "Camera hooked" : "Waiting for camera");

    if (uiState.countdownActive) {
      refs.bgBtn.innerHTML = `${ICONS.plate}<span>Capturing in ${uiState.countdownSec}s</span>`;
    } else if (uiState.hasCleanBg) {
      refs.bgBtn.innerHTML = `${ICONS.check}<span>Plate ready · Retake</span>`;
    } else {
      refs.bgBtn.innerHTML = `${ICONS.plate}<span>Capture plate · 3s</span>`;
    }
    refs.bgBtn.className = `mcm-btn ${uiState.hasCleanBg && !uiState.countdownActive ? "captured" : ""}`;
    refs.clearBgBtn.style.display = uiState.hasCleanBg ? "inline-flex" : "none";

    refs.gestureSwitch.className = `mcm-switch ${uiState.gesturesEnabled ? "on" : ""}`;
    refs.gestureSwitch.setAttribute("aria-pressed", String(uiState.gesturesEnabled));

    refs.triggerBtn.className = `mcm-btn primary ${uiState.powerRunning ? "running" : ""}`;
    refs.triggerBtn.innerHTML = uiState.powerRunning
      ? `${ICONS.stop}<span>Stop ${activePower.name}</span>`
      : `${ICONS.play}<span>Trigger ${activePower.name}</span>`;

    refs.powerButtons.forEach((btn) => {
      btn.classList.toggle("selected", btn.dataset.powerId === uiState.activePowerId);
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

    const fab = document.createElement("button");
    fab.type = "button";
    fab.className = "mcm-fab";
    fab.innerHTML = `<span class="mcm-fab-icon" data-ref="fabIcon">${ICONS.optic}</span><span class="mcm-dot" data-ref="dot"></span>`;

    const panel = document.createElement("div");
    panel.className = "mcm-panel hidden";
    panel.innerHTML = `
      <div class="mcm-header">
        <div class="mcm-brand">
          <div class="mcm-title-row">
            <span class="mcm-title">Main Character Mode</span>
            <span class="mcm-ver">3.0</span>
          </div>
          <div class="mcm-status" data-ref="status">Waiting for camera</div>
        </div>
        <button type="button" class="mcm-close" data-ref="closeBtn" title="Minimize" aria-label="Minimize">${ICONS.close}</button>
      </div>

      <button type="button" class="mcm-btn primary" data-ref="triggerBtn">${ICONS.play}<span>Trigger Optic</span></button>

      <div class="mcm-actions">
        <button type="button" class="mcm-btn" data-ref="bgBtn">${ICONS.plate}<span>Capture plate · 3s</span></button>
        <button type="button" class="mcm-btn ghost" data-ref="clearBgBtn" title="Clear clean plate" aria-label="Clear clean plate" style="display:none">${ICONS.close}</button>
      </div>

      <div class="mcm-toggle-row">
        <div class="mcm-toggle-meta">
          <span class="mcm-toggle-label">Gesture triggers</span>
          <span class="mcm-toggle-sub">Hold pose to fire automatically</span>
        </div>
        <button type="button" class="mcm-switch on" data-ref="gestureSwitch" aria-label="Toggle gesture triggers"></button>
      </div>

      <div class="mcm-grid" data-ref="grid"></div>
      <div class="mcm-hint">Alt+Shift+1–8 · Keep Meet blur off</div>
    `;

    wrap.appendChild(fab);
    wrap.appendChild(panel);
    shadow.appendChild(wrap);
    document.body.appendChild(host);

    const grid = panel.querySelector('[data-ref="grid"]');
    const powerButtons = [];
    for (const p of POWERS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mcm-power";
      btn.dataset.powerId = p.id;
      btn.style.setProperty("--accent", p.accent);
      btn.innerHTML = `
        <div class="mcm-power-top">
          <span class="mcm-power-name-wrap">
            <span class="mcm-power-icon">${ICONS[p.id] || ""}</span>
            <span class="mcm-power-name">${p.name}</span>
          </span>
          <span class="mcm-power-key">${p.slot}</span>
        </div>
        <div class="mcm-power-sub">${p.gesture}</div>
      `;
      btn.addEventListener("click", () => selectPower(p.id));
      grid.appendChild(btn);
      powerButtons.push(btn);
    }

    refs = {
      fab,
      fabIcon: fab.querySelector('[data-ref="fabIcon"]'),
      dot: fab.querySelector('[data-ref="dot"]'),
      panel,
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
      if (uiState.powerRunning) postToEngine({ type: "stop-power" });
      else postToEngine({ type: "trigger-power", powerId: uiState.activePowerId });
    });
    refs.gestureSwitch.addEventListener("click", () => {
      uiState.gesturesEnabled = !uiState.gesturesEnabled;
      savePrefs();
      postToEngine({ type: "set-gestures", enabled: uiState.gesturesEnabled });
      renderUI();
    });

    renderUI();
  }

  loadInitialConfig();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountHUD, { once: true });
  } else {
    mountHUD();
  }
})();
