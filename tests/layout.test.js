'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF } = require('./helpers');

test('no options enabled yields empty CSS', () => {
  const { TF } = loadTF();
  const off = Object.fromEntries(Object.keys(TF.DEFAULTS).map((k) => [k, typeof TF.DEFAULTS[k] === 'boolean' ? false : TF.DEFAULTS[k]]));
  assert.equal(TF.buildLayoutCss(off), '');
});

test('each toggle adds only its own rule', () => {
  const { TF } = loadTF();
  const base = TF.normalizeSettings({ hideEndCards: false, disableAmbientMode: false });
  for (const key of Object.keys(TF.LAYOUT_RULES)) {
    const css = TF.buildLayoutCss({ ...base, [key]: true });
    assert.match(css, new RegExp(`/\\* ${key} \\*/`));
    assert.equal((css.match(/\/\* \w+ \*\//g) || []).length, 1, key);
  }
});

test('videosPerRow and accentColor generate parameterized CSS', () => {
  const { TF } = loadTF();
  const css = TF.buildLayoutCss(TF.normalizeSettings({ videosPerRow: 6, accentColor: '#00ff88' }));
  assert.match(css, /--ytd-rich-grid-items-per-row: 6/);
  assert.match(css, /repeat\(6,/);
  assert.match(css, /background: #00ff88 !important/);
});

test('generated CSS parses in a real stylesheet', () => {
  const { TF, window } = loadTF();
  const all = Object.fromEntries(Object.keys(TF.LAYOUT_RULES).map((k) => [k, true]));
  const style = TF.injectStyle('t', TF.buildLayoutCss(TF.normalizeSettings({ ...all, videosPerRow: 4, accentColor: '#123456' })));
  assert.ok(style.sheet.cssRules.length > 10);
  assert.equal(window.document.querySelectorAll('#t').length, 1);
  TF.injectStyle('t', 'a{}');
  assert.equal(window.document.querySelectorAll('#t').length, 1);
});

test('value rules are empty at defaults and emit CSS otherwise', () => {
  const { TF } = loadTF();
  for (const [key, rule] of Object.entries(TF.LAYOUT_VALUE_RULES)) {
    assert.equal(rule(TF.DEFAULTS[key]), '', `${key} default`);
  }
  const css = TF.buildLayoutCss(TF.normalizeSettings({ siteFont: 'arial', uiScale: 90, createButton: 'hidden', relatedSize: 'small' }));
  assert.match(css, /font-family: Arial/);
  assert.match(css, /zoom: 0\.9/);
  assert.match(css, /#buttons > ytd-button-renderer \{ display: none/);
  assert.match(css, /width: 120px/);
  assert.match(TF.buildLayoutCss(TF.normalizeSettings({ createButton: 'icon' })), /button-text-content \{ display: none/);
});

test('enum and range settings are validated', () => {
  const { TF } = loadTF();
  const s = TF.normalizeSettings({ siteFont: 'comic-sans', uiScale: 500, relatedSize: 'large', logoTarget: 'nope' });
  assert.equal(s.siteFont, 'default');
  assert.equal(s.uiScale, 130);
  assert.equal(s.relatedSize, 'large');
  assert.equal(s.logoTarget, 'home');
  for (const [key, values] of Object.entries(TF.ENUMS)) assert.ok(values.includes(TF.DEFAULTS[key]), key);
});

test('reduceAnimations never touches the player', () => {
  const { TF } = loadTF();
  const css = TF.buildLayoutCss(TF.normalizeSettings({ reduceAnimations: true, hideEndCards: false, disableAmbientMode: false }));
  assert.match(css, /animation-duration: 0s/);
  assert.match(css, /:not\(#movie_player \*\)/);
});
