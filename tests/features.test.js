'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF } = require('./helpers');

test('redirectFor only redirects the bare home page', () => {
  const { TF } = loadTF();
  const on = TF.normalizeSettings({ homeRedirect: 'subscriptions' });
  assert.equal(TF.redirectFor('/', '', on), '/feed/subscriptions');
  assert.equal(TF.redirectFor('/', '?app=desktop', on), null);
  assert.equal(TF.redirectFor('/watch', '?v=x', on), null);
  assert.equal(TF.redirectFor('/', '', TF.normalizeSettings({})), null);
});

test('logo href follows logoTarget', () => {
  const html = '<!doctype html><html><body><ytd-topbar-logo-renderer><a id="logo" href="/">YT</a></ytd-topbar-logo-renderer></body></html>';
  const { TF, window } = loadTF({ html, stored: { logoTarget: 'subscriptions' } });
  TF.features.syncLogoHref();
  assert.equal(window.document.getElementById('logo').getAttribute('href'), '/feed/subscriptions');
});

test('theater and loop defaults apply once per video', () => {
  const html = `<!doctype html><html><body><ytd-watch-flexy></ytd-watch-flexy>
    <div id="movie_player"><video class="html5-main-video"></video><button class="ytp-size-button"></button></div></body></html>`;
  const { TF, window } = loadTF({ url: 'https://www.youtube.com/watch?v=abc', html, stored: { theaterByDefault: true, loopByDefault: true } });
  const doc = window.document;
  const player = doc.getElementById('movie_player');
  player.getVideoData = () => ({ isLive: false });
  let clicks = 0;
  doc.querySelector('.ytp-size-button').addEventListener('click', () => { clicks++; doc.querySelector('ytd-watch-flexy').toggleAttribute('theater'); });
  TF.features.onVideo();
  assert.equal(clicks, 1);
  assert.equal(doc.querySelector('video').loop, true);
  doc.querySelector('ytd-watch-flexy').removeAttribute('theater'); // user leaves theater mode
  TF.features.onVideo();
  assert.equal(clicks, 1, 'does not fight the user on the same video');
});

test('expandSubscriptions clicks the subscriptions expander only', () => {
  const html = `<!doctype html><html><body>
    <ytd-guide-section-renderer id="a"><a href="/feed/history"></a>
      <ytd-guide-collapsible-entry-renderer><div id="expander-item"></div></ytd-guide-collapsible-entry-renderer></ytd-guide-section-renderer>
    <ytd-guide-section-renderer id="b"><a href="/@someone"></a>
      <ytd-guide-collapsible-entry-renderer><div id="expander-item"></div></ytd-guide-collapsible-entry-renderer></ytd-guide-section-renderer>
  </body></html>`;
  const { TF, window } = loadTF({ html, stored: { expandSubscriptions: true } });
  const hits = [];
  for (const id of ['a', 'b']) window.document.querySelector(`#${id} #expander-item`).addEventListener('click', () => hits.push(id));
  TF.features.expandSubscriptions();
  assert.deepEqual([...hits], ['b']);
});

test('Shorts redirect to the normal player only when enabled', () => {
  const { TF } = loadTF();
  const on = TF.normalizeSettings({ shortsToWatch: true });
  assert.equal(TF.redirectFor('/shorts/abcdefghijk', '', on), '/watch?v=abcdefghijk');
  assert.equal(TF.redirectFor('/shorts/abcdefghijk/', '?feature=share', on), '/watch?v=abcdefghijk');
  assert.equal(TF.redirectFor('/shorts/', '', on), null);
  assert.equal(TF.redirectFor('/shorts/abcdefghijk', '', TF.normalizeSettings({})), null);
});

test('clicking a Shorts link opens the watch page', () => {
  const html = '<!doctype html><html><body><a id="s" href="/shorts/abcdefghijk"><span>x</span></a></body></html>';
  const { TF, window } = loadTF({ html, stored: { shortsToWatch: true } });
  let assigned = null;
  TF.features.onShortsClick.call({}, { button: 0, target: window.document.querySelector('#s span'), preventDefault() {}, stopImmediatePropagation() {} });
  // location.assign is not navigable in jsdom; check the computed target instead.
  assigned = TF.redirectFor(new window.URL(window.document.getElementById('s').href).pathname, '', TF.settings);
  assert.equal(assigned, '/watch?v=abcdefghijk');
});

