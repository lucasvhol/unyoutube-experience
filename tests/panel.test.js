'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF, plain } = require('./helpers');

const MASTHEAD = '<!doctype html><html><body><ytd-masthead><div id="end"><div id="buttons"></div></div></ytd-masthead><p id="page">page</p></body></html>';

function openPanel(opts = {}) {
  const ctx = loadTF({ html: MASTHEAD, ...opts });
  ctx.TF.panel.init();
  ctx.TF.panel.open();
  const $ = (sel) => ctx.TF.panel.root.querySelector(sel);
  const $$ = (sel) => [...ctx.TF.panel.root.querySelectorAll(sel)];
  const key = (target, k, extra = {}) =>
    target.dispatchEvent(new ctx.window.KeyboardEvent('keydown', { key: k, bubbles: true, composed: true, ...extra }));
  const search = (q) => { const s = $('.search'); s.value = q; s.dispatchEvent(new ctx.window.Event('input', { bubbles: true })); };
  const go = (cat) => { $('[data-action="all-settings"]').click(); $(`[data-cat="${cat}"]`).click(); };
  return { ...ctx, $, $$, key, search, go };
}

test('schema covers every setting exactly once', () => {
  const { TF } = loadTF();
  const keys = TF.SETTINGS_SCHEMA.filter((f) => f.key).map((f) => f.key);
  assert.equal(new Set(keys).size, keys.length, 'no duplicates');
  assert.deepEqual([...keys].sort(), [...Object.keys(TF.DEFAULTS)].sort());
  for (const f of TF.SETTINGS_SCHEMA.filter((x) => x.type === 'select')) {
    assert.deepEqual([...f.options.map(([v]) => v)].sort(), [...TF.ENUMS[f.key]].sort(), f.key);
  }
});

test('quick view lists every Hide option plus quick fields, grouped', () => {
  const { TF } = loadTF();
  const groups = TF.quickGroups();
  assert.deepEqual(plain(groups.map((g) => g.heading)), ['Feeds and search', 'Watch page', 'Top bar and sidebar', 'Behavior']);
  const keys = groups.flatMap((g) => g.fields.map((f) => f.key));
  for (const f of TF.schemaSections().find((s) => s.section === 'Hide').fields) assert.ok(keys.includes(f.key), f.key);
  assert.ok(keys.includes('disableAutoplay') && keys.includes('homeRedirect'));
  assert.equal(new Set(keys).size, keys.length, 'no duplicates');
});

test('opens on the quick toggles in a shadow root, search focused', () => {
  const { TF, $, $$, window } = openPanel();
  assert.ok(window.document.getElementById('unyt-settings-host').shadowRoot);
  assert.equal($('[role="dialog"]').getAttribute('aria-labelledby'), 'unyt-title');
  assert.equal(TF.panel.view, 'quick');
  assert.equal($$('main .grid .row').length, TF.quickGroups().reduce((n, g) => n + g.fields.length, 0));
  assert.equal($('[data-action="back"]'), null, 'no back button on the first level');
  assert.ok(!$('header').textContent.includes('null'), 'omitted header parts leave no text behind');
  assert.equal(TF.panel.root.activeElement, $('.search'));
});

test('quick toggles apply instantly, persist and keep focus', () => {
  const { TF, $, window } = openPanel();
  const input = () => $('[data-key="hideLiveChat"] input');
  input().focus();
  input().click();
  assert.equal(TF.settings.hideLiveChat, true);
  assert.equal(JSON.parse(window.localStorage.getItem('unyoutube.settings')).hideLiveChat, true);
  assert.equal(input().checked, true, 're-rendered with new value');
  assert.equal(TF.panel.root.activeElement, input(), 'focus kept after re-render');
  $('[data-key="homeRedirect"] [data-value="subscriptions"]').click();
  assert.equal(TF.settings.homeRedirect, 'subscriptions');
});

test('All settings shows categories; a category opens its options; back returns', () => {
  const { TF, $, $$ } = openPanel();
  $('[data-action="all-settings"]').click();
  assert.equal(TF.panel.view, 'all');
  assert.equal($('#unyt-title').textContent, 'All settings');
  assert.equal($('header').textContent, 'All settings', 'no stray text in the header');
  assert.deepEqual($$('[data-cat]').map((b) => b.dataset.cat), ['Presets', ...TF.schemaSections().map((s) => s.section)]);
  for (const b of $$('[data-cat]')) assert.ok(b.querySelector('.ico svg').children.length > 0, `${b.dataset.cat} icon`);
  $('[data-cat="Look"]').click();
  assert.equal($('#unyt-title').textContent, 'Look');
  assert.ok($('[data-key="siteFont"]'));
  $('[data-action="back"]').click();
  assert.equal(TF.panel.view, 'all');
  $('[data-action="back"]').click();
  assert.equal(TF.panel.view, 'quick');
});

test('Hide category shows sub-headings and descriptions', () => {
  const { TF, $$, go } = openPanel();
  go('Hide');
  assert.deepEqual($$('main h2').map((h) => h.textContent), ['Feeds and search', 'Watch page', 'Top bar and sidebar']);
  assert.equal($$('main .row').length, TF.schemaSections().find((s) => s.section === 'Hide').fields.length);
  assert.ok($$('main .row .desc').length > 0);
});

