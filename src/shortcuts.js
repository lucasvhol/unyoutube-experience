/* shortcuts.js: user-defined keyboard shortcuts. Stored as "Alt+KeyU" (modifiers + KeyboardEvent.code). */

/** The combo a keydown stands for, or '' for a bare modifier press. Pure function (unit-tested). */
TF.eventCombo = function eventCombo(e) {
  if (!e.key || /^(Control|Alt|AltGraph|Shift|Meta|Dead|Process|Unidentified)$/.test(e.key) && !e.code) return '';
  if (/^(Control|Alt|Shift|Meta|OS)(Left|Right)$/.test(e.code)) return '';
  // Prefer the letter over the physical key, so shortcuts match the printed label on Dvorak/AZERTY layouts.
  // Alt can turn a letter into a symbol (macOS), in which case only the physical key is left.
  const code = /^[a-z]$/i.test(e.key) ? `Key${e.key.toUpperCase()}` : (e.code || e.key);
  const combo = (e.ctrlKey ? 'Ctrl+' : '') + (e.altKey ? 'Alt+' : '') + (e.shiftKey ? 'Shift+' : '') + (e.metaKey ? 'Meta+' : '') + code;
  return TF.SHORTCUT_RE.test(combo) ? combo : '';
};

TF.KEY_LABELS = Object.freeze({
  ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Comma: ',', Period: '.', Slash: '/', Semicolon: ';',
  Quote: '\'', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`',
});

/** "Alt+KeyU" -> "Alt+U". Pure function (unit-tested). */
TF.formatShortcut = function formatShortcut(combo) {
  if (!combo) return '';
  const parts = combo.split('+');
  const code = parts.pop();
  return [...parts, TF.KEY_LABELS[code] || code.replace(/^(Key|Digit)(?=.$)/, '')].join('+');
};

TF.shortcuts = {
  /** True while the settings menu is recording a new combo. */
  recording: false,

  /** Setting -> action. Actions return false when they don't apply, so the key press reaches YouTube. */
  ACTIONS: {
    shortcutMenu: () => TF.panel.toggle(),
    shortcutRewind: () => TF.liveDvr.root ? TF.liveSeekBy(-TF.settings.liveLongSkipSeconds) : false,
    shortcutForward: () => TF.liveDvr.root ? TF.liveSeekBy(TF.settings.liveLongSkipSeconds) : false,
    shortcutGoLive: () => TF.liveDvr.root ? TF.goLive() : false,
    shortcutSlower: () => TF.playback.nudge(-0.25),
    shortcutFaster: () => TF.playback.nudge(0.25),
    shortcutSpeedReset: () => TF.playback.nudge(0),
  },

  onKey(e) {
    if (this.recording) return;
    const combo = TF.eventCombo(e);
    if (!combo) return;
    const name = Object.keys(this.ACTIONS).find((k) => TF.settings[k] === combo);
    if (!name) return;
    const t = (typeof e.composedPath === 'function' && e.composedPath()[0]) || e.target;
    const typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    // The menu shortcut works from the search box too, unless it is a plain key you may want to type.
    if (typing && !(name === 'shortcutMenu' && /^(Ctrl|Alt|Meta)\+/.test(combo))) return;
    if (this.ACTIONS[name]() === false) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  },

  /** Assign a combo; the same combo on another action is cleared so one key never does two things. */
  assign(key, combo) {
    const patch = { [key]: combo };
    if (combo) for (const other of Object.keys(this.ACTIONS)) if (other !== key && TF.settings[other] === combo) patch[other] = '';
    TF.saveSettings(patch);
  },

  init() {
    document.addEventListener('keydown', (e) => this.onKey(e), true);
  },
};
