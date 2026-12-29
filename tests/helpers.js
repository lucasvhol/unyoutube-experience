'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { after } = require('node:test');
const { JSDOM } = require('jsdom');

const open = [];
after(() => { for (const w of open) w.close(); });

const MODULES = ['core.js', 'i18n.js', 'layout.js', 'live-dvr.js', 'features.js', 'shortcuts.js', 'playback.js', 'filters.js',
  'presets.js', 'backup.js', 'settings-panel.js', 'main.js'];

/** Load all src modules into a fresh jsdom window with TF.TEST=true (main() not run). */
function loadTF({ url = 'https://www.youtube.com/', html = '<!doctype html><html><head></head><body></body></html>', stored } = {}) {
  const dom = new JSDOM(html, { url, runScripts: 'outside-only' });
  if (stored !== undefined) dom.window.localStorage.setItem('unyoutube.settings', JSON.stringify(stored));
  const body = MODULES.map((m) => fs.readFileSync(path.join(__dirname, '..', 'src', m), 'utf8')).join('\n');
  dom.window.eval(`(function () { 'use strict'; const TF = { TEST: true };\n${body}\nwindow.__TF = TF; })();`);
  open.push(dom.window);
  return { dom, window: dom.window, TF: dom.window.__TF };
}

/** Copy a value from the jsdom realm into this one (deepStrictEqual compares prototypes). */
const plain = (v) => JSON.parse(JSON.stringify(v));

module.exports = { loadTF, plain };
