'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF } = require('./helpers');

test('no options enabled yields empty CSS', () => {
  const { TF } = loadTF();
  const off = Object.fromEntries(Object.keys(TF.DEFAULTS).map((k) => [k, typeof TF.DEFAULTS[k] === 'boolean' ? false : TF.DEFAULTS[k]]));
  assert.equal(TF.buildLayoutCss(off), '');
});

test('each toggle adds only its own rule, plus those of the options it covers', () => {
  const { TF } = loadTF();
  const base = TF.normalizeSettings({ hideEndCards: false, disableAmbientMode: false });
  for (const key of Object.keys(TF.LAYOUT_RULES)) {
    const css = TF.buildLayoutCss({ ...base, [key]: true });
    assert.match(css, new RegExp(`/\\* ${key} \\*/`));
    const covered = Object.keys(TF.COVERED_BY).filter((k) => TF.COVERED_BY[k] === key);
    assert.deepEqual((css.match(/(?<=\/\* )\w+(?= \*\/)/g) || []).sort(), [key, ...covered].sort(), key);
  }
});

test('videosPerRow and accentColor generate parameterized CSS', () => {
  const { TF } = loadTF();
  const css = TF.buildLayoutCss(TF.normalizeSettings({ videosPerRow: 6, accentColor: '#00ff88' }));
  assert.match(css, /--ytd-rich-grid-items-per-row: 6/);
  assert.doesNotMatch(css, /display: grid/, 'YouTube lays out its own grid');
  assert.match(css, /background: #00ff88 !important/);
});

test('generated CSS parses in a real stylesheet', () => {
  const { TF, window } = loadTF();
  const all = Object.fromEntries(Object.keys(TF.LAYOUT_RULES).map((k) => [k, true]));
  const style = TF.injectStyle('t', TF.buildLayoutCss(TF.normalizeSettings({ ...all, videosPerRow: 4, accentColor: '#123456' })));
  assert.ok(style.sheet.cssRules.length > 10);
  assert.equal(window.document.querySelectorAll('#t').length, 1);
  TF.injectStyle('t', 'a{}');
  assert.equal(window.document.querySelectorAll('#t').length, 1);
});

test('value rules are empty at defaults and emit CSS otherwise', () => {
  const { TF } = loadTF();
  for (const [key, rule] of Object.entries(TF.LAYOUT_VALUE_RULES)) {
    assert.equal(rule(TF.DEFAULTS[key]), '', `${key} default`);
  }
  const css = TF.buildLayoutCss(TF.normalizeSettings({ siteFont: 'arial', uiScale: 90, createButton: 'hidden', relatedSize: 'small' }));
  assert.match(css, /font-family: Arial/);
  assert.match(css, /zoom: 0\.9/);
  assert.match(css, /#buttons > ytd-button-renderer \{ display: none/);
  assert.match(css, /width: 120px/);
  assert.match(TF.buildLayoutCss(TF.normalizeSettings({ createButton: 'icon' })), /ytSpecButtonShapeNextButtonTextContent[^{]*\{ display: none/);
});

test('enum and range settings are validated', () => {
  const { TF } = loadTF();
  const s = TF.normalizeSettings({ siteFont: 'comic-sans', uiScale: 500, relatedSize: 'large', logoTarget: 'nope' });
  assert.equal(s.siteFont, 'default');
  assert.equal(s.uiScale, 130);
  assert.equal(s.relatedSize, 'large');
  assert.equal(s.logoTarget, 'home');
  for (const [key, values] of Object.entries(TF.ENUMS)) assert.ok(values.includes(TF.DEFAULTS[key]), key);
});

test('reduceAnimations never touches the player', () => {
  const { TF } = loadTF();
  const css = TF.buildLayoutCss(TF.normalizeSettings({ reduceAnimations: true, hideEndCards: false, disableAmbientMode: false }));
  assert.match(css, /animation-duration: 0s/);
  assert.match(css, /transition-duration: 0s/, 'tiny non-zero values freeze YouTube');
  assert.match(css, /:not\(#movie_player \*\)/);
});

test('every Hide option is backed by its own layout rule', () => {
  const { TF } = loadTF();
  const hide = TF.schemaSections().find((s) => s.section === 'Hide');
  for (const f of hide.fields) assert.ok(TF.LAYOUT_RULES[f.key], f.key);
});

test('hide rules match the elements they target and leave neighbors alone', () => {
  const html = `<!doctype html><html><head></head><body>
    <ytd-browse page-subtype="home"><ytd-rich-grid-renderer><div id="header" class="ytd-rich-grid-renderer"></div>
      <div id="contents" class="ytd-rich-grid-renderer"></div></ytd-rich-grid-renderer></ytd-browse>
    <ytd-browse page-subtype="channels"><ytd-rich-grid-renderer><div id="contents" class="ytd-rich-grid-renderer" data-t="other-grid"></div></ytd-rich-grid-renderer></ytd-browse>
    <ytd-guide-section-renderer data-t="subs"><h3 id="guide-section-title"><a href="/feed/channels">Subscriptions</a></h3>
      <ytd-guide-entry-renderer><a href="/@someone">x</a></ytd-guide-entry-renderer></ytd-guide-section-renderer>
    <ytd-guide-section-renderer data-t="you"><ytd-guide-entry-renderer><a href="/feed/you">You</a></ytd-guide-entry-renderer>
      <ytd-guide-entry-renderer><a href="/@me">Your channel</a></ytd-guide-entry-renderer></ytd-guide-section-renderer>
    <ytd-guide-section-renderer data-t="more"><ytd-guide-entry-renderer><a href="https://music.youtube.com/">Music</a></ytd-guide-entry-renderer></ytd-guide-section-renderer>
    <ytd-watch-flexy><div id="below"><ytd-watch-metadata><div id="owner" data-t="owner"></div><div id="actions" data-t="actions"></div>
      <div id="description" data-t="desc"></div></ytd-watch-metadata></div></ytd-watch-flexy>
    <ytd-rich-item-renderer data-t="mix"><a href="/watch?v=abc&list=RDabc&start_radio=1">Mix</a></ytd-rich-item-renderer>
    <ytd-rich-item-renderer data-t="video"><a href="/watch?v=abc">Video</a></ytd-rich-item-renderer>
  </body></html>`;
  const { TF, window } = loadTF({ html });
  const doc = window.document;
  const shown = (sel) => window.getComputedStyle(doc.querySelector(sel)).display !== 'none';
  const keys = ['hideHomeFeed', 'hideSubscriptions', 'hideMoreFromYouTube', 'hideChannelRow', 'hideActions', 'hideDescription', 'hideMixes'];
  TF.injectStyle('t', TF.buildLayoutCss(TF.normalizeSettings(Object.fromEntries(keys.map((k) => [k, true])))));
  assert.ok(!shown('ytd-browse[page-subtype="home"] #contents'), 'home feed');
  assert.ok(shown('[data-t="other-grid"]'), 'other grids stay');
  assert.ok(!shown('[data-t="subs"]'), 'subscriptions section');
  assert.ok(shown('[data-t="you"]'), '"You" section stays');
  assert.ok(!shown('[data-t="more"]'), 'More from YouTube');
  for (const t of ['owner', 'actions', 'desc', 'mix']) assert.ok(!shown(`[data-t="${t}"]`), t);
  assert.ok(shown('[data-t="video"]'), 'normal videos stay');
});

test('sidebar hides work when everything sits in one section', () => {
  const entry = (href, id) => `<ytd-guide-entry-renderer data-t="${id}"><a href="${href}">x</a></ytd-guide-entry-renderer>`;
  const html = `<!doctype html><html><head></head><body><ytd-guide-section-renderer data-t="all">${entry('/', 'home')}
    <ytd-guide-collapsible-section-entry-renderer data-t="subs"><ytd-guide-entry-renderer id="header-entry"><a href="/feed/subscriptions">S</a></ytd-guide-entry-renderer>
      ${entry('/@friend', 'friend')}</ytd-guide-collapsible-section-entry-renderer>
    <ytd-guide-collapsible-section-entry-renderer data-t="more"><ytd-guide-entry-renderer id="header-entry"><a>More</a></ytd-guide-entry-renderer>
      ${entry('https://music.youtube.com/', 'music')}${entry('/gaming', 'gaming')}${entry('/feed/storefront?bp=x', 'movies')}
    </ytd-guide-collapsible-section-entry-renderer></ytd-guide-section-renderer></body></html>`;
  const { TF, window } = loadTF({ html });
  const shown = (t) => {
    for (let n = window.document.querySelector(`[data-t="${t}"]`); n && n !== window.document; n = n.parentNode) {
      if (window.getComputedStyle(n).display === 'none') return false;
    }
    return true;
  };
  const visible = (settings) => {
    TF.injectStyle('t', TF.buildLayoutCss(TF.normalizeSettings(settings)));
    return ['home', 'friend', 'more', 'music', 'gaming', 'movies'].filter(shown).join(' ');
  };
  assert.equal(visible({}), 'home friend more music gaming movies');
  assert.equal(visible({ hideExplore: true }), 'home friend more music');
  assert.equal(visible({ hideMoreFromYouTube: true }), 'home friend more gaming movies');
  assert.equal(visible({ hideExplore: true, hideMoreFromYouTube: true }), 'home friend');
  assert.equal(visible({ hideSubscriptions: true }), 'home more music gaming movies');
});

test('Whole right sidebar also hides related, chat and playlist below the player (narrow windows)', () => {
  const { TF, window } = loadTF({ html: `<!doctype html><html><head></head><body><ytd-watch-flexy><div id="below">
    <ytd-watch-metadata></ytd-watch-metadata>
    <div id="chat-container"><ytd-live-chat-frame id="chat"></ytd-live-chat-frame></div>
    <ytd-playlist-panel-renderer id="playlist"></ytd-playlist-panel-renderer>
    <div id="related"><ytd-watch-next-secondary-results-renderer></ytd-watch-next-secondary-results-renderer></div>
  </div></ytd-watch-flexy></body></html>` });
  const display = (sel) => window.getComputedStyle(window.document.querySelector(sel)).display;
  TF.injectStyle('t', TF.buildLayoutCss(TF.normalizeSettings({ hideSidebar: true })));
  for (const sel of ['#chat-container', '#chat', '#playlist', '#related > *']) assert.equal(display(sel), 'none', sel);
  assert.notEqual(display('ytd-watch-metadata'), 'none');
});

test('search recommendations rule keeps chapter rows inside results', () => {
  const html = `<!doctype html><html><head></head><body><ytd-search>
    <ytd-video-renderer><ytd-horizontal-card-list-renderer id="chapters"></ytd-horizontal-card-list-renderer></ytd-video-renderer>
    <ytd-horizontal-card-list-renderer id="recs"></ytd-horizontal-card-list-renderer></ytd-search></body></html>`;
  const { TF, window } = loadTF({ html });
  TF.injectStyle('t', TF.buildLayoutCss(TF.normalizeSettings({ hideSearchRecs: true })));
  const display = (id) => window.getComputedStyle(window.document.getElementById(id)).display;
  assert.notEqual(display('chapters'), 'none');
  assert.equal(display('recs'), 'none');
});

test('hideMiniGuide also hides the shrunken sidebar, never the open one', () => {
  const html = '<!doctype html><html><head></head><body><ytd-app><tp-yt-app-drawer id="guide" persistent opened></tp-yt-app-drawer></ytd-app></body></html>';
  const { TF, window } = loadTF({ html });
  TF.injectStyle('t', TF.buildLayoutCss(TF.normalizeSettings({ hideMiniGuide: true })));
  const [app, drawer] = ['ytd-app', '#guide'].map((s) => window.document.querySelector(s));
  const shown = () => window.getComputedStyle(drawer).display !== 'none';
  assert.ok(shown(), 'open sidebar');
  app.setAttribute('mini-guide-visible', '');
  assert.ok(!shown(), 'shrunk to icons');
  drawer.removeAttribute('persistent');
  assert.ok(shown(), 'narrow windows: the sidebar opens over the page');
});
