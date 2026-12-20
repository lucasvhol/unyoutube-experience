'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF, plain } = require('./helpers');

test('normalizeSettings fills defaults and drops unknown keys', () => {
  const { TF } = loadTF();
  const s = TF.normalizeSettings({ bogus: 1, hideShorts: true });
  assert.equal(s.hideShorts, true);
  assert.equal(s.bogus, undefined);
  assert.deepEqual([...Object.keys(s)].sort(), [...Object.keys(TF.DEFAULTS)].sort());
});

test('normalizeSettings rejects bad types and clamps numbers', () => {
  const { TF } = loadTF();
  const s = TF.normalizeSettings({ hideShorts: 'yes', videosPerRow: 99, liveSkipSeconds: 0, accentColor: 'red', liveEdgeMarginSeconds: -4 });
  assert.equal(s.hideShorts, false);
  assert.equal(s.videosPerRow, 8);
  assert.equal(s.liveSkipSeconds, 1);
  assert.equal(s.accentColor, '');
  assert.equal(s.liveEdgeMarginSeconds, TF.DEFAULTS.liveEdgeMarginSeconds);
  assert.equal(TF.normalizeSettings({ accentColor: '#AbCdEf' }).accentColor, '#abcdef');
  assert.deepEqual(plain(TF.normalizeSettings(null)), plain(TF.normalizeSettings({})));
});

test('settings persist to localStorage and notify listeners', () => {
  const { TF, window } = loadTF();
  let seen = null;
  TF.onSettings((s) => { seen = s; });
  TF.saveSettings({ hideComments: true });
  assert.equal(seen.hideComments, true);
  assert.equal(JSON.parse(window.localStorage.getItem('unyoutube.settings')).hideComments, true);
});

test('stored settings are loaded on startup', () => {
  const { TF } = loadTF({ stored: { hideShorts: true, videosPerRow: 5 } });
  assert.equal(TF.settings.hideShorts, true);
  assert.equal(TF.settings.videosPerRow, 5);
});

test('el() builds nodes without innerHTML', () => {
  const { TF } = loadTF();
  const n = TF.el('input', { type: 'checkbox', checked: true, class: 'x', 'aria-label': 'a' });
  assert.equal(n.checked, true);
  assert.equal(n.className, 'x');
  assert.equal(n.getAttribute('aria-label'), 'a');
  const p = TF.el('p', { text: '<b>hi</b>' }, [TF.el('span', { text: 'c' }), null, 'd']);
  assert.equal(p.textContent, '<b>hi</b>cd');
  assert.equal(p.querySelector('b'), null);
});

test('reloadSettings picks up changes saved by another tab and notifies listeners once', () => {
  const { TF, window } = loadTF({ stored: { hideShorts: false } });
  let calls = 0;
  TF.onSettings(() => { calls += 1; });
  window.localStorage.setItem('unyoutube.settings', JSON.stringify({ hideShorts: true }));
  assert.equal(TF.reloadSettings(), true);
  assert.equal(TF.settings.hideShorts, true);
  assert.equal(TF.reloadSettings(), false, 'unchanged storage is a no-op');
  assert.equal(calls, 1);
});

test('watchStorage reloads on storage events and back/forward cache restores', () => {
  const { TF, window } = loadTF();
  TF.watchStorage();
  window.localStorage.setItem('unyoutube.settings', JSON.stringify({ hideComments: true }));
  window.dispatchEvent(new window.StorageEvent('storage', { key: 'unyoutube.settings' }));
  assert.equal(TF.settings.hideComments, true);
  window.localStorage.setItem('unyoutube.settings', JSON.stringify({ hideComments: false }));
  window.dispatchEvent(new window.PageTransitionEvent('pageshow', { persisted: true }));
  assert.equal(TF.settings.hideComments, false);
});

test('watchStorage uses GM_addValueChangeListener for remote changes only', () => {
  const { TF, window } = loadTF();
  let listener = null;
  window.GM_addValueChangeListener = (key, fn) => { assert.equal(key, 'unyoutube.settings'); listener = fn; };
  TF.watchStorage();
  assert.equal(typeof listener, 'function');
  listener('unyoutube.settings', null, { hideShorts: true }, false);
  assert.equal(TF.settings.hideShorts, false, 'local writes are already applied');
  listener('unyoutube.settings', null, { hideShorts: true }, true);
  assert.equal(TF.settings.hideShorts, true);
});

test('injectStyle waits for <html> when run before it exists, then attaches once', async () => {
  const { TF, window } = loadTF();
  const { document } = window;
  document.documentElement.remove();
  TF.injectStyle('unyt-x', 'a{}');
  TF.injectStyle('unyt-x', 'b{}');
  document.append(document.createElement('html'));
  await new Promise((r) => setTimeout(r, 0));
  const styles = document.querySelectorAll('#unyt-x');
  assert.equal(styles.length, 1);
  assert.equal(styles[0].textContent, 'b{}');
});

test('injectStyle re-creates a style that the page removed', () => {
  const { TF, window } = loadTF();
  TF.injectStyle('unyt-y', 'a{}').remove();
  TF.injectStyle('unyt-y', 'a{}');
  assert.ok(window.document.getElementById('unyt-y'));
});

test('main() keeps initialising later modules when one throws', () => {
  const { TF } = loadTF();
  let panel = false;
  TF.features.init = () => { throw new Error('boom'); };
  TF.liveDvr.init = () => {};
  TF.panel.init = () => { panel = true; };
  const err = console.error;
  console.error = () => {};
  try { TF.main(); } finally { console.error = err; }
  assert.equal(panel, true);
});
