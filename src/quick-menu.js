/* quick-menu.js: compact popover of on/off toggles (gear button or Alt+Shift+U).
 *
 * Shows every option of the settings dialog's Hide tab plus fields marked `quick: true`, in a two-column grid that
 * fits on screen without scrolling on a normal laptop. Presets, look tweaks and live settings stay in the dialog.
 * Reuses TF.panel.renderControl, so both menus save and render controls the same way.
 */

/** Quick menu groups: [{ heading, fields }]. Pure (unit-tested). */
TF.quickGroups = function quickGroups() {
  const groups = [];
  for (const s of TF.schemaSections()) {
    if (s.section === 'Hide') groups.push(...s.groups.map((g) => ({ heading: g.heading || 'Hide', fields: g.fields })));
  }
  const extra = TF.SETTINGS_SCHEMA.filter((f) => f.quick);
  if (extra.length) groups.push({ heading: 'Behavior', fields: extra });
  return groups;
};

TF.QUICK_CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  ${TF.themeCss('.quick')}
  .quick {
    position: fixed; top: 56px; right: 16px; z-index: 2147483000; width: min(600px, calc(100vw - 32px));
    max-height: calc(100vh - 72px); display: flex; flex-direction: column; overflow: hidden;
    background: var(--bg); color: var(--fg); border: 1px solid var(--line); border-radius: 14px; box-shadow: var(--shadow);
    font: 13px/1.35 Roboto, "Segoe UI", system-ui, -apple-system, Arial, sans-serif; animation: pop .1s ease-out;
  }
  @keyframes pop { from { opacity: 0; transform: translateY(-4px); } }
  header { display: flex; align-items: center; gap: 8px; padding: 8px 8px 8px 14px; border-bottom: 1px solid var(--line); }
  .logo { width: 20px; height: 20px; flex: none; }
  h1 { flex: 1; font-size: 14px; font-weight: 600; margin: 0; }
  .btn { border: 1px solid var(--line); background: var(--bg2); color: var(--fg); font: inherit; padding: 4px 12px;
    border-radius: 14px; cursor: pointer; white-space: nowrap; }
  .btn:hover { background: var(--bg3); }
  .icon-btn { width: 28px; height: 28px; border-radius: 50%; border: 0; background: transparent; color: var(--fg2);
    cursor: pointer; display: grid; place-items: center; }
  .icon-btn:hover { background: var(--bg3); color: var(--fg); }
  svg { display: block; }
  .body { overflow-y: auto; padding: 2px 14px 12px; }
  h2 { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--fg2); margin: 10px 0 2px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 18px; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 4px 0; min-height: 30px; }
  .row.wide { grid-column: 1 / -1; }
  label { cursor: pointer; min-width: 0; }
  ${TF.CONTROLS_CSS}
  .switch { width: 32px; height: 18px; border-radius: 9px; }
  .switch::after { width: 12px; height: 12px; }
  .switch:checked::after { transform: translateX(14px); }
  .seg button { font-size: 12px; padding: 3px 9px; }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  @media (max-width: 520px) { .grid { grid-template-columns: 1fr; } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
`;

TF.quickMenu = {
  host: null,
  anchor: null,
  returnFocus: null,

  isOpen() { return !!(this.host && this.host.isConnected); },

  get root() { return this.host ? this.host.shadowRoot : null; },

  /** anchor: the element that opened the menu (gear); clicks on it toggle instead of counting as "outside". */
  open(anchor = null) {
    if (this.isOpen()) return;
    TF.panel.close();
    this.anchor = anchor;
    this.returnFocus = document.activeElement;
    this.host = TF.el('div', { id: 'unyt-quick-host' });
    const root = this.host.attachShadow({ mode: 'open' });
    root.append(TF.el('style', { text: TF.QUICK_CSS }));
    const box = TF.el('div', {
      class: 'quick', role: 'dialog', 'aria-label': 'UnYouTube quick menu', 'data-theme': TF.panelThemeFor(TF.settings.panelTheme),
    }, [
      TF.el('header', {}, [
        TF.ICON_URL ? TF.el('img', { class: 'logo', src: TF.ICON_URL, alt: '', width: '20', height: '20', draggable: 'false' }) : null,
        TF.el('h1', { text: 'UnYouTube' }),
        TF.el('button', { class: 'btn', text: 'All settings', 'data-action': 'all-settings', title: 'Alt+U', onclick: () => { this.close(); TF.panel.open(); } }),
        TF.el('button', { class: 'icon-btn', title: 'Close (Esc)', 'aria-label': 'Close', onclick: () => this.close() }, [TF.icon('close', 16)]),
      ]),
      TF.el('div', { class: 'body' }),
    ]);
    // Keep YouTube's global hotkeys from firing while the menu has focus.
    for (const type of ['keydown', 'keypress', 'keyup']) {
      box.addEventListener(type, (e) => {
        if (type === 'keydown' && e.key === 'Escape') { e.preventDefault(); this.close(); }
        e.stopPropagation();
      });
    }
    root.append(box);
    (document.body || document.documentElement).append(this.host);
    this.render();
    document.addEventListener('pointerdown', this.onOutside, true);
    const first = root.querySelector('.body input, .body button');
    if (first) first.focus();
  },

  close() {
    if (!this.isOpen()) return;
    document.removeEventListener('pointerdown', this.onOutside, true);
    this.host.remove();
    this.host = null;
    if (this.returnFocus && this.returnFocus.isConnected && typeof this.returnFocus.focus === 'function') this.returnFocus.focus();
  },

  toggle(anchor = null) { if (this.isOpen()) this.close(); else this.open(anchor); },

  /** Arrow function so it can be added and removed as a listener. */
  onOutside: (e) => {
    const m = TF.quickMenu;
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
    if (path.includes(m.host) || (m.anchor && path.includes(m.anchor))) return;
    m.close();
  },

  render() {
    const body = this.root.querySelector('.body');
    body.replaceChildren();
    for (const g of TF.quickGroups()) {
      body.append(TF.el('h2', { text: g.heading }), TF.el('div', { class: 'grid' }, g.fields.map((f) => {
        const id = `unyq-${f.key}`;
        return TF.el('div', { class: f.type === 'select' ? 'row wide' : 'row', 'data-key': f.key, title: f.desc || null }, [
          TF.el('label', { for: id, text: f.label }),
          TF.panel.renderControl(f, id),
        ]);
      })));
    }
  },

  /** Re-render after a settings change (this menu, another tab or the dialog), keeping focus and scroll. */
  refresh() {
    const root = this.root;
    const body = root.querySelector('.body');
    const scroll = body.scrollTop;
    const active = root.activeElement;
    const row = active && active.closest ? active.closest('[data-key]') : null;
    const value = active && active.dataset ? active.dataset.value : '';
    root.querySelector('.quick').dataset.theme = TF.panelThemeFor(TF.settings.panelTheme);
    this.render();
    body.scrollTop = scroll;
    if (!row) return;
    const target = root.querySelector(`[data-key="${row.dataset.key}"] ${value ? `[data-value="${value}"]` : 'input'}`);
    if (target) target.focus();
  },

  init() {
    TF.onSettings(() => { if (this.isOpen()) this.refresh(); });
  },
};
