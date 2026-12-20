// ==UserScript==
// @name         UnYouTube Experience
// @namespace    https://github.com/lucasvhol/unyoutube-experience
// @version      0.2.0
// @description  Customizable YouTube layout on top of the native player, with full livestream rewind (DVR) controls.
// @author       lucasvhol
// @license      MIT
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        unsafeWindow
// @noframes
// ==/UserScript==

(function () {
'use strict';
const TF = {};

/* core.js: settings store, DOM helpers, navigation hooks. */

TF.DEFAULTS = Object.freeze({
  // Look
  hideShorts: false,
  hideComments: false,
  hideRelated: false,
  hideEndCards: true,
  disableAmbientMode: true,
  squareCorners: false, // thumbnails, buttons, chips
  squarePlayer: false,
  squareAvatars: false,
  siteFont: 'default', // TF.ENUMS.siteFont
  uiScale: 100, // percent, 80-130
  hideDoodles: false,
  topbarShadow: false,
  wideSearch: false,
  accentColor: '', // '' = YouTube red
  classicSpinner: false,
  // Top bar
  compactMasthead: false,
  logoTarget: 'home', // TF.ENUMS.logoTarget
  homeRedirect: 'off', // TF.ENUMS.homeRedirect
  createButton: 'default', // TF.ENUMS.createButton
  hideCastButton: false,
  hideVoiceSearch: false,
  // Sidebar
  hideMiniGuide: false,
  expandSubscriptions: false,
  // Feeds
  videosPerRow: 0, // 0 = YouTube default
  // Watch page
  loopByDefault: false,
  theaterByDefault: false,
  relatedSize: 'default', // TF.ENUMS.relatedSize
  classicSubscribe: false,
  // Live DVR
  liveDvr: true,
  liveSkipSeconds: 10,
  liveLongSkipSeconds: 60,
  liveEdgeMarginSeconds: 3,
});

/** Allowed values for string settings (first entry is not necessarily the default). */
TF.ENUMS = Object.freeze({
  siteFont: ['default', 'roboto', 'arial'],
  logoTarget: ['home', 'subscriptions', 'history', 'watchLater'],
  homeRedirect: ['off', 'subscriptions'],
  createButton: ['default', 'icon', 'hidden'],
  relatedSize: ['default', 'small', 'large'],
});

/** Numeric ranges [min, max]; out-of-range values are clamped. */
TF.RANGES = Object.freeze({
  uiScale: [80, 130],
  videosPerRow: [0, 8],
  liveSkipSeconds: [1, 600],
  liveLongSkipSeconds: [1, 3600],
  liveEdgeMarginSeconds: [0, 30],
});

TF.STORAGE_KEY = 'unyoutube.settings';

/** Coerce a raw stored object into a valid settings object (unknown keys dropped, bad types reset). */
TF.normalizeSettings = function normalizeSettings(raw) {
  const out = {};
  const src = raw && typeof raw === 'object' ? raw : {};
  for (const [key, def] of Object.entries(TF.DEFAULTS)) {
    const val = src[key];
    if (typeof def === 'boolean') {
      out[key] = typeof val === 'boolean' ? val : def;
    } else if (typeof def === 'number') {
      const n = Number(val);
      const [min, max] = TF.RANGES[key] || [0, Infinity];
      out[key] = val !== null && val !== '' && Number.isFinite(n) && n >= 0 ? Math.min(max, Math.max(min, Math.round(n))) : def;
    } else if (key === 'accentColor') {
      out[key] = typeof val === 'string' && /^#[0-9a-f]{6}$/i.test(val) ? val.toLowerCase() : def;
    } else if (TF.ENUMS[key]) {
      out[key] = TF.ENUMS[key].includes(val) ? val : def;
    } else {
      out[key] = typeof val === typeof def ? val : def;
    }
  }
  return out;
};

TF.storage = {
  get() {
    try {
      if (typeof GM_getValue === 'function') return GM_getValue(TF.STORAGE_KEY, null);
    } catch (_) { /* fall through */ }
    try { return JSON.parse(localStorage.getItem(TF.STORAGE_KEY)); } catch (_) { return null; }
  },
  set(value) {
    try {
      if (typeof GM_setValue === 'function') return GM_setValue(TF.STORAGE_KEY, value);
    } catch (_) { /* fall through */ }
    try { localStorage.setItem(TF.STORAGE_KEY, JSON.stringify(value)); } catch (_) { /* quota/private mode */ }
  },
};

TF.settings = TF.normalizeSettings(TF.storage.get());
TF.listeners = new Set();

TF.saveSettings = function saveSettings(patch) {
  TF.settings = TF.normalizeSettings({ ...TF.settings, ...patch });
  TF.storage.set(TF.settings);
  for (const fn of TF.listeners) {
    try { fn(TF.settings); } catch (e) { console.error('[UnYouTube]', e); }
  }
};

TF.onSettings = (fn) => TF.listeners.add(fn);

/**
 * Element builder. YouTube enforces Trusted Types, so never assign innerHTML;
 * build nodes with createElement/textContent only.
 */
TF.el = function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'style') node.style.cssText = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else if (k in node && typeof v !== 'string') node[k] = v;
    else node.setAttribute(k, v);
  }
  for (const c of [].concat(children)) {
    if (c == null || c === false) continue;
    node.append(c instanceof Node ? c : String(c));
  }
  return node;
};

