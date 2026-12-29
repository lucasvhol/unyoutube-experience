'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF, plain } = require('./helpers');

const PLAYER_HTML = `<!doctype html><html><head></head><body>
  <div id="movie_player" class="html5-video-player"><video class="html5-main-video"></video>
  <div class="ytp-chrome-bottom"><div class="ytp-left-controls"></div></div></div></body></html>`;

/** Attach a fake page-world player API to #movie_player. */
function fakePlayer(window, { isLive = true, current = 1000, start = 0, end = 1003 } = {}) {
  const p = window.document.getElementById('movie_player');
  const calls = [];
  const state = { current, seekableStart: start, seekableEnd: end };
  Object.assign(p, {
    getVideoData: () => ({ isLive }),
    getProgressState: () => ({ ...state }),
    seekTo: (t, ahead) => { calls.push(['seekTo', t, ahead]); state.current = t; },
    seekToLiveHead: () => { calls.push(['seekToLiveHead']); state.current = state.seekableEnd; },
  });
  return { calls, state };
}

test('computeSeekTarget clamps to window start', () => {
  const { TF } = loadTF();
  assert.deepEqual(plain(TF.computeSeekTarget({ current: 20, delta: -60, start: 5, end: 500 })), { target: 5, toLive: false });
  assert.deepEqual(plain(TF.computeSeekTarget({ current: 200, delta: -10, start: 5, end: 500 })), { target: 190, toLive: false });
});

test('computeSeekTarget snaps to live near the edge', () => {
  const { TF } = loadTF();
  assert.deepEqual(plain(TF.computeSeekTarget({ current: 490, delta: 9, start: 0, end: 500, edgeMargin: 3 })), { target: 500, toLive: true });
  assert.deepEqual(plain(TF.computeSeekTarget({ current: 480, delta: 10, start: 0, end: 500, edgeMargin: 3 })), { target: 490, toLive: false });
});

test('computeSeekTarget is a no-op on invalid windows', () => {
  const { TF } = loadTF();
  assert.deepEqual(plain(TF.computeSeekTarget({ current: 10, delta: -5, start: 50, end: 50 })), { target: 10, toLive: false });
  assert.deepEqual(plain(TF.computeSeekTarget({ current: 10, delta: -5, start: 0, end: Infinity })), { target: 10, toLive: false });
});

test('formatBehindLive', () => {
  const { TF } = loadTF();
  assert.equal(TF.formatBehindLive(1), 'LIVE');
  assert.equal(TF.formatBehindLive(NaN), 'LIVE');
  assert.equal(TF.formatBehindLive(65), '-1:05');
  assert.equal(TF.formatBehindLive(3725), '-1:02:05');
});

test('controls mount on a live watch page and seek through the player API', () => {
  const { TF, window } = loadTF({ url: 'https://www.youtube.com/watch?v=x', html: PLAYER_HTML });
  const { calls, state } = fakePlayer(window, { current: 1000, start: 0, end: 1003 });
  TF.liveDvr.refresh();
  const root = window.document.querySelector('.ytp-left-controls .unyt-live-controls');
  assert.ok(root, 'controls mounted');
  assert.equal(root.dataset.dvr, 'on');
  assert.equal(root.querySelector('.unyt-behind').textContent, 'LIVE');

  root.querySelectorAll('.unyt-seek')[0].click(); // -60s
  assert.deepEqual(calls.at(-1), ['seekTo', 940, true]);
  TF.liveDvr.tick();
  assert.equal(root.querySelector('.unyt-behind').textContent, '-1:03');

  root.querySelectorAll('.unyt-seek')[2].click(); // +10s, still behind
  assert.deepEqual(calls.at(-1), ['seekTo', 950, true]);
  root.querySelector('.unyt-behind').click(); // jump to live
  assert.deepEqual(calls.at(-1), ['seekToLiveHead']);
  assert.equal(state.current, 1003);
  TF.liveDvr.unmount();
});

test('keyboard Alt+Left / Alt+End', () => {
  const { TF, window } = loadTF({ url: 'https://www.youtube.com/watch?v=x', html: PLAYER_HTML });
  const { calls } = fakePlayer(window, { current: 1000, start: 0, end: 1003 });
  TF.shortcuts.init();
  TF.liveDvr.refresh();
  const press = (key) => window.document.body.dispatchEvent(new window.KeyboardEvent('keydown', { key, altKey: true, bubbles: true }));
  press('ArrowLeft');
  assert.deepEqual(calls.at(-1), ['seekTo', 940, true]);
  press('End');
  assert.deepEqual(calls.at(-1), ['seekToLiveHead']);
  TF.liveDvr.unmount();
});

test('DVR-disabled streams grey out seek buttons', () => {
  const { TF, window } = loadTF({ url: 'https://www.youtube.com/watch?v=x', html: PLAYER_HTML });
  fakePlayer(window, { current: 1000, start: 990, end: 1003 });
  TF.liveDvr.refresh();
  assert.equal(window.document.querySelector('.unyt-live-controls').dataset.dvr, 'off');
  TF.liveDvr.unmount();
});

test('no controls on non-live videos or when disabled', () => {
  const { TF, window } = loadTF({ url: 'https://www.youtube.com/watch?v=x', html: PLAYER_HTML });
  fakePlayer(window, { isLive: false });
  TF.liveDvr.refresh();
  assert.equal(window.document.querySelector('.unyt-live-controls'), null);

  const second = loadTF({ url: 'https://www.youtube.com/watch?v=x', html: PLAYER_HTML, stored: { liveDvr: false } });
  fakePlayer(second.window);
  second.TF.liveDvr.refresh();
  assert.equal(second.window.document.querySelector('.unyt-live-controls'), null);
});
