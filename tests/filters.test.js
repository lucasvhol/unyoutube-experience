'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF, plain } = require('./helpers');

/** A card the way YouTube renders it today (feeds link the channel; related videos show plain text). */
const card = (id, { title = 'A video', channel = 'Chan', handle = '', watched = 0, badge = '10:00', live = false, when = '2 days ago' } = {}) => `
  <ytd-rich-item-renderer id="${id}"><yt-lockup-view-model><a href="/watch?v=${id}">
    ${watched ? `<div class="ytThumbnailOverlayProgressBarHostWatchedProgressBarSegment" style="width: ${watched}%"></div>` : ''}
    <badge-shape class="${live ? 'ytBadgeShapeThumbnailLive' : 'ytBadgeShapeThumbnailDefault'}">${badge}</badge-shape></a>
    <h3><a class="ytLockupMetadataViewModelTitle">${title}</a></h3>
    <span class="ytContentMetadataViewModelMetadataText">${handle ? `<a href="/${handle}">${channel}</a>` : channel}</span>
    <span class="ytContentMetadataViewModelMetadataText">${when}</span></yt-lockup-view-model></ytd-rich-item-renderer>`;

function feed(cards, stored, path = '/') {
  const ctx = loadTF({ url: `https://www.youtube.com${path}`, html: `<!doctype html><html><head></head><body>${cards.join('')}</body></html>`, stored });
  ctx.TF.filters.sync();
  ctx.TF.filters.run();
  const marks = () => Object.fromEntries([...ctx.window.document.querySelectorAll('[data-unyt-filter]')].map((c) => [c.id, c.dataset.unytFilter]));
  return { ...ctx, marks };
}

test('watched videos are dimmed or hidden from the threshold up, not in search or history', () => {
  const cards = [card('a', { watched: 95 }), card('b', { watched: 40 }), card('c')];
  assert.deepEqual(feed(cards, { watchedVideos: 'dim' }).marks(), { a: 'dim' });
  assert.deepEqual(feed(cards, { watchedVideos: 'hide', watchedThreshold: 30 }).marks(), { a: 'hide', b: 'hide' });
  for (const path of ['/results?search_query=x', '/feed/history', '/playlist?list=WL']) {
    assert.deepEqual(feed(cards, { watchedVideos: 'hide' }, path).marks(), {}, path);
  }
});

test('blocked channels match by handle, link or name', () => {
  const cards = [card('a', { channel: 'Spam TV', handle: '@SpamTV' }), card('b', { channel: 'Other', handle: '@other' }), card('c', { channel: 'Plain Name' })];
  assert.deepEqual(feed(cards, { blockedChannels: '@spamtv\n' }).marks(), { a: 'hide' });
  assert.deepEqual(feed(cards, { blockedChannels: 'https://www.youtube.com/@Other/videos' }).marks(), { b: 'hide' });
  assert.deepEqual(feed(cards, { blockedChannels: 'plain name' }).marks(), { c: 'hide' });
  assert.deepEqual(feed(cards, { blockedChannels: 'Spam' }).marks(), {}, 'names match whole, not in part');
  assert.deepEqual(feed(cards, { blockedChannels: '@spamtv' }, '/@SpamTV/videos').marks(), {}, 'its own page still works');
});

test('blocked words: plain text, regex, and broken regex lines', () => {
  const cards = [card('a', { title: 'Huge SPOILER inside' }), card('b', { title: 'Episode 12 reaction' }), card('c', { title: 'Calm' })];
  assert.deepEqual(feed(cards, { blockedKeywords: 'spoiler\n/episode \\d+/\n/(/' }).marks(), { a: 'hide', b: 'hide' });
});

test('Subscriptions filters recognise live, upcoming and past streams, only on that feed', () => {
  const cards = [card('live', { live: true, badge: 'AO VIVO' }), card('soon', { badge: 'Em breve' }),
    card('past', { when: 'Transmitido há 2 horas' }), card('pastEn', { when: 'Streamed 7d ago' }), card('video')];
  const all = { hideSubsLive: true, hideSubsUpcoming: true, hideSubsPast: true };
  assert.deepEqual(feed(cards, all, '/feed/subscriptions').marks(), { live: 'hide', soon: 'hide', past: 'hide', pastEn: 'hide' });
  assert.deepEqual(feed(cards, { hideSubsLive: true }, '/feed/subscriptions').marks(), { live: 'hide' });
  assert.deepEqual(feed(cards, all, '/').marks(), {});
});

test('turning filters off clears every mark and stops watching the page', () => {
  const { TF, marks } = feed([card('a', { watched: 100 })], { watchedVideos: 'hide' });
  assert.deepEqual(marks(), { a: 'hide' });
  TF.settings = TF.normalizeSettings({});
  TF.filters.sync();
  assert.deepEqual(marks(), {});
  assert.equal(TF.filters.observer, null);
});

test('a card reused for another video is judged again', async () => {
  const { TF, window, marks } = feed([card('a', { title: 'spoiler' })], { blockedKeywords: 'spoiler' });
  assert.deepEqual(marks(), { a: 'hide' });
  window.document.querySelector('.ytLockupMetadataViewModelTitle').textContent = 'fine';
  window.document.querySelector('#a a').setAttribute('href', '/watch?v=z');
  await new Promise((r) => setTimeout(r, 300));
  assert.deepEqual(marks(), {});
  TF.filters.observer.disconnect();
});

test('export and import restore settings and presets; other files are refused', () => {
  const a = loadTF({ stored: { hideShorts: true, blockedChannels: '@x' } });
  a.TF.userPresets.save('Mine');
  const file = a.TF.exportData();
  const b = loadTF({ stored: { hideComments: true } });
  for (const bad of ['', '[]', '{"app":"other","settings":{}}', '{"app":"unyoutube"}']) assert.equal(b.TF.importData(bad), false, bad);
  assert.equal(b.TF.settings.hideComments, true, 'unchanged after a bad file');
  assert.equal(b.TF.importData(file), true);
  assert.deepEqual(plain(b.TF.settings), plain(a.TF.settings));
  assert.deepEqual(plain(b.TF.userPresets.list().map((p) => p.name)), ['Mine']);
});

test('changing an unrelated option leaves theater mode alone', () => {
  const html = `<!doctype html><html><body><ytd-watch-flexy></ytd-watch-flexy>
    <div id="movie_player"><video class="html5-main-video"></video><button class="ytp-size-button"></button></div></body></html>`;
  const { TF, window } = loadTF({ url: 'https://www.youtube.com/watch?v=abc', html, stored: { theaterByDefault: true } });
  let clicks = 0;
  window.document.querySelector('.ytp-size-button').addEventListener('click', () => { clicks++; });
  TF.features.init();
  TF.features.onVideo();
  const before = clicks;
  TF.saveSettings({ hideComments: true });
  assert.equal(clicks, before);
});

test('identical CSS is not written again', () => {
  const { TF } = loadTF();
  const node = TF.injectStyle('x', 'a{}').firstChild;
  assert.equal(TF.injectStyle('x', 'a{}').firstChild, node);
});
