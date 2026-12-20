/* settings-panel.js: in-page settings dialog (Alt+U, userscript menu, or the masthead gear). */

TF.SETTINGS_SCHEMA = [
  { section: 'Layout' },
  { key: 'hideShorts', label: 'Hide Shorts (shelves, sidebar entry, results)' },
  { key: 'hideComments', label: 'Hide comments' },
  { key: 'hideRelated', label: 'Hide related videos sidebar' },
  { key: 'hideEndCards', label: 'Hide end screen cards and info cards' },
  { key: 'disableAmbientMode', label: 'Disable ambient mode glow' },
  { key: 'squareCorners', label: 'Square corners (classic look)' },
  { key: 'squareAvatars', label: 'Square avatars' },
  { key: 'compactMasthead', label: 'Compact top bar' },
  { key: 'videosPerRow', label: 'Videos per row on home (0 = default)', type: 'number', min: 0, max: 8 },
  { key: 'accentColor', label: 'Progress bar color (empty = default)', type: 'color' },
  { section: 'Livestreams' },
  { key: 'liveDvr', label: 'Rewind controls on live streams' },
  { key: 'liveSkipSeconds', label: 'Short skip (seconds)', type: 'number', min: 1, max: 600 },
  { key: 'liveLongSkipSeconds', label: 'Long skip, Alt+←/→ (seconds)', type: 'number', min: 1, max: 3600 },
  { key: 'liveEdgeMarginSeconds', label: 'Snap to live within (seconds)', type: 'number', min: 0, max: 30 },
];

TF.PANEL_CSS = `
  #unyt-panel-backdrop { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,.5);
    display: flex; align-items: center; justify-content: center; }
  #unyt-panel { background: var(--yt-spec-base-background, #fff); color: var(--yt-spec-text-primary, #0f0f0f);
    font: 14px/1.4 Roboto, Arial, sans-serif; width: min(440px, 92vw); max-height: 86vh; overflow: auto;
    border-radius: 12px; padding: 16px 20px; box-shadow: 0 8px 32px rgba(0,0,0,.4); }
  #unyt-panel h2 { font-size: 18px; margin: 0 0 8px; }
  #unyt-panel h3 { font-size: 13px; text-transform: uppercase; letter-spacing: .05em; opacity: .7; margin: 14px 0 6px; }
  #unyt-panel label { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 4px 0; }
  #unyt-panel input[type=number] { width: 64px; }
  #unyt-panel .unyt-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }
  #unyt-panel button { font: inherit; padding: 6px 14px; border-radius: 18px; border: 0; cursor: pointer;
    background: var(--yt-spec-badge-chip-background, #eee); color: inherit; }
`;

TF.panel = {
  open() {
    if (document.getElementById('unyt-panel-backdrop')) return;
    TF.injectStyle('unyoutube-panel', TF.PANEL_CSS);
    const s = TF.settings;
    const inputs = {};
    const rows = TF.SETTINGS_SCHEMA.map((f) => {
      if (f.section) return TF.el('h3', { text: f.section });
      let input;
      if (f.type === 'number') {
        input = TF.el('input', { type: 'number', min: String(f.min), max: String(f.max), value: String(s[f.key]) });
      } else if (f.type === 'color') {
        const color = TF.el('input', { type: 'color', value: s[f.key] || '#ff0000' });
        const enabled = TF.el('input', { type: 'checkbox', checked: !!s[f.key], title: 'Use custom color' });
        input = { color, enabled };
        inputs[f.key] = input;
        return TF.el('label', {}, [f.label, TF.el('span', {}, [enabled, ' ', color])]);
      } else {
        input = TF.el('input', { type: 'checkbox', checked: !!s[f.key] });
      }
      inputs[f.key] = input;
      return TF.el('label', {}, [f.label, input]);
    });

    const close = () => backdrop.remove();
    const save = () => {
      const patch = {};
      for (const f of TF.SETTINGS_SCHEMA) {
        if (f.section) continue;
        const i = inputs[f.key];
        if (f.type === 'number') patch[f.key] = Number(i.value);
        else if (f.type === 'color') patch[f.key] = i.enabled.checked ? i.color.value : '';
        else patch[f.key] = i.checked;
      }
      TF.saveSettings(patch);
      close();
    };
    const reset = () => { TF.saveSettings({ ...TF.DEFAULTS }); close(); TF.panel.open(); };

    const panel = TF.el('div', { id: 'unyt-panel', role: 'dialog', 'aria-label': 'UnYouTube settings' }, [
      TF.el('h2', { text: 'UnYouTube Experience' }),
      ...rows,
      TF.el('div', { class: 'unyt-actions' }, [
        TF.el('button', { text: 'Reset', onclick: reset }),
        TF.el('button', { text: 'Cancel', onclick: close }),
        TF.el('button', { text: 'Save', onclick: save }),
      ]),
    ]);
    const backdrop = TF.el('div', {
      id: 'unyt-panel-backdrop',
      onclick: (e) => { if (e.target === backdrop) close(); },
      onkeydown: (e) => { if (e.key === 'Escape') close(); e.stopPropagation(); },
    }, [panel]);
    document.body.append(backdrop);
  },

  init() {
    try {
      if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand('UnYouTube settings', () => TF.panel.open());
    } catch (_) { /* manager without menu support */ }
    document.addEventListener('keydown', (e) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        TF.panel.open();
      }
    }, true);
  },
};