/** Run fn on every YouTube SPA navigation and once on load. */
TF.onNavigate = function onNavigate(fn) {
  const run = () => { try { fn(location); } catch (e) { console.error('[UnYouTube]', e); } };
  window.addEventListener('yt-navigate-finish', run);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
};

/** Create or update a <style id=...> element. Works before <head> exists (document-start). */
TF.injectStyle = function injectStyle(id, css) {
  let style = document.getElementById(id);
  if (!style) {
    style = TF.el('style', { id });
    (document.head || document.documentElement).append(style);
  }
  style.textContent = css;
  return style;
};

/* layout.js: builds the layout stylesheet from settings. Pure CSS, applied on top of the current YouTube UI. */

/** Boolean settings -> CSS applied when the setting is true. */
TF.LAYOUT_RULES = {
  hideShorts: `
    ytd-reel-shelf-renderer, ytd-rich-shelf-renderer[is-shorts],
    ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
    ytd-guide-entry-renderer:has(a[href="/shorts/"]), ytd-guide-entry-renderer:has(a[title="Shorts"]),
    ytd-mini-guide-entry-renderer:has(a[href="/shorts/"]), ytd-mini-guide-entry-renderer[aria-label="Shorts"],
    ytd-video-renderer:has(a[href^="/shorts/"]),
    grid-shelf-view-model:has(ytm-shorts-lockup-view-model),
    yt-tab-shape[tab-title="Shorts"] { display: none !important; }`,
  hideComments: `ytd-comments#comments { display: none !important; }`,
  hideRelated: `#secondary #related, ytd-watch-next-secondary-results-renderer { display: none !important; }`,
  hideEndCards: `.ytp-ce-element, .ytp-cards-teaser, .ytp-endscreen-content { display: none !important; }`,
  disableAmbientMode: `#cinematics, #cinematics-container { display: none !important; }`,
  squareCorners: `
    ytd-thumbnail, ytd-thumbnail #thumbnail, yt-image img, .yt-core-image, yt-thumbnail-view-model,
    .yt-spec-button-shape-next, .ytSpecButtonShapeNextHost, tp-yt-paper-dialog, ytd-searchbox #container,
    .ytSearchboxComponentInputBox, .ytSearchboxComponentSearchButton, #search-icon-legacy,
    ytd-rich-item-renderer, #chips yt-chip-cloud-chip-renderer, yt-chip-cloud-chip-renderer #chip-container { border-radius: 0 !important; }`,
  squarePlayer: `
    ytd-player, #ytd-player, ytd-player #container, .html5-video-player, #movie_player,
    #movie_player video { border-radius: 0 !important; }`,
  squareAvatars: `
    #avatar img, yt-img-shadow#avatar, #author-thumbnail img, yt-avatar-shape img,
    .yt-spec-avatar-shape__image, .yt-spec-avatar-shape, .ytSpecAvatarShapeImage { border-radius: 2px !important; }`,
  hideDoodles: `
    ytd-topbar-logo-renderer ytd-yoodle-renderer { display: none !important; }
    ytd-topbar-logo-renderer #logo-icon { display: inline-flex !important; }`,
  topbarShadow: `
    #masthead-container.ytd-app, ytd-masthead { box-shadow: 0 1px 2px rgba(0, 0, 0, .1), 0 1px 4px rgba(0, 0, 0, .08) !important; }`,
  wideSearch: `
    ytd-masthead #center, ytd-masthead yt-searchbox, ytd-masthead ytd-searchbox { flex: 1 1 900px !important; max-width: 900px !important; }`,
  classicSpinner: `
    .ytp-spinner-container, .ytp-spinner-rotator { display: none !important; }
    .ytp-spinner::after {
      content: ''; position: absolute; left: 50%; top: 50%; width: 40px; height: 40px; margin: -20px 0 0 -20px;
      border: 4px solid rgba(255, 255, 255, .25); border-top-color: #fff; border-radius: 50%;
      animation: unyt-spin .8s linear infinite;
    }
    @keyframes unyt-spin { to { transform: rotate(360deg); } }`,
  compactMasthead: `
    #masthead-container, ytd-masthead { --ytd-masthead-height: 48px; }
    ytd-masthead #container.ytd-masthead { height: 48px !important; }
    ytd-app { --ytd-toolbar-height: 48px !important; }`,
  hideCastButton: `.ytp-remote-button { display: none !important; }`,
  hideVoiceSearch: `#voice-search-button { display: none !important; }`,
  hideMiniGuide: `
    ytd-mini-guide-renderer { display: none !important; }
    ytd-app[mini-guide-visible] ytd-page-manager.ytd-app { margin-left: 0 !important; }`,
  classicSubscribe: `
    #subscribe-button .yt-spec-button-shape-next--filled, yt-subscribe-button-view-model .yt-spec-button-shape-next--filled {
      background: #cc0000 !important; color: #fff !important; border-radius: 2px !important; text-transform: none;
    }
    #subscribe-button .yt-spec-button-shape-next--tonal, yt-subscribe-button-view-model .yt-spec-button-shape-next--tonal {
      border-radius: 2px !important;
    }`,
};