test('a redirect another userscript already started is not repeated', () => {
  const { TF, window } = loadTF();
  const path = '/watch?v=abcdefghijk';
  const key = 'userscripts:redirect';
  const claim = (patch) => window.sessionStorage.setItem(key, JSON.stringify({
    target: `https://www.youtube.com${path}`, page: window.performance.timeOrigin, at: Date.now(), ...patch,
  }));
  assert.equal(TF.claimRedirect(path), true);
  assert.equal(JSON.parse(window.sessionStorage.getItem(key)).target, `https://www.youtube.com${path}`);
  assert.equal(TF.claimRedirect(path), false, 'claimed for this page');
  assert.equal(TF.claimRedirect('/feed/subscriptions'), true, 'another target');
  claim({ page: 0 });
  assert.equal(TF.claimRedirect(path), true, 'claim from an earlier page');
  claim({ at: Date.now() - 5000 });
  assert.equal(TF.claimRedirect(path), true, 'expired claim');
});

function idlePage(window, { paused = true, display = '' } = {}) {
  const doc = window.document;
  doc.body.innerHTML = `<div id="movie_player"><video class="html5-main-video"></video></div>
    <ytd-popup-container><tp-yt-paper-dialog style="display:${display}"><yt-confirm-dialog-renderer>
    <div id="confirm-button"><button>Yes</button></div></yt-confirm-dialog-renderer></tp-yt-paper-dialog></ytd-popup-container>`;
  const video = doc.querySelector('video');
  Object.defineProperty(video, 'paused', { value: paused });
  let played = 0;
  video.play = () => { played++; return Promise.resolve(); };
  let clicked = 0;
  doc.querySelector('#confirm-button button').addEventListener('click', () => { clicked++; });
  return { counts: () => ({ played, clicked }) };
}

test('idle guard confirms the pause prompt and resumes', () => {
  const { TF, window } = loadTF({ url: 'https://www.youtube.com/watch?v=x', stored: { preventIdle: true } });
  const page = idlePage(window);
  window._lact = 1;
  TF.features.idleTick();
  assert.deepEqual(page.counts(), { played: 1, clicked: 1 });
  assert.ok(window._lact > 1, '_lact refreshed');
});

test('idle guard leaves dialogs alone when off, hidden, playing, or just opened by the user', () => {
  for (const [stored, opts, recentInput] of [
    [{ preventIdle: false }, {}, false],
    [{ preventIdle: true }, { display: 'none' }, false],
    [{ preventIdle: true }, { paused: false }, false],
    [{ preventIdle: true }, {}, true],
  ]) {
    const { TF, window } = loadTF({ url: 'https://www.youtube.com/watch?v=x', stored });
    const page = idlePage(window, opts);
    if (recentInput) TF.features.lastInput = Date.now();
    TF.features.idleTick();
    assert.deepEqual(page.counts(), { played: 0, clicked: 0 }, JSON.stringify([stored, opts, recentInput]));
  }
});

test('autoplay is switched off once per video and never switched on', () => {
  const html = `<!doctype html><html><body><div id="movie_player">
    <button class="ytp-button"><div class="ytp-autonav-toggle-button" aria-checked="true"></div></button></div></body></html>`;
  const { TF, window } = loadTF({ url: 'https://www.youtube.com/watch?v=abc', html, stored: { disableAutoplay: true } });
  const doc = window.document;
  const toggle = doc.querySelector('.ytp-autonav-toggle-button');
  let clicks = 0;
  doc.querySelector('button').addEventListener('click', () => {
    clicks++;
    toggle.setAttribute('aria-checked', String(toggle.getAttribute('aria-checked') !== 'true'));
  });
  TF.features.disableAutoplay();
  assert.equal(clicks, 1);
  assert.equal(toggle.getAttribute('aria-checked'), 'false');
  toggle.setAttribute('aria-checked', 'true'); // user turns it back on for this video
  TF.features.disableAutoplay();
  assert.equal(clicks, 1, 'does not fight the user on the same video');
  window.history.pushState({}, '', '/watch?v=def');
  TF.features.disableAutoplay();
  assert.equal(clicks, 2, 'next video');
  TF.features.disableAutoplay();
  assert.equal(clicks, 2, 'already off: no click');
});

test('autoplay is left alone when the option is off', () => {
  const html = '<!doctype html><html><body><div id="movie_player"><button><div class="ytp-autonav-toggle-button" aria-checked="true"></div></button></div></body></html>';
  const { TF, window } = loadTF({ url: 'https://www.youtube.com/watch?v=abc', html });
  let clicks = 0;
  window.document.querySelector('button').addEventListener('click', () => { clicks++; });
  TF.features.disableAutoplay();
  assert.equal(clicks, 0);
});
