'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF } = require('./helpers');

test('panel renders every schema field and saves changes', () => {
  const { TF, window } = loadTF();
  TF.panel.open();
  const panel = window.document.getElementById('unyt-panel');
  assert.ok(panel);
  const fields = TF.SETTINGS_SCHEMA.filter((f) => !f.section);
  assert.equal(panel.querySelectorAll('label').length, fields.length);
  for (const f of fields) assert.ok(f.key in TF.DEFAULTS, f.key);
  assert.deepEqual([...Object.keys(TF.DEFAULTS)].sort(), [...fields.map((f) => f.key)].sort());

  const labels = [...panel.querySelectorAll('label')];
  const byText = (t) => labels.find((l) => l.textContent.startsWith(t));
  byText('Hide Shorts').querySelector('input').checked = true;
  byText('Videos per row').querySelector('input').value = '5';
  [...panel.querySelectorAll('button')].find((b) => b.textContent === 'Save').click();
  assert.equal(TF.settings.hideShorts, true);
  assert.equal(TF.settings.videosPerRow, 5);
  assert.equal(window.document.getElementById('unyt-panel'), null);
});

test('Alt+U opens the panel once', () => {
  const { TF, window } = loadTF();
  TF.panel.init();
  const press = () => window.document.body.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'u', altKey: true, bubbles: true }));
  press();
  press();
  assert.equal(window.document.querySelectorAll('#unyt-panel').length, 1);
});
