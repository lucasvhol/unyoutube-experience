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
  for (const f of TF.SETTINGS_SCHEMA.filter((x) => x.type === 'select' || x.type === 'dropdown')) {
    assert.deepEqual([...f.options.map(([v]) => v)].sort(), [...TF.ENUMS[f.key]].sort(), f.key);
  }
});

const HIDE_HEADINGS = ['Hide in feeds and search', 'Hide on watch page', 'Hide in top bar and sidebar'];
const ALL_SETTINGS_ONLY = ['hideChannelRow', 'hideActions', 'hideDescription', 'hideMerch', 'hideFundraiser', 'hideFullscreenGrid'];

test('quick view lists the everyday Hide options plus quick fields, grouped', () => {
  const { TF } = loadTF();
  const groups = TF.quickGroups();
  assert.deepEqual(plain(groups.map((g) => g.heading)), [...HIDE_HEADINGS, 'Behavior']);
  const keys = groups.flatMap((g) => g.fields.map((f) => f.key));
  const hide = plain(TF.schemaSections().find((s) => s.section === 'Hide').fields.map((f) => f.key));
  assert.deepEqual(hide.filter((k) => !keys.includes(k)), ALL_SETTINGS_ONLY);
  assert.ok(keys.length >= 16 && keys.length <= 20, `${keys.length} options`);
  assert.equal(groups[1].fields[0].key, 'hideSidebar', 'the broadest watch page option comes first');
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

test('options kept out of the quick view are still in search and in All settings', () => {
  const { TF, $, $$, search, go } = openPanel();
  for (const key of ALL_SETTINGS_ONLY) {
    assert.equal($(`main [data-key="${key}"]`), null, `${key} not in the quick view`);
    search(TF.SETTINGS_SCHEMA.find((f) => f.key === key).label);
    assert.ok($$('main [data-key]').some((r) => r.dataset.key === key), `${key} found by search`);
    search('');
  }
  go('Hide');
  for (const key of ALL_SETTINGS_ONLY) assert.ok($(`main [data-key="${key}"]`), `${key} in All settings`);
});

test('hiding groups show a live count of their switches that are on', () => {
  const { TF, $, $$ } = openPanel({ stored: { disableAmbientMode: false, hideMerch: true } });
  const titles = () => $$('main h2').map((h) => h.textContent);
  const [feeds, watch, bars] = HIDE_HEADINGS;
  assert.deepEqual(titles(), [feeds, `${watch} 1 hidden`, bars, 'Behavior'], 'nothing at zero; options that are not listed do not count');
  $('[data-key="hideShorts"] input').click();
  $('[data-key="hideMixes"] input').click();
  assert.equal(titles()[0], `${feeds} 2 hidden`);
  $('[data-key="hideMixes"] input').click();
  assert.equal(titles()[0], `${feeds} 1 hidden`);
  $('[data-key="disableAutoplay"] input').click();
  assert.equal(titles()[3], 'Behavior', 'behavior is not counted as hidden');
  TF.saveSettings({ menuLanguage: 'pt', hideMixes: true });
  assert.equal(titles()[0], 'Ocultar nos feeds e na busca 2 ocultos');
});

test('Whole right sidebar grays out what it covers and keeps the saved values', () => {
  const { TF, $, $$, search, window } = openPanel({ stored: { hideLiveChat: true } });
  const sidebar = () => $('[data-key="hideSidebar"] input');
  const disabled = () => $$('main input:disabled').map((i) => i.closest('[data-key]').dataset.key);
  assert.deepEqual(disabled(), []);
  sidebar().focus();
  sidebar().click();
  assert.deepEqual(disabled(), ['hideRelated', 'hideLiveChat', 'hidePlaylist']);
  assert.equal(TF.panel.root.activeElement, sidebar(), 'focus kept');
  assert.equal($('[data-key="hideRelated"]').title, 'Already hidden by "Whole right sidebar"');
  $('[data-key="hideRelated"] input').click();
  $('[data-key="hideLiveChat"] label').click();
  const saved = () => { const s = JSON.parse(window.localStorage.getItem('unyoutube.settings')); return [s.hideRelated, s.hideLiveChat, s.hidePlaylist]; };
  assert.deepEqual(saved(), [false, true, false]);
  assert.ok($('[data-key="hideLiveChat"] input').checked, 'still shows its own value');
  search('playlist panel');
  assert.deepEqual(disabled(), ['hidePlaylist'], 'same in search results');
  assert.match($('[data-key="hidePlaylist"] .desc').textContent, /Already hidden by/);
  search('');
  sidebar().click();
  assert.deepEqual(disabled(), []);
  assert.deepEqual(saved(), [false, true, false]);
});

test('focus moves to search when another tab grays out the focused option', () => {
  const { TF, $ } = openPanel();
  $('[data-key="hideRelated"] input').focus();
  TF.saveSettings({ hideSidebar: true });
  assert.equal(TF.panel.root.activeElement, $('.search'));
});

test('All settings shows categories; a category opens its options; back returns', () => {
  const { TF, $, $$ } = openPanel();
  $('[data-action="all-settings"]').click();
  assert.equal(TF.panel.view, 'all');
  assert.equal($('#unyt-title').textContent, 'All settings');
  assert.equal($('header').textContent, 'All settings', 'no stray text in the header');
  assert.deepEqual($$('[data-cat]').map((b) => b.dataset.cat), ['Presets', ...TF.schemaSections().map((s) => s.section), 'Backup']);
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
  assert.deepEqual($$('main h2').map((h) => h.textContent), HIDE_HEADINGS);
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
  TF.shortcuts.init();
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

test('gear survives YouTube redrawing its buttons, and comes back if the row is redrawn', async () => {
  const { TF, window } = loadTF({ html: MASTHEAD });
  const doc = window.document;
  TF.panel.syncMastheadButton();
  doc.getElementById('buttons').replaceChildren(doc.createElement('ytd-button-renderer'));
  assert.ok(doc.getElementById('unyt-gear'));
  doc.getElementById('unyt-gear').remove();
  await new Promise((r) => setTimeout(r, 0));
  assert.ok(doc.getElementById('unyt-gear'), 'restored');
});

test('Portuguese menu: follows YouTube, can be forced, every text is translated', () => {
  const { TF, $, window, go, search, $$ } = openPanel();
  const texts = new Set(['All settings', 'Backup', 'Presets', 'Behavior', '1 hidden', '{n} hidden', 'Already hidden by']);
  for (const f of TF.SETTINGS_SCHEMA) {
    for (const v of [f.section, f.heading, f.label, f.desc, f.zeroLabel]) if (v) texts.add(v);
    if (f.type === 'select') for (const [, v] of f.options) texts.add(v);
  }
  const same = ['Roboto', 'Arial', 'English', 'Português'];
  assert.deepEqual([...texts].filter((t) => !(t in TF.PT) && !same.includes(t)), []);
  assert.equal(TF.t('Comments'), 'Comments');
  window.document.documentElement.lang = 'pt-BR';
  assert.equal(TF.t('Comments'), 'Comentários');
  go('Menu');
  assert.ok($('main').textContent.includes('Idioma do menu'));
  search('comentários');
  assert.deepEqual($$('main [data-key]').map((r) => r.dataset.key), ['hideComments']);
  search('comments');
  assert.deepEqual($$('main [data-key]').map((r) => r.dataset.key), ['hideComments'], 'English still finds it');
  TF.saveSettings({ menuLanguage: 'en' });
  assert.equal(TF.t('Comments'), 'Comments');
});

test('shortcut fields record a combo, clear with Backspace and never keep duplicates', () => {
  const { TF, $, key, go } = openPanel();
  go('Shortcuts');
  const btn = (k) => $(`[data-key="${k}"] .key`);
  btn('shortcutFaster').click();
  assert.ok(TF.shortcuts.recording);
  key(btn('shortcutFaster'), 'Shift', { shiftKey: true, code: 'ShiftLeft' });
  assert.ok(TF.shortcuts.recording, 'waits for a real key');
  key(btn('shortcutFaster'), 'End', { altKey: true, code: 'End' });
  assert.equal(TF.settings.shortcutFaster, 'Alt+End');
  assert.equal(TF.settings.shortcutGoLive, '', 'taken from the other action');
  assert.equal(btn('shortcutFaster').textContent, 'Alt+End');
  btn('shortcutFaster').click();
  key(btn('shortcutFaster'), 'Backspace', { code: 'Backspace' });
  assert.equal(TF.settings.shortcutFaster, '');
  btn('shortcutMenu').click();
  key(btn('shortcutMenu'), 'Escape', { code: 'Escape' });
  assert.equal(TF.settings.shortcutMenu, 'Alt+KeyU', 'Escape cancels');
  assert.ok(TF.panel.isOpen());
  assert.ok(!TF.shortcuts.recording);
});

test('text lists save on blur and when the menu closes', () => {
  const { TF, $, go } = openPanel();
  go('Filters');
  const area = $('[data-key="blockedChannels"] textarea');
  area.focus();
  area.value = '@spam';
  area.dispatchEvent(new area.ownerDocument.defaultView.Event('change'));
  assert.equal(TF.settings.blockedChannels, '@spam');
  assert.equal($('[data-key="blockedChannels"] textarea'), area, 'no re-render that would swallow a click');
});

test('own presets: save, load, delete from the menu', () => {
  const { TF, $, $$, go, window } = openPanel({ stored: { hideComments: true, blockedChannels: '@a' } });
  go('Presets');
  $('.name').value = 'Focus';
  $('form').dispatchEvent(new window.Event('submit', { cancelable: true }));
  assert.equal($('[data-user-preset="Focus"] .preset').getAttribute('aria-pressed'), 'true');
  TF.saveSettings({ hideComments: false, blockedChannels: '@a\n@b' });
  $('[data-user-preset="Focus"] .preset').click();
  assert.equal(TF.settings.hideComments, true);
  assert.equal(TF.settings.blockedChannels, '@a\n@b', 'lists are not rolled back');
  $('[data-user-preset="Focus"] .icon-btn').click();
  assert.equal($$('[data-user-preset]').length, 0);
});

test('gear is readable in light and dark mode without YouTube color variables', () => {
  const { TF, window } = loadTF({ html: MASTHEAD });
  TF.panel.syncMastheadButton();
  const color = () => window.getComputedStyle(window.document.getElementById('unyt-gear')).color;
  assert.equal(color(), 'rgb(15, 15, 15)');
  window.document.documentElement.setAttribute('dark', '');
  assert.equal(color(), 'rgb(241, 241, 241)');
});
