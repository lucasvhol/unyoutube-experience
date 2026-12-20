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
