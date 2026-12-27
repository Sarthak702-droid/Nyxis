const SVG_BASE = 'width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"';

export const POWER_ICONS = {
  optic: `<svg ${SVG_BASE}><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><line x1="7" y1="12" x2="21" y2="12"/><circle cx="10" cy="12" r="2"/></svg>`,
  "steel-mask": `<svg ${SVG_BASE}><path d="M12 3l7 3v5c0 4.8-3 8.4-7 10-4-1.6-7-5.2-7-10V6l7-3Z"/><path d="M8.5 11.2h2.5"/><path d="M13 11.2h2.5"/><path d="M12 8.5v7"/></svg>`,
  portal: `<svg ${SVG_BASE}><circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="4.5" ry="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17" stroke-dasharray="2 3"/></svg>`,
  telepath: `<svg ${SVG_BASE}><circle cx="12" cy="12" r="2.2"/><path d="M7.8 16.2a6 6 0 0 1 0-8.4"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4"/><path d="M4.8 19.2a10.2 10.2 0 0 1 0-14.4"/><path d="M19.2 4.8a10.2 10.2 0 0 1 0 14.4"/></svg>`,
  claws: `<svg ${SVG_BASE}><path d="M5 19L15 5"/><path d="M9.5 19L19.5 5"/><path d="M14 19L21 9.5"/></svg>`,
  bifrost: `<svg ${SVG_BASE}><path d="M9 3v18"/><path d="M15 3v18"/><path d="M12 3v18" stroke-dasharray="3 3"/><ellipse cx="12" cy="19" rx="7" ry="2.2"/></svg>`,
  snap: `<svg ${SVG_BASE}><path d="M12 3l1.6 4.8L18.5 9l-4.2 2.9L15.4 17 12 14l-3.4 3 1.1-5.1L5.5 9l4.9-1.2L12 3Z"/><circle cx="19" cy="18.5" r="1"/></svg>`,
  "gold-rings": `<svg ${SVG_BASE}><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-24 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(24 12 12)"/><circle cx="12" cy="12" r="1.5"/></svg>`,
};

export const UI_ICONS = {
  brand: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M6.5 12h11"/></svg>`,
  camera: `<svg ${SVG_BASE}><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.2-1.8h4.6L15.5 6h2A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-8Z"/><circle cx="12" cy="12.5" r="3.2"/></svg>`,
  plate: `<svg ${SVG_BASE}><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 15l4.5-4.5L12 15l3.5-3.5L21 16"/></svg>`,
  reset: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>`,
  play: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.2v13.6L18.5 12 7 5.2Z"/></svg>`,
  stop: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  hand: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a1.5 1.5 0 0 0-3 0v3"/><path d="M15 9V4.5a1.5 1.5 0 0 0-3 0V9"/><path d="M12 9V5.5a1.5 1.5 0 0 0-3 0V11"/><path d="M9 11V8.5a1.5 1.5 0 0 0-3 0V14a6 6 0 0 0 6 6h1.5a4.5 4.5 0 0 0 4.5-4.5v-4.5a1.5 1.5 0 0 0-3 0"/></svg>`,
  keyboard: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M7.5 14h9"/></svg>`,
  external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5h5v5"/><path d="M10 14L19 5"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>`,
};