/** String/number settings -> CSS. Each returns '' when the setting is at its default. */
TF.LAYOUT_VALUE_RULES = {
  siteFont: (v) => {
    if (v === 'default') return '';
    const family = v === 'arial' ? 'Arial, Helvetica, sans-serif' : 'Roboto, Arial, sans-serif';
    return `ytd-app, ytd-app *:not(#movie_player *) { font-family: ${family} !important; }`;
  },
  uiScale: (v) => (v === 100 ? '' : `ytd-app { zoom: ${v / 100}; }`),
  videosPerRow: (v) => (v > 0 ? `
    ytd-rich-grid-renderer { --ytd-rich-grid-items-per-row: ${v} !important; }
    ytd-rich-grid-row #contents.ytd-rich-grid-row { display: contents !important; }
    ytd-rich-grid-renderer #contents.ytd-rich-grid-renderer {
      display: grid !important;
      grid-template-columns: repeat(${v}, minmax(0, 1fr));
    }
    ytd-rich-item-renderer[rendered-from-rich-grid] { width: auto !important; margin-inline: 8px !important; }` : ''),
  accentColor: (v) => (v ? `
    .ytp-play-progress, .ytp-swatch-background-color, .ytp-scrubber-button,
    #progress.ytd-thumbnail-overlay-resume-playback-renderer,
    .ytThumbnailOverlayProgressBarHostWatchedProgressBarSegment { background: ${v} !important; }
    .ytp-volume-slider-handle, .ytp-volume-slider-handle::before { background: ${v} !important; }` : ''),
  createButton: (v) => {
    const sel = 'ytd-masthead #end #buttons > ytd-button-renderer';
    if (v === 'hidden') return `${sel} { display: none !important; }`;
    if (v === 'icon') {
      return `${sel} .yt-spec-button-shape-next__button-text-content { display: none !important; }
      ${sel} .yt-spec-button-shape-next { padding: 0 8px !important; }
      ${sel} .yt-spec-button-shape-next__icon { margin: 0 !important; }`;
    }
    return '';
  },
  relatedSize: (v) => {
    if (v === 'default') return '';
    const w = v === 'small' ? 120 : 220;
    return `
      #secondary ytd-compact-video-renderer ytd-thumbnail, #secondary ytd-compact-video-renderer #thumbnail { width: ${w}px !important; flex: none !important; }
      #secondary yt-lockup-view-model .yt-lockup-view-model-wiz__content-image,
      #secondary yt-lockup-view-model .yt-lockup-view-model__content-image { width: ${w}px !important; flex: none !important; }`;
  },
};

/** Build the full CSS text for a settings object. Pure function (unit-tested). */
TF.buildLayoutCss = function buildLayoutCss(s) {
  const parts = [];
  for (const [key, css] of Object.entries(TF.LAYOUT_RULES)) {
    if (s[key]) parts.push(`/* ${key} */${css}`);
  }
  for (const [key, rule] of Object.entries(TF.LAYOUT_VALUE_RULES)) {
    const css = rule(s[key]);
    if (css) parts.push(`/* ${key} */${css}`);
  }
  return parts.join('\n');
};

TF.applyLayout = () => TF.injectStyle('unyoutube-layout', TF.buildLayoutCss(TF.settings));

/* live-dvr.js: rewind / fast-forward / jump-to-live controls for livestreams on YouTube's native player. */

/** Seconds within which we treat a window as "no DVR" (streamer disabled rewind). */
TF.DVR_MIN_WINDOW = 30;

