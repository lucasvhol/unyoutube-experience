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
