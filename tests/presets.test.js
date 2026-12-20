'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF, plain } = require('./helpers');

test('every preset only uses known, valid settings', () => {
  const { TF } = loadTF();
  for (const [name, p] of Object.entries(TF.PRESETS)) {
    for (const [key, val] of Object.entries(p.settings)) {
      assert.ok(key in TF.DEFAULTS, `${name}.${key} unknown`);
      assert.ok(!TF.PRESET_KEEP.includes(key), `${name}.${key} is a kept setting`);
      assert.equal(TF.normalizeSettings({ [key]: val })[key], val, `${name}.${key} invalid`);
    }
  }
});

test('applying a preset resets look settings but keeps personal ones', () => {
  const { TF } = loadTF();
  const current = TF.normalizeSettings({ hideShorts: true, liveSkipSeconds: 20, homeRedirect: 'subscriptions', squareAvatars: true, wideSearch: true });
  const s = TF.presetSettings('material2017', current);
  assert.equal(s.hideShorts, true);
  assert.equal(s.liveSkipSeconds, 20);
  assert.equal(s.homeRedirect, 'subscriptions');
  assert.equal(s.wideSearch, false, 'look setting reset to default');
  assert.equal(s.squareAvatars, false);
  assert.equal(s.siteFont, 'roboto');
  assert.deepEqual(plain(TF.presetSettings('missing', current)), plain(current));
});

test('activePreset detects the applied preset', () => {
  const { TF } = loadTF();
  const base = TF.normalizeSettings({ hideShorts: true });
  assert.equal(TF.activePreset(base), '');
  for (const name of Object.keys(TF.PRESETS)) assert.equal(TF.activePreset(TF.presetSettings(name, base)), name);
});