test('segmented selects and ranges save values', () => {
  const { TF, $, go } = openPanel();
  go('Look');
  $('[data-key="siteFont"] [data-value="arial"]').click();
  assert.equal(TF.settings.siteFont, 'arial');
  assert.equal($('[data-key="siteFont"] [data-value="arial"]').getAttribute('aria-checked'), 'true');
  const range = $('[data-key="uiScale"] input');
  range.value = '110';
  range.dispatchEvent(new range.ownerDocument.defaultView.Event('change'));
  assert.equal(TF.settings.uiScale, 110);
});

test('search finds settings from any level; Escape clears, then goes back, then closes', () => {
  const { TF, $, $$, key, search, go } = openPanel();
  go('Menu');
  search('arial');
  assert.deepEqual($$('main [data-key]').map((r) => r.dataset.key), ['siteFont']);
  search('live chat');
  assert.deepEqual($$('main [data-key]').map((r) => r.dataset.key), ['hideLiveChat']);
  search('zzz');
  assert.match($('.empty').textContent, /No settings match/);
  key($('.search'), 'Escape');
  assert.equal($('.search').value, '', 'first Escape clears search');
  assert.ok($('[data-key="panelTheme"]'), 'back on the category it was on');
  key($('.search'), 'Escape');
  assert.equal(TF.panel.view, 'all');
  key($('.search'), 'Escape');
  assert.equal(TF.panel.view, 'quick');
  key($('.search'), 'Escape');
  assert.ok(!TF.panel.isOpen());
});

test('keys inside the panel do not reach YouTube hotkeys', () => {
  const { $, key, window } = openPanel();
  let leaked = 0;
  window.document.addEventListener('keydown', () => { leaked++; });
  key($('.search'), 'k');
  assert.equal(leaked, 0);
});

test('outside clicks close; clicks inside do not', () => {
  const { TF, $, window } = openPanel();
  $('main input').dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true, composed: true }));
  assert.ok(TF.panel.isOpen());
  window.document.getElementById('page').dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true }));
  assert.ok(!TF.panel.isOpen());
});

test('presets mark the active one; reset everything restores defaults', () => {
  const { TF, $, $$, go } = openPanel();
  go('Presets');
  $('[data-preset="classic2013"]').click();
  assert.equal(TF.settings.siteFont, 'arial');
  assert.deepEqual($$('.preset[aria-pressed="true"]').map((b) => b.dataset.preset), ['classic2013']);
  $('[data-action="reset-all"]').click();
  assert.equal(TF.settings.siteFont, 'default');
});

test('reset section only touches that section', () => {
  const { TF, $, go } = openPanel({ stored: { hideShorts: true, squareAvatars: true } });
  go('Look');
  $('[data-action="reset-section"]').click();
  assert.equal(TF.settings.squareAvatars, false);
  assert.equal(TF.settings.hideShorts, true);
});

test('theme: auto follows YouTube dark mode, explicit choice wins; changes elsewhere refresh', () => {
  const { TF, $, window, go } = openPanel();
  assert.equal($('.panel').dataset.theme, 'light');
  TF.panel.close();
  window.document.documentElement.setAttribute('dark', '');
  TF.panel.open();
  assert.equal($('.panel').dataset.theme, 'dark');
  go('Menu');
  $('[data-key="panelTheme"] [data-value="light"]').click();
  assert.equal($('.panel').dataset.theme, 'light');
  TF.saveSettings({ panelTheme: 'dark' }); // e.g. another tab
  assert.equal($('.panel').dataset.theme, 'dark');
  assert.equal($('[data-key="panelTheme"] [data-value="dark"]').getAttribute('aria-checked'), 'true');
});

test('gear and Alt+U toggle the panel; gear follows its setting', () => {
  const { TF, window } = loadTF({ html: MASTHEAD });
  TF.panel.init();
  TF.panel.syncMastheadButton();
  const gear = window.document.getElementById('unyt-gear');
  gear.click();
  assert.ok(TF.panel.isOpen());
  gear.dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true }));
  gear.click();
  assert.ok(!TF.panel.isOpen(), 'gear click closes instead of close-then-reopen');
  const altU = () => window.document.body.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'u', altKey: true, bubbles: true }));
  altU();
  assert.ok(TF.panel.isOpen());
  altU();
  assert.ok(!TF.panel.isOpen());
  TF.saveSettings({ mastheadButton: false });
  assert.equal(window.document.getElementById('unyt-gear'), null);
});

test('header shows the extension icon when the build embeds one', () => {
  const ctx = loadTF();
  ctx.TF.panel.open();
  assert.equal(ctx.TF.panel.root.querySelector('header img.logo'), null, 'no icon in unbuilt sources');
  ctx.TF.panel.close();
  ctx.TF.ICON_URL = 'data:image/png;base64,AAAA';
  ctx.TF.panel.open();
  const img = ctx.TF.panel.root.querySelector('header img.logo');
  assert.equal(img.getAttribute('src'), 'data:image/png;base64,AAAA');
  assert.equal(img.getAttribute('alt'), '');
});
