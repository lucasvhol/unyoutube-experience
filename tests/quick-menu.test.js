'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF, plain } = require('./helpers');

const MASTHEAD = '<!doctype html><html><body><ytd-masthead><div id="end"><div id="buttons"></div></div></ytd-masthead><p id="page">page</p></body></html>';

function setup(opts = {}) {
  const ctx = loadTF({ html: MASTHEAD, ...opts });
  ctx.TF.panel.init();
  ctx.TF.quickMenu.init();
  const $ = (sel) => ctx.TF.quickMenu.root.querySelector(sel);
  const $$ = (sel) => [...ctx.TF.quickMenu.root.querySelectorAll(sel)];
  const altU = (shiftKey) => ctx.window.document.body.dispatchEvent(
    new ctx.window.KeyboardEvent('keydown', { key: shiftKey ? 'U' : 'u', altKey: true, shiftKey, bubbles: true }));
  return { ...ctx, $, $$, altU };
}

test('quick menu lists every Hide option plus quick fields, grouped', () => {
  const { TF } = loadTF();
  const groups = TF.quickGroups();
  assert.deepEqual(plain(groups.map((g) => g.heading)), ['Feeds and search', 'Watch page', 'Top bar and sidebar', 'Behavior']);
  const keys = groups.flatMap((g) => g.fields.map((f) => f.key));
  const hide = TF.schemaSections().find((s) => s.section === 'Hide').fields.map((f) => f.key);
  for (const k of hide) assert.ok(keys.includes(k), k);
  assert.ok(keys.includes('disableAutoplay'));
  assert.ok(keys.includes('homeRedirect'));
  assert.equal(new Set(keys).size, keys.length, 'no duplicates');
});

test('gear opens the quick menu by default; toggles apply instantly', () => {
  const { TF, $, $$, window } = setup();
  TF.panel.syncMastheadButton();
  const gear = window.document.getElementById('unyt-gear');
  gear.click();
  assert.ok(TF.quickMenu.isOpen());
  assert.ok(!TF.panel.isOpen());
  assert.equal($$('.row').length, TF.quickGroups().reduce((n, g) => n + g.fields.length, 0));
  $('[data-key="hideLiveChat"] input').focus();
  $('[data-key="hideLiveChat"] input').click();
  assert.equal(TF.settings.hideLiveChat, true);
  assert.equal($('[data-key="hideLiveChat"] input').checked, true, 're-rendered');
  assert.equal(TF.quickMenu.root.activeElement, $('[data-key="hideLiveChat"] input'), 'focus kept after re-render');
  $('[data-key="homeRedirect"] [data-value="subscriptions"]').click();
  assert.equal(TF.settings.homeRedirect, 'subscriptions');
  gear.click();
  assert.ok(!TF.quickMenu.isOpen(), 'gear toggles');
});

test('Alt+Shift+U toggles the quick menu, Alt+U swaps to the full dialog', () => {
  const { TF, altU } = setup();
  altU(true);
  assert.ok(TF.quickMenu.isOpen());
  altU(false);
  assert.ok(!TF.quickMenu.isOpen());
  assert.ok(TF.panel.isOpen());
  altU(true);
  assert.ok(TF.quickMenu.isOpen());
  assert.ok(!TF.panel.isOpen(), 'only one menu at a time');
});

test('All settings opens the dialog; Escape and outside clicks close', () => {
  const { TF, $, window } = setup();
  TF.quickMenu.open();
  $('[data-action="all-settings"]').click();
  assert.ok(!TF.quickMenu.isOpen());
  assert.ok(TF.panel.isOpen());
  TF.panel.close();

  TF.quickMenu.open();
  $('.body input').dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true, composed: true }));
  assert.ok(TF.quickMenu.isOpen(), 'clicks inside keep it open');
  window.document.getElementById('page').dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true }));
  assert.ok(!TF.quickMenu.isOpen(), 'outside click closes');

  TF.quickMenu.open();
  let leaked = 0;
  window.document.addEventListener('keydown', () => { leaked++; });
  $('.body input').dispatchEvent(new window.KeyboardEvent('keydown', { key: 'k', bubbles: true, composed: true }));
  assert.equal(leaked, 0, 'YouTube hotkeys do not fire');
  $('.body input').dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }));
  assert.ok(!TF.quickMenu.isOpen());
});

test('quick menu follows changes made elsewhere and the menu theme', () => {
  const { TF, $ } = setup();
  TF.quickMenu.open();
  assert.equal($('.quick').dataset.theme, 'light');
  TF.saveSettings({ hideComments: true, panelTheme: 'dark' });
  assert.equal($('[data-key="hideComments"] input').checked, true);
  assert.equal($('.quick').dataset.theme, 'dark');
});
