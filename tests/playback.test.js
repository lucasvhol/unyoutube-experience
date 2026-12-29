'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF } = require('./helpers');

const A = `UC${'a'.repeat(22)}`;
const B = `UC${'b'.repeat(22)}`;
const HTML = `<!doctype html><html><body><div id="movie_player"><video class="html5-main-video"></video>
  <div class="ytp-left-controls"></div></div></body></html>`;

function watch(stored, { id = 'v1', channel = A, live = false } = {}) {
  const ctx = loadTF({ url: `https://www.youtube.com/watch?v=${id}`, html: HTML, stored });
  const state = { id, channel, live, rate: 1, levels: ['hd720', 'large', 'auto'], quality: [] };
  const player = ctx.window.document.getElementById('movie_player');
  Object.assign(player, {
    getProgressState: () => ({}),
    getVideoData: () => ({ video_id: state.id, isLive: state.live, author: 'Some  Channel' }),
    getPlayerResponse: () => ({ videoDetails: { videoId: state.id, channelId: state.channel } }),
    getPlaybackRate: () => state.rate,
    setPlaybackRate: (r) => { state.rate = r; },
    getAvailablePlaybackRates: () => [0.25, 1, 2],
    getAvailableQualityLevels: () => state.levels,
    setPlaybackQualityRange: (a, b) => state.quality.push([a, b]),
  });
  const go = (next) => { Object.assign(state, next); ctx.window.history.pushState({}, '', `/watch?v=${state.id}`); ctx.TF.playback.apply(); };
  return { ...ctx, state, player, go };
}

test('pickQuality takes the best level up to the preferred one', () => {
  const { TF } = loadTF();
  assert.equal(TF.pickQuality('hd1080', ['hd2160', 'hd1080', 'hd720', 'auto']), 'hd1080');
  assert.equal(TF.pickQuality('hd1080', ['hd2160', 'hd720']), 'hd720');
  assert.equal(TF.pickQuality('tiny', ['hd720', 'large']), 'large', 'nothing that low: the lowest there is');
  assert.equal(TF.pickQuality('hd1080', []), '');
});

test('channel speeds round-trip and skip bad lines', () => {
  const { TF } = loadTF();
  const map = TF.parseChannelSpeeds(`${A} = 1.5 # Name\nnonsense\n${B}=99\n`);
  assert.equal(map.size, 1);
  assert.equal(TF.formatChannelSpeeds(map), `${A} = 1.5 # Name`);
});

test('default speed and quality apply once per video', () => {
  const { TF, state, go } = watch({ defaultSpeed: '1.5', defaultQuality: 'hd1080' });
  state.levels = [];
  TF.playback.apply();
  assert.equal(state.rate, 1.5);
  assert.deepEqual(state.quality, [], 'levels not known yet');
  state.levels = ['hd720', 'large'];
  state.rate = 2; // the user speeds up
  TF.playback.apply();
  TF.playback.apply();
  assert.equal(state.rate, 2, 'does not fight the user');
  assert.deepEqual(state.quality, [['hd720', 'hd720']]);
  go({ id: 'v2' });
  assert.equal(state.rate, 1.5, 'next video');
});

test('nothing is touched at YouTube defaults, during ads, or while the old video is still loaded', () => {
  const plain = watch({});
  plain.state.rate = 1.75;
  plain.TF.playback.apply();
  assert.equal(plain.state.rate, 1.75);
  assert.deepEqual(plain.state.quality, []);
  const s = watch({ defaultSpeed: '2' });
  s.player.classList.add('ad-showing');
  s.TF.playback.apply();
  assert.equal(s.state.rate, 1);
  s.player.classList.remove('ad-showing');
  s.state.id = 'stale';
  s.TF.playback.apply();
  assert.equal(s.state.rate, 1);
});

test('a channel speed applies to that channel only; live streams play at 1x', () => {
  const { TF, state, go } = watch({ channelSpeedMemory: true, channelSpeeds: `${A} = 2` });
  TF.playback.apply();
  assert.equal(state.rate, 2);
  go({ id: 'v2', channel: B });
  assert.equal(state.rate, 1, 'not carried over to another channel');
  go({ id: 'v3', channel: A });
  assert.equal(state.rate, 2);
  go({ id: 'v4', channel: A, live: true });
  assert.equal(state.rate, 1);
});

test('a speed the user picks is remembered; back to normal forgets it', (t) => {
  const { TF, state, window } = watch({ channelSpeedMemory: true });
  TF.playback.apply();
  const timers = [];
  window.setTimeout = (fn) => timers.push(fn);
  const pick = (rate) => {
    state.rate = rate;
    TF.playback.settledAt = 0;
    TF.features.lastInput = Date.now();
    TF.playback.onRateChange();
    timers.splice(0).forEach((fn) => fn());
  };
  pick(1.75);
  assert.equal(TF.settings.channelSpeeds, `${A} = 1.75 # Some Channel`);
  pick(1);
  assert.equal(TF.settings.channelSpeeds, '');
  state.rate = 2;
  TF.features.lastInput = 0;
  TF.playback.onRateChange();
  assert.equal(timers.length, 0, 'not a user action');
});

test('speed buttons step, reset and stay off live streams', () => {
  const { TF, state, window } = watch({ speedButtons: true });
  TF.playback.refresh();
  const [slower, label, faster] = window.document.querySelectorAll('.unyt-speed button');
  faster.click();
  faster.click();
  assert.equal(state.rate, 1.5);
  slower.click();
  assert.equal(state.rate, 1.25);
  label.click();
  assert.equal(state.rate, 1);
  state.live = true;
  TF.playback.refresh();
  assert.equal(window.document.querySelector('.unyt-speed'), null);
});

test('eventCombo and formatShortcut', () => {
  const { TF } = loadTF();
  const ev = (o) => ({ key: '', code: '', ctrlKey: false, altKey: false, shiftKey: false, metaKey: false, ...o });
  assert.equal(TF.eventCombo(ev({ key: 'u', code: 'KeyU', altKey: true })), 'Alt+KeyU');
  assert.equal(TF.eventCombo(ev({ key: '¨', code: 'KeyU', altKey: true })), 'Alt+KeyU', 'macOS Alt symbols');
  assert.equal(TF.eventCombo(ev({ key: 'u', code: 'KeyF', altKey: true })), 'Alt+KeyU', 'Dvorak');
  assert.equal(TF.eventCombo(ev({ key: 'Alt', code: 'AltLeft', altKey: true })), '');
  assert.equal(TF.formatShortcut('Ctrl+Alt+ArrowLeft'), 'Ctrl+Alt+←');
  assert.equal(TF.formatShortcut('Shift+Digit1'), 'Shift+1');
  assert.equal(TF.formatShortcut(''), '');
  assert.equal(TF.normalizeSettings({ shortcutMenu: 'rm -rf' }).shortcutMenu, 'Alt+KeyU');
  assert.equal(TF.normalizeSettings({ shortcutMenu: '' }).shortcutMenu, '');
});

test('plain-key shortcuts do not fire while typing', () => {
  const html = HTML.replace('</body>', '<input id="q"></body>');
  const { TF, window } = loadTF({ html, stored: { shortcutMenu: 'KeyG' } });
  TF.shortcuts.init();
  const press = (el) => el.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'g', code: 'KeyG', bubbles: true, composed: true }));
  press(window.document.getElementById('q'));
  assert.ok(!TF.panel.isOpen());
  press(window.document.body);
  assert.ok(TF.panel.isOpen());
});
