/* settings-panel.js: in-page settings dialog (Alt+U, userscript menu, or the masthead gear). */

TF.SETTINGS_SCHEMA = [
  { section: 'Hide' },
  { key: 'hideShorts', label: 'Hide Shorts (shelves, sidebar entry, results)' },
  { key: 'hideComments', label: 'Hide comments' },
  { key: 'hideRelated', label: 'Hide related videos sidebar' },
  { key: 'hideEndCards', label: 'Hide end screen cards and info cards' },
  { key: 'disableAmbientMode', label: 'Disable ambient mode glow' },
  { key: 'hideDoodles', label: 'Hide logo Doodles (always show the normal logo)' },
  { section: 'Look' },
  { key: 'squareCorners', label: 'Square thumbnails, buttons and chips' },
  { key: 'squarePlayer', label: 'Square player corners' },
  { key: 'squareAvatars', label: 'Square avatars' },
  { key: 'siteFont', label: 'Site font', type: 'select', options: [['default', 'YouTube default'], ['roboto', 'Roboto (2015 on)'], ['arial', 'Arial (before 2015)']] },
  { key: 'uiScale', label: 'UI scale (%)', type: 'number', step: 5 },
  { key: 'videosPerRow', label: 'Videos per row on home (0 = default)', type: 'number' },
  { key: 'accentColor', label: 'Progress bar color (unchecked = default)', type: 'color' },
  { key: 'classicSpinner', label: 'Classic player loading spinner' },
  { section: 'Top bar' },
  { key: 'compactMasthead', label: 'Compact top bar' },
  { key: 'topbarShadow', label: 'Shadow under the top bar' },
  { key: 'wideSearch', label: 'Wider search box' },
  { key: 'logoTarget', label: 'YouTube logo opens', type: 'select', options: [['home', 'Home'], ['subscriptions', 'Subscriptions'], ['history', 'History'], ['watchLater', 'Watch later']] },
  { key: 'homeRedirect', label: 'Opening Home redirects to', type: 'select', options: [['off', 'Nothing (stay on Home)'], ['subscriptions', 'Subscriptions']] },
  { key: 'createButton', label: 'Create button', type: 'select', options: [['default', 'Default'], ['icon', 'Icon only'], ['hidden', 'Hidden']] },
  { key: 'hideVoiceSearch', label: 'Hide voice search button' },
  { section: 'Sidebar' },
  { key: 'hideMiniGuide', label: 'Hide the collapsed icon sidebar' },
  { key: 'expandSubscriptions', label: 'Auto-expand subscriptions in the sidebar' },
  { section: 'Watch page' },
  { key: 'theaterByDefault', label: 'Theater mode by default' },
  { key: 'loopByDefault', label: 'Loop videos by default' },
  { key: 'relatedSize', label: 'Related video thumbnails', type: 'select', options: [['default', 'Default'], ['small', 'Small (classic)'], ['large', 'Large']] },
  { key: 'classicSubscribe', label: 'Classic red, square Subscribe button' },
  { key: 'hideCastButton', label: 'Hide Cast button in the player' },
  { section: 'Livestreams' },
  { key: 'liveDvr', label: 'Rewind controls on live streams' },
  { key: 'liveSkipSeconds', label: 'Short skip (seconds)', type: 'number' },
  { key: 'liveLongSkipSeconds', label: 'Long skip, Alt+\u2190/\u2192 (seconds)', type: 'number' },
  { key: 'liveEdgeMarginSeconds', label: 'Snap to live within (seconds)', type: 'number' },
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
  #unyt-panel .unyt-presets { display: flex; flex-wrap: wrap; gap: 6px; }
  #unyt-panel select { max-width: 180px; }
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
        const [min, max] = TF.RANGES[f.key] || [0, 9999];
        input = TF.el('input', { type: 'number', min: String(min), max: String(max), step: String(f.step || 1), value: String(s[f.key]) });
      } else if (f.type === 'select') {
        input = TF.el('select', {}, f.options.map(([value, text]) => TF.el('option', { value, text, selected: s[f.key] === value })));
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
        else if (f.type === 'select') patch[f.key] = i.value;
        else if (f.type === 'color') patch[f.key] = i.enabled.checked ? i.color.value : '';
        else patch[f.key] = i.checked;
      }
      TF.saveSettings(patch);
      close();
    };
    const reset = () => { TF.saveSettings({ ...TF.DEFAULTS }); close(); TF.panel.open(); };

    const panel = TF.el('div', { id: 'unyt-panel', role: 'dialog', 'aria-label': 'UnYouTube settings' }, [
      TF.el('h2', { text: 'UnYouTube Experience' }),
      TF.el('h3', { text: 'Presets' }),
      TF.el('div', { class: 'unyt-presets' }, Object.entries(TF.PRESETS).map(([name, p]) => TF.el('button', {
        text: p.label,
        title: 'Replaces your look settings; keeps what you hide, redirects and live settings',
        onclick: () => { TF.saveSettings(TF.presetSettings(name, TF.settings)); close(); TF.panel.open(); },
      }))),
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