/**
 * Compute where a relative seek should land inside the seekable window.
 * Returns { target, toLive }: toLive=true means "jump to the live head" instead of a numeric seek,
 * which keeps the player in its low-latency live mode.
 * Pure function (unit-tested).
 */
TF.computeSeekTarget = function computeSeekTarget({ current, delta, start, end, edgeMargin = 3 }) {
  if (![current, delta, start, end].every(Number.isFinite) || end <= start) {
    return { target: current, toLive: false };
  }
  const raw = current + delta;
  if (raw >= end - edgeMargin) return { target: end, toLive: true };
  return { target: Math.max(start, raw), toLive: false };
};

/** "-1:02:03" style label for seconds behind live; "LIVE" at the edge. Pure function (unit-tested). */
TF.formatBehindLive = function formatBehindLive(seconds, edgeMargin = 3) {
  if (!Number.isFinite(seconds) || seconds <= edgeMargin) return 'LIVE';
  const s = Math.floor(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h > 0 ? `-${h}:${String(m).padStart(2, '0')}:${sec}` : `-${m}:${sec}`;
};

/**
 * Get #movie_player with its page-world API (getProgressState, seekTo, seekToLiveHead, ...).
 * Userscript managers run us in an isolated world where those expando methods are invisible,
 * so look through unsafeWindow (Tampermonkey/Violentmonkey) or wrappedJSObject (Firefox).
 */
TF.getPlayer = function getPlayer() {
  const docs = [];
  try { if (typeof unsafeWindow !== 'undefined') docs.push(unsafeWindow.document); } catch (_) { /* no grant */ }
  docs.push(document);
  for (const doc of docs) {
    const p = doc.getElementById('movie_player');
    if (!p) continue;
    if (typeof p.getProgressState === 'function') return p;
    if (p.wrappedJSObject && typeof p.wrappedJSObject.getProgressState === 'function') return p.wrappedJSObject;
  }
  return null;
};

TF.getVideo = () => document.querySelector('#movie_player video.html5-main-video') || document.querySelector('#movie_player video');

/** Is the current video a live broadcast (including DVR playback of an ongoing stream)? */
TF.isLiveNow = function isLiveNow() {
  const player = TF.getPlayer();
  try {
    const data = player && typeof player.getVideoData === 'function' ? player.getVideoData() : null;
    if (data && typeof data.isLive === 'boolean') return data.isLive;
  } catch (_) { /* API changed */ }
  const el = document.getElementById('movie_player');
  if (el && el.classList.contains('ytp-live')) return true;
  const v = TF.getVideo();
  return !!v && v.duration === Infinity;
};

/** Current position + seekable window, from the player API when available, else from the <video> element. */
TF.getLiveWindow = function getLiveWindow() {
  const player = TF.getPlayer();
  if (player) {
    try {
      const st = player.getProgressState();
      if (st && Number.isFinite(st.seekableStart) && Number.isFinite(st.seekableEnd)) {
        return { current: st.current, start: st.seekableStart, end: st.seekableEnd, source: 'api' };
      }
    } catch (_) { /* fall back */ }
  }
  const v = TF.getVideo();
  if (!v) return null;
  // Fallback: intersect seekable with buffered so we never seek into data the browser can't reach.
  const range = (r) => (r && r.length ? [r.start(0), r.end(r.length - 1)] : null);
  const seek = range(v.seekable);
  const buf = range(v.buffered);
  if (!seek && !buf) return null;
  const start = Math.max(seek ? seek[0] : -Infinity, buf ? buf[0] : -Infinity);
  const end = Math.min(seek && Number.isFinite(seek[1]) ? seek[1] : Infinity, buf ? buf[1] : Infinity);
  if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
  return { current: v.currentTime, start, end, source: 'video' };
};

TF.liveSeekBy = function liveSeekBy(delta) {
  const win = TF.getLiveWindow();
  if (!win) return;
  const { target, toLive } = TF.computeSeekTarget({ ...win, delta, edgeMargin: TF.settings.liveEdgeMarginSeconds });
  TF.liveSeekTo(target, toLive, win.source);
};

TF.liveSeekTo = function liveSeekTo(target, toLive, source) {
  const player = TF.getPlayer();
  if (player && source !== 'video') {
    if (toLive && typeof player.seekToLiveHead === 'function') return player.seekToLiveHead();
    if (typeof player.seekTo === 'function') return player.seekTo(target, true);
  }
  const v = TF.getVideo();
  if (v) v.currentTime = target;
};

TF.goLive = function goLive() {
  const win = TF.getLiveWindow();
  TF.liveSeekTo(win ? win.end : 0, true, win ? win.source : 'api');
};

TF.LIVE_CSS = `
  .unyt-live-controls { display: inline-flex; align-items: center; gap: 2px; height: 100%; margin-left: 4px; }
  .unyt-live-controls .unyt-btn {
    width: auto; min-width: 36px; padding: 0 6px; font: 500 12px/1 Roboto, Arial, sans-serif; color: #fff;
    opacity: .9; text-shadow: 0 0 2px rgba(0,0,0,.5);
  }
  .unyt-live-controls .unyt-btn:hover { opacity: 1; }
  .unyt-live-controls .unyt-behind { min-width: 56px; font-variant-numeric: tabular-nums; }
  .unyt-live-controls .unyt-behind.unyt-at-edge { color: #f33; }
  .unyt-live-controls[data-dvr="off"] .unyt-seek { opacity: .35; pointer-events: none; }
`;

TF.liveDvr = {
  timer: 0,
  root: null,

  build() {
    const s = TF.settings;
    const btn = (label, title, onclick, cls = 'unyt-seek') =>
      TF.el('button', { class: `ytp-button unyt-btn ${cls}`, title, 'aria-label': title, text: label, onclick });
    this.behind = btn('LIVE', 'Jump to live', () => TF.goLive(), 'unyt-behind');
    this.root = TF.el('div', { class: 'unyt-live-controls' }, [
      btn(`−${s.liveLongSkipSeconds}s`, `Rewind ${s.liveLongSkipSeconds}s (Alt+←)`, () => TF.liveSeekBy(-s.liveLongSkipSeconds)),
      btn(`−${s.liveSkipSeconds}s`, `Rewind ${s.liveSkipSeconds}s`, () => TF.liveSeekBy(-s.liveSkipSeconds)),
      btn(`+${s.liveSkipSeconds}s`, `Forward ${s.liveSkipSeconds}s`, () => TF.liveSeekBy(s.liveSkipSeconds)),
      this.behind,
    ]);
    return this.root;
  },

  mount() {
    const left = document.querySelector('#movie_player .ytp-left-controls');
    if (!left) return false;
    if (this.root && this.root.isConnected) return true;
    left.append(this.build());
    return true;
  },

  unmount() {
    clearInterval(this.timer);
    this.timer = 0;
    if (this.root) this.root.remove();
    this.root = null;
  },

  tick() {
    if (!this.root) return;
    const win = TF.getLiveWindow();
    if (!win) return;
    const dvrOn = win.end - win.start >= TF.DVR_MIN_WINDOW;
    this.root.dataset.dvr = dvrOn ? 'on' : 'off';
    const behindSec = win.end - win.current;
    const label = TF.formatBehindLive(behindSec, TF.settings.liveEdgeMarginSeconds);
    this.behind.textContent = label;
    this.behind.classList.toggle('unyt-at-edge', label === 'LIVE');
    this.behind.title = dvrOn ? 'Jump to live' : 'Rewind is disabled for this stream by the streamer';
  },

  refresh() {
    if (!TF.settings.liveDvr || !/^\/(watch|live)/.test(location.pathname) || !TF.isLiveNow()) {
      this.unmount();
      return;
    }
    if (!this.mount()) return;
    this.tick();
    if (!this.timer) this.timer = setInterval(() => this.tick(), 1000);
  },

  onKey(e) {
    if (!TF.settings.liveDvr || !e.altKey || e.ctrlKey || e.metaKey || !this.root) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    const s = TF.settings;
    const map = { ArrowLeft: -s.liveLongSkipSeconds, ArrowRight: s.liveLongSkipSeconds };
    if (e.key in map) TF.liveSeekBy(map[e.key]);
    else if (e.key === 'End') TF.goLive();
    else return;
    e.preventDefault();
    e.stopImmediatePropagation();
  },

  init() {
    TF.injectStyle('unyoutube-live', TF.LIVE_CSS);
    const refresh = () => this.refresh();
    TF.onNavigate(refresh);
    // The player is rebuilt / switches videos without a navigation event (e.g. a scheduled stream going live).
    document.addEventListener('yt-player-updated', refresh);
    document.addEventListener('loadedmetadata', refresh, true);
    document.addEventListener('keydown', (e) => this.onKey(e), true);
    TF.onSettings(() => { this.unmount(); refresh(); });
  },
};

/* features.js: small JS behaviors that CSS can't do (redirects, defaults applied once per video). */

TF.LOGO_TARGETS = Object.freeze({
  home: '/',
  subscriptions: '/feed/subscriptions',
  history: '/feed/history',
  watchLater: '/playlist?list=WL',
});

/** Where should a page load be redirected? Returns a path or null. Pure function (unit-tested). */
TF.redirectFor = function redirectFor(pathname, search, s) {
  if (s.homeRedirect === 'subscriptions' && pathname === '/' && !search) return '/feed/subscriptions';
  return null;
};

TF.features = {
  /** Video id we already applied per-video defaults (theater) to, so user changes stick within a video. */
  appliedFor: '',

  redirect() {
    const target = TF.redirectFor(location.pathname, location.search, TF.settings);
    if (target) location.replace(target);
    return !!target;
  },

  /** Capture-phase click on the masthead logo, before YouTube's SPA router sees it. */
  onClick(e) {
    const target = TF.LOGO_TARGETS[TF.settings.logoTarget];
    if (!target || TF.settings.logoTarget === 'home') return;
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const logo = e.target instanceof Element && e.target.closest('ytd-topbar-logo-renderer a, a#logo');
    if (!logo) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    location.assign(target);
  },

  /** Keep the logo's href in sync so middle-click / open-in-new-tab also go to the chosen page. */
  syncLogoHref() {
    const target = TF.LOGO_TARGETS[TF.settings.logoTarget] || '/';
    for (const a of document.querySelectorAll('ytd-topbar-logo-renderer a#logo, ytd-topbar-logo-renderer a')) {
      if (a.getAttribute('href') !== target) a.setAttribute('href', target);
    }
  },

  /** Per-video defaults: loop, theater mode. */
  onVideo() {
    if (!/^\/watch/.test(location.pathname)) return;
    const s = TF.settings;
    const video = TF.getVideo();
    if (video && s.loopByDefault && !TF.isLiveNow()) video.loop = true;

    const id = new URLSearchParams(location.search).get('v') || '';
    if (!id || id === TF.features.appliedFor) return;
    if (s.theaterByDefault) {
      const flexy = document.querySelector('ytd-watch-flexy');
      const btn = document.querySelector('#movie_player .ytp-size-button');
      if (!flexy || !btn) return; // not rendered yet; the next event retries
      if (!flexy.hasAttribute('theater')) btn.click();
    }
    TF.features.appliedFor = id;
  },

  /** Expand the Subscriptions list in the opened sidebar ("Show N more"). */
  expandSubscriptions() {
    if (!TF.settings.expandSubscriptions) return;
    for (const section of document.querySelectorAll('ytd-guide-section-renderer')) {
      if (!section.querySelector('a[href^="/@"], a[href^="/channel/"]')) continue;
      const expander = section.querySelector('ytd-guide-collapsible-entry-renderer:not([expanded]) #expander-item');
      if (expander) expander.click();
      return;
    }
  },

  init() {
    if (this.redirect()) return;
    document.addEventListener('click', (e) => this.onClick(e), true);
    TF.onNavigate(() => { if (this.redirect()) return; this.syncLogoHref(); this.onVideo(); this.expandSubscriptions(); });
    document.addEventListener('loadedmetadata', () => this.onVideo(), true);
    // The guide is rendered lazily when first opened.
    document.addEventListener('yt-guide-toggle', () => setTimeout(() => this.expandSubscriptions(), 300));
    TF.onSettings(() => { this.syncLogoHref(); this.appliedFor = ''; this.onVideo(); this.expandSubscriptions(); });
  },
};

/* presets.js: one-click bundles of layout settings. Approximations of an era's look, not recreations. */

/** Settings a preset never touches: what content you hide and how live rewind behaves are personal choices. */
TF.PRESET_KEEP = Object.freeze(['hideShorts', 'hideComments', 'hideRelated', 'liveDvr', 'liveSkipSeconds',
  'liveLongSkipSeconds', 'liveEdgeMarginSeconds', 'homeRedirect', 'logoTarget', 'loopByDefault', 'theaterByDefault']);

TF.PRESETS = Object.freeze({
  modern: {
    label: 'Modern clean',
    settings: { hideEndCards: true, disableAmbientMode: true, hideDoodles: true, createButton: 'icon', hideVoiceSearch: true },
  },
  material2017: {
    label: '2017 Material-ish',
    settings: {
      hideEndCards: true, disableAmbientMode: true, squareCorners: true, squarePlayer: true, siteFont: 'roboto',
      topbarShadow: true, hideDoodles: true, classicSubscribe: true, createButton: 'icon', relatedSize: 'small',
      accentColor: '#ff0000', videosPerRow: 4,
    },
  },
  classic2013: {
    label: '2013 Classic-ish',
    settings: {
      hideEndCards: true, disableAmbientMode: true, squareCorners: true, squarePlayer: true, squareAvatars: true,
      siteFont: 'arial', topbarShadow: true, hideDoodles: true, classicSubscribe: true, createButton: 'hidden',
      hideMiniGuide: true, compactMasthead: true, relatedSize: 'small', classicSpinner: true, hideVoiceSearch: true,
      accentColor: '#cc181e', uiScale: 90, videosPerRow: 5,
    },
  },
});

/** Settings after applying a preset: look settings reset to defaults, then the preset on top. Pure (unit-tested). */
TF.presetSettings = function presetSettings(name, current) {
  const preset = TF.PRESETS[name];
  if (!preset) return TF.normalizeSettings(current);
  const out = { ...TF.DEFAULTS };
  for (const key of TF.PRESET_KEEP) out[key] = current[key];
  return TF.normalizeSettings({ ...out, ...preset.settings });
};

/* settings-panel.js: in-page settings dialog (Alt+U, userscript menu, or the masthead gear). */

TF.SETTINGS_SCHEMA = [
  { section: 'Hide' },
  { key: 'hideShorts', label: 'Hide Shorts (shelves, sidebar entry, results)' },
  { key: 'hideComments', label: 'Hide comments' },
  { key: 'hideRelated', label: 'Hide related videos sidebar' },
  { key: 'hideEndCards', label: 'Hide end screen cards and info cards' },
  { key: 'disableAmbientMode', label: 'Disable ambient mode glow' },
  { key: 'hideDoodles', label: 'Hide logo Doodles (always show the normal logo)' },
  { section: 'Look' },
  { key: 'squareCorners', label: 'Square thumbnails, buttons and chips' },
  { key: 'squarePlayer', label: 'Square player corners' },
  { key: 'squareAvatars', label: 'Square avatars' },
  { key: 'siteFont', label: 'Site font', type: 'select', options: [['default', 'YouTube default'], ['roboto', 'Roboto (2015 on)'], ['arial', 'Arial (before 2015)']] },
  { key: 'uiScale', label: 'UI scale (%)', type: 'number', step: 5 },
  { key: 'videosPerRow', label: 'Videos per row on home (0 = default)', type: 'number' },
  { key: 'accentColor', label: 'Progress bar color (unchecked = default)', type: 'color' },
  { key: 'classicSpinner', label: 'Classic player loading spinner' },
  { section: 'Top bar' },
  { key: 'compactMasthead', label: 'Compact top bar' },
  { key: 'topbarShadow', label: 'Shadow under the top bar' },
  { key: 'wideSearch', label: 'Wider search box' },
  { key: 'logoTarget', label: 'YouTube logo opens', type: 'select', options: [['home', 'Home'], ['subscriptions', 'Subscriptions'], ['history', 'History'], ['watchLater', 'Watch later']] },
  { key: 'homeRedirect', label: 'Opening Home redirects to', type: 'select', options: [['off', 'Nothing (stay on Home)'], ['subscriptions', 'Subscriptions']] },
  { key: 'createButton', label: 'Create button', type: 'select', options: [['default', 'Default'], ['icon', 'Icon only'], ['hidden', 'Hidden']] },
  { key: 'hideVoiceSearch', label: 'Hide voice search button' },
  { section: 'Sidebar' },
  { key: 'hideMiniGuide', label: 'Hide the collapsed icon sidebar' },
  { key: 'expandSubscriptions', label: 'Auto-expand subscriptions in the sidebar' },
  { section: 'Watch page' },
  { key: 'theaterByDefault', label: 'Theater mode by default' },
  { key: 'loopByDefault', label: 'Loop videos by default' },
  { key: 'relatedSize', label: 'Related video thumbnails', type: 'select', options: [['default', 'Default'], ['small', 'Small (classic)'], ['large', 'Large']] },
  { key: 'classicSubscribe', label: 'Classic red, square Subscribe button' },
  { key: 'hideCastButton', label: 'Hide Cast button in the player' },
  { section: 'Livestreams' },
  { key: 'liveDvr', label: 'Rewind controls on live streams' },
  { key: 'liveSkipSeconds', label: 'Short skip (seconds)', type: 'number' },
  { key: 'liveLongSkipSeconds', label: 'Long skip, Alt+\u2190/\u2192 (seconds)', type: 'number' },
  { key: 'liveEdgeMarginSeconds', label: 'Snap to live within (seconds)', type: 'number' },
];

TF.PANEL_CSS = `
  #unyt-panel-backdrop { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,.5);
    display: flex; align-items: center; justify-content: center; }
  #unyt-panel { background: var(--yt-spec-base-background, #fff); color: var(--yt-spec-text-primary, #0f0f0f);
    font: 14px/1.4 Roboto, Arial, sans-serif; width: min(440px, 92vw); max-height: 86vh; overflow: auto;
    border-radius: 12px; padding: 16px 20px; box-shadow: 0 8px 32px rgba(0,0,0,.4); }
  #unyt-panel h2 { font-size: 18px; margin: 0 0 8px; }
  #unyt-panel h3 { font-size: 13px; text-transform: uppercase; letter-spacing: .05em; opacity: .7; margin: 14px 0 6px; }
  #unyt-panel label { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 4px 0; }
  #unyt-panel input[type=number] { width: 64px; }
  #unyt-panel .unyt-presets { display: flex; flex-wrap: wrap; gap: 6px; }
  #unyt-panel select { max-width: 180px; }
  #unyt-panel .unyt-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }
  #unyt-panel button { font: inherit; padding: 6px 14px; border-radius: 18px; border: 0; cursor: pointer;
    background: var(--yt-spec-badge-chip-background, #eee); color: inherit; }
`;

TF.panel = {
  open() {
    if (document.getElementById('unyt-panel-backdrop')) return;
    TF.injectStyle('unyoutube-panel', TF.PANEL_CSS);
    const s = TF.settings;
    const inputs = {};
    const rows = TF.SETTINGS_SCHEMA.map((f) => {
      if (f.section) return TF.el('h3', { text: f.section });
      let input;
      if (f.type === 'number') {
        const [min, max] = TF.RANGES[f.key] || [0, 9999];
        input = TF.el('input', { type: 'number', min: String(min), max: String(max), step: String(f.step || 1), value: String(s[f.key]) });
      } else if (f.type === 'select') {
        input = TF.el('select', {}, f.options.map(([value, text]) => TF.el('option', { value, text, selected: s[f.key] === value })));
      } else if (f.type === 'color') {
        const color = TF.el('input', { type: 'color', value: s[f.key] || '#ff0000' });
        const enabled = TF.el('input', { type: 'checkbox', checked: !!s[f.key], title: 'Use custom color' });
        input = { color, enabled };
        inputs[f.key] = input;
        return TF.el('label', {}, [f.label, TF.el('span', {}, [enabled, ' ', color])]);
      } else {
        input = TF.el('input', { type: 'checkbox', checked: !!s[f.key] });
      }
      inputs[f.key] = input;
      return TF.el('label', {}, [f.label, input]);
    });

    const close = () => backdrop.remove();
    const save = () => {
      const patch = {};
      for (const f of TF.SETTINGS_SCHEMA) {
        if (f.section) continue;
        const i = inputs[f.key];
        if (f.type === 'number') patch[f.key] = Number(i.value);
        else if (f.type === 'select') patch[f.key] = i.value;
        else if (f.type === 'color') patch[f.key] = i.enabled.checked ? i.color.value : '';
        else patch[f.key] = i.checked;
      }
      TF.saveSettings(patch);
      close();
    };
    const reset = () => { TF.saveSettings({ ...TF.DEFAULTS }); close(); TF.panel.open(); };

    const panel = TF.el('div', { id: 'unyt-panel', role: 'dialog', 'aria-label': 'UnYouTube settings' }, [
      TF.el('h2', { text: 'UnYouTube Experience' }),
      TF.el('h3', { text: 'Presets' }),
      TF.el('div', { class: 'unyt-presets' }, Object.entries(TF.PRESETS).map(([name, p]) => TF.el('button', {
        text: p.label,
        title: 'Replaces your look settings; keeps what you hide, redirects and live settings',
        onclick: () => { TF.saveSettings(TF.presetSettings(name, TF.settings)); close(); TF.panel.open(); },
      }))),
      ...rows,
      TF.el('div', { class: 'unyt-actions' }, [
        TF.el('button', { text: 'Reset', onclick: reset }),
        TF.el('button', { text: 'Cancel', onclick: close }),
        TF.el('button', { text: 'Save', onclick: save }),
      ]),
    ]);
    const backdrop = TF.el('div', {
      id: 'unyt-panel-backdrop',
      onclick: (e) => { if (e.target === backdrop) close(); },
      onkeydown: (e) => { if (e.key === 'Escape') close(); e.stopPropagation(); },
    }, [panel]);
    document.body.append(backdrop);
  },

  init() {
    try {
      if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand('UnYouTube settings', () => TF.panel.open());
    } catch (_) { /* manager without menu support */ }
    document.addEventListener('keydown', (e) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        TF.panel.open();
      }
    }, true);
  },
};

/* main.js: entry point. */

TF.main = function main() {
  TF.applyLayout(); // document-start: apply CSS before first paint to avoid a flash of the default layout
  TF.onSettings(() => TF.applyLayout());
  TF.features.init();
  TF.liveDvr.init();
  TF.panel.init();
};

if (!TF.TEST) TF.main();

})();
