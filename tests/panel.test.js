'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF } = require('./helpers');

function openPanel(opts) {
  const ctx = loadTF(opts);
  ctx.TF.panel.init();
  ctx.TF.panel.open();
  const root = ctx.TF.panel.root;
  const $ = (sel) => ctx.TF.panel.root.querySelector(sel);
  const $$ = (sel) => [...ctx.TF.panel.root.querySelectorAll(sel)];
  const tab = (name) => $(`nav [data-tab="${name}"]`).click();
  const key = (target, k, extra = {}) =>
    target.dispatchEvent(new ctx.window.KeyboardEvent('keydown', { key: k, bubbles: true, composed: true, ...extra }));
  return { ...ctx, root, $, $$, tab, key };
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

test('Hide tab shows sub-headings; search still finds grouped options', () => {
  const { TF, $, $$, tab, window } = openPanel();
  tab('Hide');
  assert.deepEqual($$('main h3').map((h) => h.textContent), ['Feeds and search', 'Watch page', 'Top bar and sidebar']);
  const hide = TF.schemaSections().find((s) => s.section === 'Hide');
  assert.equal($$('main .row').length, hide.fields.length);
  const search = $('.search');
  search.value = 'live chat';
  search.dispatchEvent(new window.Event('input', { bubbles: true }));
  assert.deepEqual($$('main .row').map((r) => r.dataset.key), ['hideLiveChat']);
});

test('opens in a shadow root with tabs, presets first, search focused', () => {
  const { TF, $, $$, window } = openPanel();
  assert.ok(window.document.getElementById('unyt-settings-host').shadowRoot);
  assert.equal($('[role="dialog"]').getAttribute('aria-modal'), 'true');
  const tabs = $$('nav [role="tab"]').map((t) => t.dataset.tab);
  assert.deepEqual(tabs, ['Presets', ...TF.schemaSections().map((s) => s.section)]);
  assert.equal($('nav [aria-selected="true"]').dataset.tab, 'Presets');
  assert.equal($$('.preset').length, Object.keys(TF.PRESETS).length);
  assert.equal(TF.panel.root.activeElement, $('.search'));
});

test('switches apply instantly and persist', () => {
  const { TF, $, tab, window } = openPanel();
  tab('Hide');
  $('[data-key="hideShorts"] input').click();
  assert.equal(TF.settings.hideShorts, true);
  assert.equal(JSON.parse(window.localStorage.getItem('unyoutube.settings')).hideShorts, true);
  assert.equal($('[data-key="hideShorts"] input').checked, true, 're-rendered with new value');
});

test('segmented selects and ranges save values', () => {
  const { TF, $, tab, window } = openPanel();
  tab('Look');
  $('[data-key="siteFont"] [data-value="arial"]').click();
  assert.equal(TF.settings.siteFont, 'arial');
  assert.equal($('[data-key="siteFont"] [data-value="arial"]').getAttribute('aria-checked'), 'true');
  const range = $('[data-key="uiScale"] input');
  range.value = '90';
  range.dispatchEvent(new window.Event('input', { bubbles: true }));
  assert.equal($('[data-key="uiScale"] output').textContent, '90%');
  range.dispatchEvent(new window.Event('change', { bubbles: true }));
  assert.equal(TF.settings.uiScale, 90);
  assert.equal($('[data-key="videosPerRow"] output').textContent, 'Auto');
});

test('color switch enables the picker', () => {
  const { TF, $, tab } = openPanel();
  tab('Look');
  assert.equal($('[data-key="accentColor"] input[type="color"]').disabled, true);
  $('[data-key="accentColor"] .switch').click();
  assert.equal(TF.settings.accentColor, '#ff0000');
  assert.equal($('[data-key="accentColor"] input[type="color"]').disabled, false);
});

test('search filters across sections and Escape clears it first', () => {
  const { TF, $, $$, key, window } = openPanel();
  const search = $('.search');
  search.value = 'subscri';
  search.dispatchEvent(new window.Event('input', { bubbles: true }));
  const keys = $$('[data-key]').map((r) => r.dataset.key);
  assert.ok(keys.includes('classicSubscribe') && keys.includes('expandSubscriptions') && keys.includes('homeRedirect'));
  assert.ok(!keys.includes('hideComments'));
  search.value = 'zzz';
  search.dispatchEvent(new window.Event('input', { bubbles: true }));
  assert.match($('.empty').textContent, /No settings match/);
  key(search, 'Escape');
  assert.ok(TF.panel.isOpen(), 'first Escape clears search');
  assert.equal(search.value, '');
  key(search, 'Escape');
  assert.ok(!TF.panel.isOpen(), 'second Escape closes');
});

test('arrow keys move between tabs', () => {
  const { TF, $, key } = openPanel();
  $('nav [data-tab="Presets"]').focus();
  key($('nav [data-tab="Presets"]'), 'ArrowDown');
  assert.equal($('nav [aria-selected="true"]').dataset.tab, 'Hide');
  assert.equal(TF.panel.root.activeElement.dataset.tab, 'Hide');
  key(TF.panel.root.activeElement, 'End');
  assert.equal($('nav [aria-selected="true"]').dataset.tab, 'Menu');
});

test('keys inside the menu do not reach YouTube hotkeys', () => {
  const { $, key, window } = openPanel();
  let leaked = 0;
  window.document.addEventListener('keydown', () => { leaked++; });
  key($('.search'), 'k');
  assert.equal(leaked, 0);
});

test('presets mark the active one; reset everything restores defaults', () => {
  const { TF, $, $$ } = openPanel();
  $('[data-preset="classic2013"]').click();
  assert.equal(TF.settings.siteFont, 'arial');
  assert.deepEqual($$('.preset[aria-pressed="true"]').map((b) => b.dataset.preset), ['classic2013']);
  $('[data-action="reset-all"]').click();
  assert.equal(TF.settings.siteFont, 'default');
});

test('reset section only touches that section', () => {
  const { TF, $, tab } = openPanel({ stored: { hideShorts: true, squareAvatars: true } });
  tab('Look');
  $('[data-action="reset-section"]').click();
  assert.equal(TF.settings.squareAvatars, false);
  assert.equal(TF.settings.hideShorts, true);
});

test('theme: auto follows YouTube dark mode, explicit choice wins', () => {
  const { TF, $, window } = openPanel();
  assert.equal($('.panel').dataset.theme, 'light');
  TF.panel.close();
  window.document.documentElement.setAttribute('dark', '');
  TF.panel.tab = 'Menu';
  TF.panel.open();
  assert.equal($('.panel').dataset.theme, 'dark');
  $('[data-key="panelTheme"] [data-value="light"]').click();
  assert.equal($('.panel').dataset.theme, 'light');
});

test('Alt+U toggles; masthead gear follows its setting', () => {
  const html = '<!doctype html><html><body><ytd-masthead><div id="end"><div id="buttons"></div></div></ytd-masthead></body></html>';
  const { TF, window } = loadTF({ html });
  TF.panel.init();
  TF.panel.syncMastheadButton();
  const gear = window.document.getElementById('unyt-gear');
  assert.ok(gear);
  TF.saveSettings({ gearOpens: 'full' });
  gear.click();
  assert.ok(TF.panel.isOpen());
  window.document.body.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'u', altKey: true, bubbles: true }));
  assert.ok(!TF.panel.isOpen());
  TF.saveSettings({ mastheadButton: false });
  assert.equal(window.document.getElementById('unyt-gear'), null);
});

test('every section tab has an inline SVG icon (no emoji, no assets)', () => {
  const { TF, $$ } = openPanel();
  for (const s of TF.schemaSections()) assert.ok(TF.ICONS[s.icon], `${s.section} icon "${s.icon}" missing`);
  for (const tab of $$('nav [role="tab"]')) {
    const svg = tab.querySelector('.ico svg');
    assert.ok(svg && svg.children.length > 0, tab.dataset.tab);
    assert.equal(tab.querySelector('.ico').textContent, '');
  }
});

test('header shows the extension icon when the build embeds one', () => {
  const ctx = loadTF();
  assert.equal(openPanel().$('header img.logo'), null, 'no icon in unbuilt sources');
  ctx.TF.ICON_URL = 'data:image/png;base64,AAAA';
  ctx.TF.panel.open();
  const img = ctx.TF.panel.root.querySelector('header img.logo');
  assert.equal(img.getAttribute('src'), 'data:image/png;base64,AAAA');
  assert.equal(img.getAttribute('alt'), '');
});
