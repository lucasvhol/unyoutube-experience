// ==UserScript==
// @name         UnYouTube Experience
// @namespace    https://github.com/lucasvhol/unyoutube-experience
// @version      0.5.0
// @description  Customizable YouTube layout on top of the native player, with full livestream rewind (DVR) controls.
// @author       lucasvhol
// @license      MIT
// @icon         data:image/png;base64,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
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        unsafeWindow
// @noframes
// ==/UserScript==

(function () {
'use strict';
const TF = { ICON_URL: "data:image/png;base64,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" };

/* core.js: settings store, DOM helpers, navigation hooks. */

TF.DEFAULTS = Object.freeze({
  // Hide: feeds and search
  hideHomeFeed: false,
  hideShorts: false,
  hideMixes: false,
  hideSearchRecs: false,
  // Hide: watch page
  hideRelated: false,
  hideSidebar: false, // whole right column: related, playlist, chat
  hideComments: false,
  hideLiveChat: false,
  hidePlaylist: false,
  hideEndCards: true,
  hideVideoInfo: false, // everything below the player: title, channel, buttons, description
  hideChannelRow: false,
  hideActions: false,
  hideDescription: false,
  hideMerch: false,
  hideFundraiser: false,
  disableAmbientMode: true,
  // Hide: top bar and sidebar
  hideTopBar: false,
  hideNotifications: false,
  hideSubscriptions: false,
  hideExplore: false,
  hideMoreFromYouTube: false,
  // Look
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
  reduceAnimations: false,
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
  shortsToWatch: false,
  preventIdle: false,
  theaterByDefault: false,
  disableAutoplay: false,
  relatedSize: 'default', // TF.ENUMS.relatedSize
  classicSubscribe: false,
  // Live DVR
  liveDvr: true,
  liveSkipSeconds: 10,
  liveLongSkipSeconds: 60,
  liveEdgeMarginSeconds: 3,
  // Settings menu
  panelTheme: 'auto', // TF.ENUMS.panelTheme; auto follows YouTube's dark mode
  mastheadButton: true, // gear button in YouTube's top bar
  gearOpens: 'quick', // TF.ENUMS.gearOpens
});

/** Allowed values for string settings (first entry is not necessarily the default). */
TF.ENUMS = Object.freeze({
  siteFont: ['default', 'roboto', 'arial'],
  logoTarget: ['home', 'subscriptions', 'history', 'watchLater'],
  homeRedirect: ['off', 'subscriptions'],
  createButton: ['default', 'icon', 'hidden'],
  relatedSize: ['default', 'small', 'large'],
  panelTheme: ['auto', 'light', 'dark'],
  gearOpens: ['quick', 'full'],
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

TF.emitSettings = function emitSettings() {
  for (const fn of TF.listeners) {
    try { fn(TF.settings); } catch (e) { console.error('[UnYouTube]', e); }
  }
};

TF.saveSettings = function saveSettings(patch) {
  TF.settings = TF.normalizeSettings({ ...TF.settings, ...patch });
  TF.storage.set(TF.settings);
  TF.emitSettings();
};

TF.onSettings = (fn) => TF.listeners.add(fn);

/**
 * Re-read settings from storage and notify listeners if they changed. Each tab reads storage once at load,
 * so without this a tab left open (or restored from the back/forward cache) keeps stale settings, and
 * saving from it would overwrite what another tab saved. Returns true when something changed.
 */
TF.reloadSettings = function reloadSettings(raw = TF.storage.get()) {
  const next = TF.normalizeSettings(raw);
  if (JSON.stringify(next) === JSON.stringify(TF.settings)) return false;
  TF.settings = next;
  TF.emitSettings();
  return true;
};

/** Keep TF.settings in sync with changes made in other tabs. */
TF.watchStorage = function watchStorage() {
  try {
    if (typeof GM_addValueChangeListener === 'function') {
      GM_addValueChangeListener(TF.STORAGE_KEY, (_key, _old, value, remote) => { if (remote) TF.reloadSettings(value); });
    }
  } catch (_) { /* manager without change listeners; the events below still cover it */ }
  window.addEventListener('storage', (e) => { if (e.key === TF.STORAGE_KEY) TF.reloadSettings(); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) TF.reloadSettings(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') TF.reloadSettings(); });
};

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

/**
 * Create or update a <style id=...> element. Works before <head> exists (document-start).
 * At document-start some managers/browsers run us before <html> exists; the element is then attached
 * as soon as the root appears, instead of throwing and leaving the page unstyled until a reload.
 */
TF.injectStyle = function injectStyle(id, css) {
  let style = document.getElementById(id) || TF.pendingStyles.get(id);
  if (!style) style = TF.el('style', { id });
  style.textContent = css;
  if (!style.isConnected) TF.attachStyle(style);
  return style;
};

TF.pendingStyles = new Map();

TF.attachStyle = function attachStyle(style) {
  const parent = document.head || document.documentElement;
  if (parent) {
    TF.pendingStyles.delete(style.id);
    parent.append(style);
    return;
  }
  if (TF.pendingStyles.has(style.id)) return;
  TF.pendingStyles.set(style.id, style);
  const obs = new MutationObserver(() => {
    if (!document.documentElement) return;
    obs.disconnect();
    for (const s of TF.pendingStyles.values()) TF.attachStyle(s);
  });
  obs.observe(document, { childList: true });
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
  hideSearchRecs: `
    ytd-search ytd-shelf-renderer, ytd-search ytd-horizontal-card-list-renderer,
    ytd-search ytd-reel-shelf-renderer, ytd-search grid-shelf-view-model { display: none !important; }`,
  hideRelated: `#secondary #related, ytd-watch-next-secondary-results-renderer { display: none !important; }`,
  hideHomeFeed: `
    ytd-browse[page-subtype="home"] #header.ytd-rich-grid-renderer,
    ytd-browse[page-subtype="home"] #contents.ytd-rich-grid-renderer,
    ytd-browse[page-subtype="home"] ytd-feed-filter-chip-bar-renderer { display: none !important; }`,
  hideMixes: `
    ytd-radio-renderer, ytd-compact-radio-renderer,
    ytd-rich-item-renderer:has(a[href*="start_radio=1"]), ytd-compact-video-renderer:has(a[href*="start_radio=1"]),
    ytd-video-renderer:has(a[href*="start_radio=1"]), yt-lockup-view-model:has(a[href*="start_radio=1"]) { display: none !important; }`,
  hideSidebar: `ytd-watch-flexy #secondary.ytd-watch-flexy { display: none !important; }`,
  hideLiveChat: `ytd-live-chat-frame#chat, ytd-watch-flexy #chat-container { display: none !important; }`,
  hidePlaylist: `ytd-watch-flexy ytd-playlist-panel-renderer#playlist { display: none !important; }`,
  hideVideoInfo: `ytd-watch-flexy #below ytd-watch-metadata { display: none !important; }`,
  hideChannelRow: `ytd-watch-metadata #owner { display: none !important; }`,
  hideActions: `ytd-watch-metadata #actions { display: none !important; }`,
  hideDescription: `ytd-watch-metadata #description, ytd-watch-metadata #bottom-row { display: none !important; }`,
  hideMerch: `
    ytd-merch-shelf-renderer, ytd-ticket-shelf-renderer, ytd-offer-module-renderer,
    ytd-watch-flexy #ticket-shelf, ytd-watch-flexy #offer-module { display: none !important; }`,
  hideFundraiser: `ytd-donation-shelf-renderer, ytd-donation-unavailable-renderer { display: none !important; }`,
  hideTopBar: `
    #masthead-container.ytd-app { display: none !important; }
    ytd-app { --ytd-masthead-height: 0px !important; --ytd-toolbar-height: 0px !important; }
    ytd-page-manager#page-manager.ytd-app { margin-top: 0 !important; }`,
  hideNotifications: `ytd-notification-topbar-button-renderer { display: none !important; }`,
  hideSubscriptions: `
    ytd-guide-entry-renderer:has(a[href="/feed/subscriptions"]), ytd-mini-guide-entry-renderer:has(a[href="/feed/subscriptions"]),
    ytd-guide-section-renderer:has(#guide-section-title a[href="/feed/channels"]),
    ytd-guide-section-renderer:has(ytd-guide-entry-renderer a[href="/feed/channels"]),
    ytd-browse[page-subtype="subscriptions"] #primary { display: none !important; }`,
  hideExplore: `
    ytd-guide-section-renderer:has(a[href^="/feed/trending"]), ytd-guide-section-renderer:has(a[href="/feed/explore"]),
    ytd-guide-section-renderer:has(a[href="/gaming"]), ytd-guide-section-renderer:has(a[href="/feed/storefront"]),
    ytd-guide-entry-renderer:has(a[href^="/feed/trending"]), ytd-guide-entry-renderer:has(a[href="/feed/explore"]),
    ytd-mini-guide-entry-renderer:has(a[href^="/feed/trending"]), ytd-mini-guide-entry-renderer:has(a[href="/feed/explore"]) { display: none !important; }`,
  hideMoreFromYouTube: `
    ytd-guide-section-renderer:has(a[href^="https://music.youtube.com"]),
    ytd-guide-section-renderer:has(a[href^="https://www.youtubekids.com"]) { display: none !important; }`,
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
  reduceAnimations: `
    ytd-app *:not(#movie_player *), ytd-app *:not(#movie_player *)::before, ytd-app *:not(#movie_player *)::after {
      transition-duration: 0s !important; transition-delay: 0s !important;
      animation-duration: 0s !important; animation-delay: 0s !important;
    }`,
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
  const short = s.shortsToWatch && pathname.match(/^\/shorts\/([A-Za-z0-9_-]{11})\/?$/);
  if (short) return `/watch?v=${short[1]}`;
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

  /** Open Shorts links straight in the normal player instead of loading the Shorts page first. */
  onShortsClick(e) {
    if (!TF.settings.shortsToWatch || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const a = e.target instanceof Element && e.target.closest('a[href^="/shorts/"]');
    if (!a) return;
    const target = TF.redirectFor(new URL(a.href, location.href).pathname, '', TF.settings);
    if (!target) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    location.assign(target);
  },

  /** Last real user input; the idle guard never clicks a dialog the user just opened. */
  lastInput: 0,

  /**
   * Stop the "Video paused. Continue watching?" prompt: keep YouTube's last-activity timestamp (_lact) fresh,
   * and if the prompt still shows while the video is paused, confirm it and resume.
   */
  idleTick() {
    if (!TF.settings.preventIdle || !/^\/watch/.test(location.pathname)) return;
    try {
      const w = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
      if (typeof w._lact === 'number') w._lact = Date.now();
    } catch (_) { /* no page access */ }
    if (Date.now() - this.lastInput < 5000) return;
    const video = TF.getVideo();
    const dialog = document.querySelector('ytd-popup-container tp-yt-paper-dialog:not([aria-hidden="true"]) yt-confirm-dialog-renderer');
    const shell = dialog && dialog.closest('tp-yt-paper-dialog');
    if (!video || !video.paused || !shell || shell.style.display === 'none' || shell.hidden) return;
    const confirm = dialog.querySelector('#confirm-button button') || dialog.querySelector('#confirm-button');
    if (!confirm) return;
    confirm.click();
    const played = video.play();
    if (played && typeof played.catch === 'function') played.catch(() => {});
  },

  /** Keep the logo's href in sync so middle-click / open-in-new-tab also go to the chosen page. */
  syncLogoHref() {
    const target = TF.LOGO_TARGETS[TF.settings.logoTarget] || '/';
    for (const a of document.querySelectorAll('ytd-topbar-logo-renderer a#logo, ytd-topbar-logo-renderer a')) {
      if (a.getAttribute('href') !== target) a.setAttribute('href', target);
    }
  },

  /** Video id we already switched autoplay off for; a user who turns it back on keeps it for that video. */
  autoplayFor: '',

  /** Turn off the player's "Autoplay next video" toggle once per video. YouTube remembers the choice itself. */
  disableAutoplay() {
    if (!TF.settings.disableAutoplay || !/^\/watch/.test(location.pathname)) return;
    const id = new URLSearchParams(location.search).get('v') || '';
    if (!id || id === this.autoplayFor) return;
    const toggle = document.querySelector('#movie_player .ytp-autonav-toggle-button');
    if (!toggle) return; // player controls not rendered yet; the next event retries
    if (toggle.getAttribute('aria-checked') === 'true') (toggle.closest('button') || toggle).click();
    this.autoplayFor = id;
  },

  /** Per-video defaults: loop, theater mode, autoplay off. */
  onVideo() {
    if (!/^\/watch/.test(location.pathname)) return;
    const s = TF.settings;
    const video = TF.getVideo();
    if (video && s.loopByDefault && !TF.isLiveNow()) video.loop = true;
    TF.features.disableAutoplay();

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
    document.addEventListener('click', (e) => this.onShortsClick(e), true);
    for (const type of ['pointerdown', 'keydown']) document.addEventListener(type, () => { this.lastInput = Date.now(); }, true);
    setInterval(() => this.idleTick(), 10000);
    TF.onNavigate(() => { if (this.redirect()) return; this.syncLogoHref(); this.onVideo(); this.expandSubscriptions(); });
    document.addEventListener('loadedmetadata', () => this.onVideo(), true);
    // The guide is rendered lazily when first opened.
    document.addEventListener('yt-guide-toggle', () => setTimeout(() => this.expandSubscriptions(), 300));
    TF.onSettings(() => { this.syncLogoHref(); this.appliedFor = ''; this.autoplayFor = ''; this.onVideo(); this.expandSubscriptions(); });
  },
};

/* presets.js: one-click bundles of layout settings. Approximations of an era's look, not recreations. */

/** Settings a preset never touches: what content you hide and how live rewind behaves are personal choices. */
TF.PRESET_KEEP = Object.freeze(['hideShorts', 'hideComments', 'hideRelated', 'liveDvr', 'liveSkipSeconds',
  'liveLongSkipSeconds', 'liveEdgeMarginSeconds', 'homeRedirect', 'logoTarget', 'loopByDefault', 'theaterByDefault',
  'panelTheme', 'mastheadButton', 'gearOpens', 'hideSearchRecs', 'shortsToWatch', 'preventIdle', 'disableAutoplay',
  'hideHomeFeed', 'hideMixes', 'hideSidebar', 'hideLiveChat', 'hidePlaylist', 'hideVideoInfo', 'hideChannelRow',
  'hideActions', 'hideDescription', 'hideMerch', 'hideFundraiser', 'hideTopBar', 'hideNotifications',
  'hideSubscriptions', 'hideExplore', 'hideMoreFromYouTube']);

TF.PRESETS = Object.freeze({
  modern: {
    label: 'Modern clean',
    desc: 'Today\'s YouTube, minus the clutter.',
    settings: { hideEndCards: true, disableAmbientMode: true, hideDoodles: true, createButton: 'icon', hideVoiceSearch: true },
  },
  material2017: {
    label: '2017 Material-ish',
    desc: 'Flat, square, Roboto, red Subscribe.',
    settings: {
      hideEndCards: true, disableAmbientMode: true, squareCorners: true, squarePlayer: true, siteFont: 'roboto',
      topbarShadow: true, hideDoodles: true, classicSubscribe: true, createButton: 'icon', relatedSize: 'small',
      accentColor: '#ff0000', videosPerRow: 4,
    },
  },
  classic2013: {
    label: '2013 Classic-ish',
    desc: 'Arial, compact bar, small thumbnails.',
    settings: {
      hideEndCards: true, disableAmbientMode: true, squareCorners: true, squarePlayer: true, squareAvatars: true,
      siteFont: 'arial', topbarShadow: true, hideDoodles: true, classicSubscribe: true, createButton: 'hidden',
      hideMiniGuide: true, compactMasthead: true, relatedSize: 'small', classicSpinner: true, hideVoiceSearch: true, reduceAnimations: true,
      accentColor: '#cc181e', uiScale: 90, videosPerRow: 5,
    },
  },
});

/** Name of the preset the settings currently match, or ''. Pure (unit-tested). */
TF.activePreset = function activePreset(current) {
  const same = (a, b) => Object.keys(TF.DEFAULTS).every((k) => a[k] === b[k]);
  for (const name of Object.keys(TF.PRESETS)) {
    if (same(TF.presetSettings(name, current), current)) return name;
  }
  return '';
};

/** Settings after applying a preset: look settings reset to defaults, then the preset on top. Pure (unit-tested). */
TF.presetSettings = function presetSettings(name, current) {
  const preset = TF.PRESETS[name];
  if (!preset) return TF.normalizeSettings(current);
  const out = { ...TF.DEFAULTS };
  for (const key of TF.PRESET_KEEP) out[key] = current[key];
  return TF.normalizeSettings({ ...out, ...preset.settings });
};

/* settings-panel.js: settings dialog (Alt+U, userscript menu, or the gear in YouTube's top bar).
 *
 * Rendered inside a shadow root so YouTube's CSS can't restyle it and ours can't leak out.
 * Changes apply instantly; there is no Save button.
 */

TF.SETTINGS_SCHEMA = [
  { section: 'Hide', icon: 'hide' },
  { heading: 'Feeds and search' },
  { key: 'hideHomeFeed', label: 'Home feed', desc: 'Home shows an empty page instead of recommendations' },
  { key: 'hideShorts', label: 'Shorts', desc: 'Shelves, sidebar entry and search results' },
  { key: 'hideMixes', label: 'Mixes', desc: 'Auto-generated "Mix" playlists in feeds and related' },
  { key: 'hideSearchRecs', label: 'Recommendations in search results', desc: '"People also watched", "For you" and similar rows' },
  { heading: 'Watch page' },
  { key: 'hideRelated', label: 'Related videos' },
  { key: 'hideSidebar', label: 'Whole right sidebar', desc: 'Related videos, playlist and chat' },
  { key: 'hideComments', label: 'Comments' },
  { key: 'hideLiveChat', label: 'Live chat' },
  { key: 'hidePlaylist', label: 'Playlist panel' },
  { key: 'hideEndCards', label: 'End screen and info cards' },
  { key: 'hideVideoInfo', label: 'Everything below the player', desc: 'Title, channel, buttons and description' },
  { key: 'hideChannelRow', label: 'Channel and Subscribe row' },
  { key: 'hideActions', label: 'Like, Share and Save buttons' },
  { key: 'hideDescription', label: 'Description' },
  { key: 'hideMerch', label: 'Merch, tickets and offers' },
  { key: 'hideFundraiser', label: 'Fundraisers' },
  { key: 'disableAmbientMode', label: 'Ambient mode glow' },
  { heading: 'Top bar and sidebar' },
  { key: 'hideTopBar', label: 'Whole top bar', desc: 'Alt+U and Alt+Shift+U still open the menus' },
  { key: 'hideNotifications', label: 'Notification bell' },
  { key: 'hideSubscriptions', label: 'Subscriptions', desc: 'Sidebar entries and the Subscriptions feed' },
  { key: 'hideExplore', label: 'Explore / Trending' },
  { key: 'hideMoreFromYouTube', label: '"More from YouTube"' },
  { key: 'hideDoodles', label: 'Logo Doodles', desc: 'Always show the normal logo' },
  { section: 'Look', icon: 'look' },
  { key: 'squareCorners', label: 'Square thumbnails, buttons and chips' },
  { key: 'squarePlayer', label: 'Square player corners' },
  { key: 'squareAvatars', label: 'Square avatars' },
  { key: 'siteFont', label: 'Font', type: 'select', options: [['default', 'Default'], ['roboto', 'Roboto'], ['arial', 'Arial']] },
  { key: 'uiScale', label: 'UI scale', type: 'range', step: 5, unit: '%' },
  { key: 'videosPerRow', label: 'Videos per row on Home', type: 'range', zeroLabel: 'Auto' },
  { key: 'accentColor', label: 'Progress bar color', type: 'color' },
  { key: 'classicSpinner', label: 'Classic loading spinner' },
  { key: 'reduceAnimations', label: 'Reduce animations', desc: 'Menus and pages switch instantly; the player is untouched' },
  { section: 'Top bar', icon: 'topbar' },
  { key: 'compactMasthead', label: 'Compact height' },
  { key: 'topbarShadow', label: 'Shadow under the bar' },
  { key: 'wideSearch', label: 'Wider search box' },
  { key: 'logoTarget', label: 'Logo opens', type: 'select', options: [['home', 'Home'], ['subscriptions', 'Subscriptions'], ['history', 'History'], ['watchLater', 'Watch later']] },
  { key: 'homeRedirect', label: 'Opening Home goes to', type: 'select', options: [['off', 'Home'], ['subscriptions', 'Subscriptions']], quick: true },
  { key: 'createButton', label: 'Create button', type: 'select', options: [['default', 'Default'], ['icon', 'Icon'], ['hidden', 'Hidden']] },
  { key: 'hideVoiceSearch', label: 'Hide voice search' },
  { section: 'Sidebar', icon: 'sidebar' },
  { key: 'hideMiniGuide', label: 'Hide the collapsed icon sidebar' },
  { key: 'expandSubscriptions', label: 'Auto-expand subscriptions' },
  { section: 'Watch page', icon: 'watch' },
  { key: 'theaterByDefault', label: 'Theater mode by default' },
  { key: 'disableAutoplay', label: 'Turn off autoplay', desc: 'Switches off "Autoplay next video"', quick: true },
  { key: 'loopByDefault', label: 'Loop videos by default', desc: 'Not applied to live streams' },
  { key: 'shortsToWatch', label: 'Open Shorts in the normal player' },
  { key: 'preventIdle', label: 'Skip "Continue watching?" pauses' },
  { key: 'relatedSize', label: 'Related thumbnails', type: 'select', options: [['default', 'Default'], ['small', 'Small'], ['large', 'Large']] },
  { key: 'classicSubscribe', label: 'Classic red Subscribe button' },
  { key: 'hideCastButton', label: 'Hide Cast button' },
  { section: 'Livestreams', icon: 'live' },
  { key: 'liveDvr', label: 'Rewind controls', desc: 'Alt+\u2190 / Alt+\u2192 skip, Alt+End jumps to live' },
  { key: 'liveSkipSeconds', label: 'Short skip', type: 'range', unit: 's', max: 60 },
  { key: 'liveLongSkipSeconds', label: 'Long skip', type: 'range', unit: 's', step: 5, min: 5, max: 600 },
  { key: 'liveEdgeMarginSeconds', label: 'Snap to live within', type: 'range', unit: 's' },
  { section: 'Menu', icon: 'menu' },
  { key: 'panelTheme', label: 'Menu theme', type: 'select', options: [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']] },
  { key: 'mastheadButton', label: 'Gear button in the top bar', desc: 'Alt+U always opens this menu' },
  { key: 'gearOpens', label: 'Gear button opens', type: 'select', options: [['quick', 'Quick menu'], ['full', 'All settings']], desc: 'Alt+Shift+U always opens the quick menu' },
];

/**
 * Section icons: inline SVG drawn on a 24x24 grid with 2px round strokes (no asset files, no icon font).
 * Each entry is a list of [tag, attributes] children of the <svg>.
 */
TF.ICONS = {
  presets: [['path', { d: 'M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z' }],
    ['path', { d: 'M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z' }]],
  hide: [['path', { d: 'M3 3l18 18' }],
    ['path', { d: 'M10.6 6.1A9.6 9.6 0 0 1 12 6c5 0 9 6 9 6a16.6 16.6 0 0 1-2.6 3.2' }],
    ['path', { d: 'M6.5 7.6C4.2 9.2 3 12 3 12s4 6 9 6a8.9 8.9 0 0 0 4.4-1.2' }],
    ['path', { d: 'M9.9 9.9a3 3 0 0 0 4.2 4.2' }]],
  look: [['path', { d: 'M12 3a9 9 0 1 0 0 18c1 0 1.6-.8 1.6-1.6 0-.9-.7-1.3-.7-2.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.8 17 3 12 3z' }],
    ['circle', { cx: '7.5', cy: '11', r: '1.2' }], ['circle', { cx: '10.5', cy: '7', r: '1.2' }], ['circle', { cx: '15.5', cy: '7.5', r: '1.2' }]],
  topbar: [['rect', { x: '3', y: '4', width: '18', height: '16', rx: '2' }], ['path', { d: 'M3 9h18' }]],
  sidebar: [['rect', { x: '3', y: '4', width: '18', height: '16', rx: '2' }], ['path', { d: 'M9 4v16' }]],
  watch: [['rect', { x: '2', y: '5', width: '20', height: '14', rx: '3' }], ['path', { d: 'M10 9.2v5.6l4.6-2.8z' }]],
  live: [['circle', { cx: '12', cy: '12', r: '2' }],
    ['path', { d: 'M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8' }]],
  menu: [['path', { d: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1' }],
    ['circle', { cx: '15', cy: '6', r: '2' }], ['circle', { cx: '9', cy: '12', r: '2' }], ['circle', { cx: '17', cy: '18', r: '2' }]],
  close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
};

/** Build an inline SVG icon from TF.ICONS. */
TF.icon = function icon(name, size = 20) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const attrs = { viewBox: '0 0 24 24', width: String(size), height: String(size), fill: 'none', stroke: 'currentColor',
    'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' };
  for (const [k, v] of Object.entries(attrs)) svg.setAttribute(k, v);
  for (const [tag, a] of TF.ICONS[name] || []) {
    const child = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(a)) child.setAttribute(k, v);
    svg.append(child);
  }
  return svg;
};

/**
 * Schema grouped as [{ section, icon, fields: [...], groups: [{ heading, fields }] }].
 * `fields` is flat (search, reset); `groups` keeps optional sub-headings for display ('' = no heading).
 */
TF.schemaSections = function schemaSections() {
  const out = [];
  for (const f of TF.SETTINGS_SCHEMA) {
    if (f.section) { out.push({ section: f.section, icon: f.icon, fields: [], groups: [{ heading: '', fields: [] }] }); continue; }
    const cur = out[out.length - 1];
    if (f.heading) { cur.groups.push({ heading: f.heading, fields: [] }); continue; }
    cur.fields.push(f);
    cur.groups[cur.groups.length - 1].fields.push(f);
  }
  for (const s of out) s.groups = s.groups.filter((g) => g.fields.length);
  return out;
};

/** Resolve the menu theme: 'auto' follows YouTube's own dark mode (html[dark]). */
TF.panelThemeFor = (setting, doc = document) =>
  setting === 'auto' ? (doc.documentElement.hasAttribute('dark') ? 'dark' : 'light') : setting;

/** Color tokens shared by the settings dialog and the quick menu; `data-theme="dark"` on the element switches them. */
TF.themeCss = (sel) => `
  ${sel} {
    --bg: #ffffff; --bg2: #f6f6f8; --bg3: #ececf0; --fg: #111114; --fg2: #5c5c66; --line: #e2e2e8;
    --accent: #e5302f; --focus: #3b82f6; --shadow: 0 24px 64px rgba(0, 0, 0, .28);
  }
  ${sel}[data-theme="dark"] {
    --bg: #18181b; --bg2: #202024; --bg3: #2b2b31; --fg: #f2f2f5; --fg2: #a1a1ab; --line: #34343b;
    --accent: #ff4e45; --shadow: 0 24px 64px rgba(0, 0, 0, .6);
  }`;

/** Switch and segmented-select styles, shared by both menus (TF.panel.renderControl builds them). */
TF.CONTROLS_CSS = `
  .switch { appearance: none; -webkit-appearance: none; position: relative; flex: none; width: 40px; height: 22px; margin: 0;
    border-radius: 11px; background: var(--bg3); border: 1px solid var(--line); cursor: pointer; transition: background .15s; }
  .switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%;
    background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .35); transition: transform .15s; }
  .switch:checked { background: var(--accent); border-color: var(--accent); }
  .switch:checked::after { transform: translateX(18px); }
  .seg { display: inline-flex; flex: none; background: var(--bg3); border-radius: 10px; padding: 3px; gap: 2px; }
  .seg button { border: 0; background: transparent; color: var(--fg2); font: inherit; font-size: 13px; padding: 5px 11px;
    border-radius: 8px; cursor: pointer; white-space: nowrap; }
  .seg button[aria-checked="true"] { background: var(--bg); color: var(--fg); font-weight: 600; box-shadow: 0 1px 3px rgba(0, 0, 0, .15); }
`;

TF.PANEL_CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  .backdrop {
    position: fixed; inset: 0; z-index: 2147483000; display: flex; align-items: center; justify-content: center;
    background: rgba(0, 0, 0, .45); backdrop-filter: blur(2px);
    font: 14px/1.45 Roboto, "Segoe UI", system-ui, -apple-system, Arial, sans-serif;
    animation: fade .12s ease-out;
  }
  @keyframes fade { from { opacity: 0; } }
  ${TF.themeCss('.panel')}
  .panel {
    width: min(780px, 96vw); height: min(620px, 92vh); display: grid; grid-template-columns: 200px 1fr;
    grid-template-rows: auto 1fr; background: var(--bg); color: var(--fg); border-radius: 16px;
    box-shadow: var(--shadow); overflow: hidden; border: 1px solid var(--line);
  }
  header {
    grid-column: 1 / -1; display: flex; align-items: center; gap: 12px; padding: 14px 16px 14px 20px;
    border-bottom: 1px solid var(--line);
  }
  .logo { width: 28px; height: 28px; flex: none; margin-right: -4px; user-select: none; }
  h1 { font-size: 17px; font-weight: 600; margin: 0; white-space: nowrap; }
  h1 small { font-weight: 400; color: var(--fg2); font-size: 12px; margin-left: 6px; }
  .search {
    flex: 1; min-width: 0; height: 34px; padding: 0 12px; border-radius: 17px; border: 1px solid var(--line);
    background: var(--bg2); color: var(--fg); font: inherit;
  }
  .search::placeholder { color: var(--fg2); }
  .icon-btn {
    width: 34px; height: 34px; border-radius: 50%; border: 0; background: transparent; color: var(--fg2);
    font-size: 18px; cursor: pointer; display: grid; place-items: center;
  }
  .icon-btn:hover { background: var(--bg3); color: var(--fg); }
  nav { background: var(--bg2); border-right: 1px solid var(--line); padding: 10px 8px; overflow-y: auto; }
  nav button {
    width: 100%; display: flex; align-items: center; gap: 10px; padding: 8px 12px; margin-bottom: 2px;
    border: 0; border-radius: 10px; background: transparent; color: var(--fg); font: inherit; text-align: left; cursor: pointer;
  }
  nav button:hover { background: var(--bg3); }
  nav button[aria-selected="true"] { background: var(--bg3); font-weight: 600; box-shadow: inset 3px 0 0 var(--accent); }
  nav .ico { width: 20px; height: 20px; display: grid; place-items: center; color: var(--fg2); flex: none; }
  nav button[aria-selected="true"] .ico { color: var(--accent); }
  svg { display: block; }
  main { overflow-y: auto; padding: 8px 24px 24px; }
  h3 { font-size: 13px; font-weight: 600; margin: 16px 0 0; color: var(--fg); }
  h2 { font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--fg2); margin: 18px 0 6px; }
  .row {
    display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 11px 0;
    border-bottom: 1px solid var(--line);
  }
  .row:last-of-type { border-bottom: 0; }
  .label { display: flex; flex-direction: column; min-width: 0; cursor: pointer; }
  .desc { color: var(--fg2); font-size: 12.5px; }
  .empty { color: var(--fg2); padding: 24px 0; text-align: center; }
  ${TF.CONTROLS_CSS}
  .range { display: flex; align-items: center; gap: 10px; flex: none; }
  .range input { width: 160px; accent-color: var(--accent); }
  .range output { min-width: 44px; text-align: right; font-variant-numeric: tabular-nums; color: var(--fg2); }
  .color { display: flex; align-items: center; gap: 10px; flex: none; }
  .color input[type="color"] { width: 34px; height: 26px; padding: 0; border: 1px solid var(--line); border-radius: 6px; background: none; cursor: pointer; }
  .color input[type="color"]:disabled { opacity: .35; cursor: default; }
  .presets { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; margin-top: 10px; }
  .preset { text-align: left; border: 1px solid var(--line); background: var(--bg2); color: var(--fg); border-radius: 12px;
    padding: 12px 14px; font: inherit; cursor: pointer; }
  .preset:hover { border-color: var(--fg2); }
  .preset b { display: block; margin-bottom: 2px; }
  .preset span { color: var(--fg2); font-size: 12.5px; }
  .preset[aria-pressed="true"] { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
  footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; }
  .btn { border: 1px solid var(--line); background: var(--bg2); color: var(--fg); font: inherit; padding: 7px 14px;
    border-radius: 18px; cursor: pointer; }
  .btn:hover { background: var(--bg3); }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  @media (max-width: 600px) {
    .panel { grid-template-columns: 1fr; grid-template-rows: auto auto 1fr; }
    nav { display: flex; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--line); padding: 6px; }
    nav button { width: auto; white-space: nowrap; margin: 0 2px 0 0; }
  }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
`;

TF.panel = {
  host: null,
  tab: 'Presets',
  query: '',
  returnFocus: null,

  isOpen() { return !!(this.host && this.host.isConnected); },

  /** Shadow root of the open panel (tests use this too). */
  get root() { return this.host ? this.host.shadowRoot : null; },

  open() {
    if (this.isOpen()) return;
    this.returnFocus = document.activeElement;
    this.host = TF.el('div', { id: 'unyt-settings-host' });
    const root = this.host.attachShadow({ mode: 'open' });
    root.append(TF.el('style', { text: TF.PANEL_CSS }));
    this.query = '';
    this.renderShell(root);
    (document.body || document.documentElement).append(this.host);
    this.renderNav();
    this.renderMain();
    root.querySelector('.search').focus();
  },

  close() {
    if (!this.isOpen()) return;
    this.host.remove();
    this.host = null;
    if (this.returnFocus && typeof this.returnFocus.focus === 'function') this.returnFocus.focus();
  },

  toggle() { if (this.isOpen()) this.close(); else this.open(); },

  renderShell(root) {
    const search = TF.el('input', {
      class: 'search', type: 'search', placeholder: 'Search settings', 'aria-label': 'Search settings',
      oninput: (e) => { this.query = e.target.value.trim().toLowerCase(); this.renderNav(); this.renderMain(); },
    });
    const panel = TF.el('div', {
      class: 'panel', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'unyt-title',
      'data-theme': TF.panelThemeFor(TF.settings.panelTheme),
    }, [
      TF.el('header', {}, [
        TF.ICON_URL ? TF.el('img', { class: 'logo', src: TF.ICON_URL, alt: '', width: '28', height: '28', draggable: 'false' }) : null,
        TF.el('h1', { id: 'unyt-title' }, ['UnYouTube', TF.el('small', { text: 'settings' })]),
        search,
        TF.el('button', { class: 'icon-btn', title: 'Close (Esc)', 'aria-label': 'Close', onclick: () => this.close() }, [TF.icon('close', 18)]),
      ]),
      TF.el('nav', { role: 'tablist', 'aria-label': 'Sections', 'aria-orientation': 'vertical', onkeydown: (e) => this.onNavKey(e) }),
      TF.el('main', { role: 'tabpanel', tabindex: '-1' }),
    ]);
    const backdrop = TF.el('div', {
      class: 'backdrop',
      onclick: (e) => { if (e.target === backdrop) this.close(); },
    }, [panel]);
    // Keep YouTube's global hotkeys (k, j, l, f, /...) from firing while the menu is in use.
    for (const type of ['keydown', 'keypress', 'keyup']) {
      backdrop.addEventListener(type, (e) => {
        if (type === 'keydown') this.onKey(e);
        e.stopPropagation();
      });
    }
    root.append(backdrop);
  },

  tabs() { return ['Presets', ...TF.schemaSections().map((s) => s.section)]; },

  iconFor(tab) {
    if (tab === 'Presets') return 'presets';
    const s = TF.schemaSections().find((x) => x.section === tab);
    return s ? s.icon : '';
  },

  renderNav() {
    const nav = this.root.querySelector('nav');
    nav.replaceChildren();
    const searching = !!this.query;
    for (const tab of this.tabs()) {
      const selected = !searching && tab === this.tab;
      nav.append(TF.el('button', {
        role: 'tab', 'aria-selected': String(selected), 'data-tab': tab,
        tabindex: selected || (searching && tab === 'Presets') ? '0' : '-1',
        onclick: () => { this.tab = tab; this.clearSearch(); this.renderNav(); this.renderMain(); },
      }, [TF.el('span', { class: 'ico', 'aria-hidden': 'true' }, [TF.icon(this.iconFor(tab))]), tab]));
    }
  },

  clearSearch() {
    this.query = '';
    const search = this.root.querySelector('.search');
    if (search) search.value = '';
  },

  /** Arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern). */
  onNavKey(e) {
    const tabs = [...this.root.querySelectorAll('nav [role="tab"]')];
    const i = tabs.indexOf(this.root.activeElement);
    if (i < 0) return;
    const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const name = tabs[(next + tabs.length) % tabs.length].dataset.tab;
    this.tab = name;
    this.clearSearch();
    this.renderNav();
    this.renderMain();
    this.root.querySelector(`nav [data-tab="${name}"]`).focus();
  },

  onKey(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (this.query) { this.clearSearch(); this.renderNav(); this.renderMain(); } else this.close();
      return;
    }
    if (e.key === 'Tab') { // keep focus inside the dialog
      const focusables = [...this.root.querySelectorAll('button:not([tabindex="-1"]), input:not(:disabled)')];
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = this.root.activeElement;
      if (e.shiftKey && active === first) { last.focus(); e.preventDefault(); } else if (!e.shiftKey && active === last) { first.focus(); e.preventDefault(); }
    }
  },

  matches(f, section = '') {
    const q = this.query;
    const options = (f.options || []).map(([, text]) => text).join(' ');
    return !q || `${section} ${f.label} ${f.desc || ''} ${options}`.toLowerCase().includes(q);
  },

  renderMain() {
    const main = this.root.querySelector('main');
    main.replaceChildren();
    if (this.query) {
      let found = 0;
      for (const s of TF.schemaSections()) {
        const fields = s.fields.filter((f) => this.matches(f, s.section));
        if (!fields.length) continue;
        found += fields.length;
        main.append(TF.el('h2', { text: s.section }), ...fields.map((f) => this.renderField(f)));
      }
      if (!found) main.append(TF.el('p', { class: 'empty', text: `No settings match \u201C${this.query}\u201D` }));
      return;
    }
    if (this.tab === 'Presets') {
      main.append(this.renderPresets());
      return;
    }
    const s = TF.schemaSections().find((x) => x.section === this.tab);
    if (!s) return;
    main.append(TF.el('h2', { text: s.section }));
    for (const g of s.groups) {
      if (g.heading) main.append(TF.el('h3', { text: g.heading }));
      main.append(...g.fields.map((f) => this.renderField(f)));
    }
    main.append(TF.el('footer', {}, [TF.el('button', {
      class: 'btn', text: `Reset ${s.section.toLowerCase()}`, 'data-action': 'reset-section',
      onclick: () => TF.saveSettings(Object.fromEntries(s.fields.map((f) => [f.key, TF.DEFAULTS[f.key]]))),
    })]));
  },

  renderPresets() {
    const active = TF.activePreset(TF.settings);
    return TF.el('div', {}, [
      TF.el('h2', { text: 'Presets' }),
      TF.el('p', { class: 'desc', text: 'One click sets the look. What you hide, redirects, watch-page defaults and live settings stay as they are.' }),
      TF.el('div', { class: 'presets' }, Object.entries(TF.PRESETS).map(([name, p]) => TF.el('button', {
        class: 'preset', 'aria-pressed': String(name === active), 'data-preset': name,
        onclick: () => TF.saveSettings(TF.presetSettings(name, TF.settings)),
      }, [TF.el('b', { text: p.label }), TF.el('span', { text: p.desc || '' })]))),
      TF.el('footer', {}, [TF.el('button', {
        class: 'btn', text: 'Reset everything', 'data-action': 'reset-all',
        onclick: () => TF.saveSettings({ ...TF.DEFAULTS }),
      })]),
    ]);
  },

  renderField(f) {
    const id = `unyt-${f.key}`;
    const label = TF.el('label', { class: 'label', for: id }, [f.label, f.desc ? TF.el('span', { class: 'desc', text: f.desc }) : null]);
    return TF.el('div', { class: 'row', 'data-key': f.key }, [label, this.renderControl(f, id)]);
  },

  renderControl(f, id) {
    const s = TF.settings;
    const save = (v) => TF.saveSettings({ [f.key]: v });
    if (f.type === 'select') {
      return TF.el('div', { class: 'seg', role: 'radiogroup', 'aria-label': f.label, id },
        f.options.map(([value, text]) => TF.el('button', {
          role: 'radio', 'aria-checked': String(s[f.key] === value), 'data-value': value, text,
          onclick: () => save(value),
        })));
    }
    if (f.type === 'range') {
      const [rmin, rmax] = TF.RANGES[f.key] || [0, 100];
      const min = Math.max(f.min ?? rmin, rmin);
      const max = Math.min(f.max ?? rmax, rmax);
      const out = TF.el('output', { for: id, text: this.formatRange(f, s[f.key]) });
      const input = TF.el('input', {
        type: 'range', id, min: String(min), max: String(max), step: String(f.step || 1), value: String(s[f.key]),
        oninput: (e) => { out.textContent = this.formatRange(f, Number(e.target.value)); },
        onchange: (e) => save(Number(e.target.value)),
      });
      return TF.el('div', { class: 'range' }, [input, out]);
    }
    if (f.type === 'color') {
      const on = !!s[f.key];
      const color = TF.el('input', {
        type: 'color', value: s[f.key] || '#ff0000', disabled: !on, 'aria-label': `${f.label} value`,
        onchange: (e) => save(e.target.value),
      });
      const sw = TF.el('input', {
        type: 'checkbox', class: 'switch', role: 'switch', id, checked: on,
        onchange: (e) => save(e.target.checked ? color.value : ''),
      });
      return TF.el('div', { class: 'color' }, [color, sw]);
    }
    return TF.el('input', {
      type: 'checkbox', class: 'switch', role: 'switch', id, checked: !!s[f.key],
      onchange: (e) => save(e.target.checked),
    });
  },

  formatRange(f, v) {
    if (v === 0 && f.zeroLabel) return f.zeroLabel;
    return `${v}${f.unit || ''}`;
  },

  /** Re-render after a settings change, keeping focus and scroll position. */
  refreshValues() {
    const root = this.root;
    const main = root.querySelector('main');
    const scroll = main.scrollTop;
    const active = root.activeElement;
    const row = active && active.closest ? active.closest('[data-key]') : null;
    const ds = (active && active.dataset) || {};
    const inner = ds.value ? `[data-value="${ds.value}"]` : ds.preset ? `[data-preset="${ds.preset}"]`
      : ds.action ? `[data-action="${ds.action}"]` : null;
    root.querySelector('.panel').dataset.theme = TF.panelThemeFor(TF.settings.panelTheme);
    this.renderMain();
    main.scrollTop = scroll;
    let target = null;
    if (row) target = root.querySelector(`[data-key="${row.dataset.key}"] ${inner || 'input'}`);
    else if (inner) target = root.querySelector(inner);
    if (target) target.focus();
  },

  /** Gear button in YouTube's top bar, next to notifications. */
  syncMastheadButton() {
    const existing = document.getElementById('unyt-gear');
    if (!TF.settings.mastheadButton) { if (existing) existing.remove(); return; }
    if (existing) return;
    const buttons = document.querySelector('ytd-masthead #end #buttons');
    if (!buttons) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    for (const [k, v] of [['viewBox', '0 0 24 24'], ['width', '24'], ['height', '24'], ['aria-hidden', 'true']]) svg.setAttribute(k, v);
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('fill', 'currentColor');
    path.setAttribute('d', 'M19.4 13a7.7 7.7 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.3 7.3 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.3 7.3 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.7 7.7 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.3 7.3 0 0 0 1.7 1L11 21h4l.4-2.9a7.3 7.3 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z');
    svg.append(path);
    const btn = TF.el('button', {
      id: 'unyt-gear', title: 'UnYouTube (Alt+Shift+U quick menu, Alt+U all settings)', 'aria-label': 'UnYouTube settings',
      'aria-haspopup': 'dialog',
      style: 'width:40px;height:40px;margin-right:8px;border:0;border-radius:50%;background:transparent;'
        + 'color:var(--yt-spec-text-primary,#0f0f0f);cursor:pointer;display:inline-grid;place-items:center;',
      onclick: () => { if (TF.settings.gearOpens === 'full') this.toggle(); else TF.quickMenu.toggle(btn); },
      onmouseenter: (e) => { e.currentTarget.style.background = 'var(--yt-spec-badge-chip-background,rgba(0,0,0,.05))'; },
      onmouseleave: (e) => { e.currentTarget.style.background = 'transparent'; },
    }, [svg]);
    buttons.prepend(btn);
  },

  init() {
    try {
      if (typeof GM_registerMenuCommand === 'function') {
        GM_registerMenuCommand('UnYouTube Settings', () => TF.panel.open());
        GM_registerMenuCommand('UnYouTube Quick Settings', () => TF.quickMenu.open());
      }
    } catch (_) { /* manager without menu support */ }
    document.addEventListener('keydown', (e) => {
      if (!e.altKey || e.ctrlKey || e.metaKey || !(e.key === 'u' || e.key === 'U' || e.code === 'KeyU')) return;
      e.preventDefault();
      if (e.shiftKey) TF.quickMenu.toggle();
      else { TF.quickMenu.close(); TF.panel.toggle(); }
    }, true);
    TF.onSettings(() => { this.syncMastheadButton(); if (this.isOpen()) this.refreshValues(); });
    TF.onNavigate(() => this.syncMastheadButton());
    // On first load the masthead renders after our first navigation hook; retry for a few seconds.
    let tries = 0;
    const retry = setInterval(() => {
      this.syncMastheadButton();
      if (document.getElementById('unyt-gear') || !TF.settings.mastheadButton || ++tries > 20) clearInterval(retry);
    }, 500);
  },
};

/* quick-menu.js: compact popover of on/off toggles (gear button or Alt+Shift+U).
 *
 * Shows every option of the settings dialog's Hide tab plus fields marked `quick: true`, in a two-column grid that
 * fits on screen without scrolling on a normal laptop. Presets, look tweaks and live settings stay in the dialog.
 * Reuses TF.panel.renderControl, so both menus save and render controls the same way.
 */

/** Quick menu groups: [{ heading, fields }]. Pure (unit-tested). */
TF.quickGroups = function quickGroups() {
  const groups = [];
  for (const s of TF.schemaSections()) {
    if (s.section === 'Hide') groups.push(...s.groups.map((g) => ({ heading: g.heading || 'Hide', fields: g.fields })));
  }
  const extra = TF.SETTINGS_SCHEMA.filter((f) => f.quick);
  if (extra.length) groups.push({ heading: 'Behavior', fields: extra });
  return groups;
};

TF.QUICK_CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  ${TF.themeCss('.quick')}
  .quick {
    position: fixed; top: 56px; right: 16px; z-index: 2147483000; width: min(600px, calc(100vw - 32px));
    max-height: calc(100vh - 72px); display: flex; flex-direction: column; overflow: hidden;
    background: var(--bg); color: var(--fg); border: 1px solid var(--line); border-radius: 14px; box-shadow: var(--shadow);
    font: 13px/1.35 Roboto, "Segoe UI", system-ui, -apple-system, Arial, sans-serif; animation: pop .1s ease-out;
  }
  @keyframes pop { from { opacity: 0; transform: translateY(-4px); } }
  header { display: flex; align-items: center; gap: 8px; padding: 8px 8px 8px 14px; border-bottom: 1px solid var(--line); }
  .logo { width: 20px; height: 20px; flex: none; }
  h1 { flex: 1; font-size: 14px; font-weight: 600; margin: 0; }
  .btn { border: 1px solid var(--line); background: var(--bg2); color: var(--fg); font: inherit; padding: 4px 12px;
    border-radius: 14px; cursor: pointer; white-space: nowrap; }
  .btn:hover { background: var(--bg3); }
  .icon-btn { width: 28px; height: 28px; border-radius: 50%; border: 0; background: transparent; color: var(--fg2);
    cursor: pointer; display: grid; place-items: center; }
  .icon-btn:hover { background: var(--bg3); color: var(--fg); }
  svg { display: block; }
  .body { overflow-y: auto; padding: 2px 14px 12px; }
  h2 { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--fg2); margin: 10px 0 2px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 18px; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 4px 0; min-height: 30px; }
  .row.wide { grid-column: 1 / -1; }
  label { cursor: pointer; min-width: 0; }
  ${TF.CONTROLS_CSS}
  .switch { width: 32px; height: 18px; border-radius: 9px; }
  .switch::after { width: 12px; height: 12px; }
  .switch:checked::after { transform: translateX(14px); }
  .seg button { font-size: 12px; padding: 3px 9px; }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  @media (max-width: 520px) { .grid { grid-template-columns: 1fr; } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
`;

TF.quickMenu = {
  host: null,
  anchor: null,
  returnFocus: null,

  isOpen() { return !!(this.host && this.host.isConnected); },

  get root() { return this.host ? this.host.shadowRoot : null; },

  /** anchor: the element that opened the menu (gear); clicks on it toggle instead of counting as "outside". */
  open(anchor = null) {
    if (this.isOpen()) return;
    TF.panel.close();
    this.anchor = anchor;
    this.returnFocus = document.activeElement;
    this.host = TF.el('div', { id: 'unyt-quick-host' });
    const root = this.host.attachShadow({ mode: 'open' });
    root.append(TF.el('style', { text: TF.QUICK_CSS }));
    const box = TF.el('div', {
      class: 'quick', role: 'dialog', 'aria-label': 'UnYouTube quick menu', 'data-theme': TF.panelThemeFor(TF.settings.panelTheme),
    }, [
      TF.el('header', {}, [
        TF.ICON_URL ? TF.el('img', { class: 'logo', src: TF.ICON_URL, alt: '', width: '20', height: '20', draggable: 'false' }) : null,
        TF.el('h1', { text: 'UnYouTube' }),
        TF.el('button', { class: 'btn', text: 'All settings', 'data-action': 'all-settings', title: 'Alt+U', onclick: () => { this.close(); TF.panel.open(); } }),
        TF.el('button', { class: 'icon-btn', title: 'Close (Esc)', 'aria-label': 'Close', onclick: () => this.close() }, [TF.icon('close', 16)]),
      ]),
      TF.el('div', { class: 'body' }),
    ]);
    // Keep YouTube's global hotkeys from firing while the menu has focus.
    for (const type of ['keydown', 'keypress', 'keyup']) {
      box.addEventListener(type, (e) => {
        if (type === 'keydown' && e.key === 'Escape') { e.preventDefault(); this.close(); }
        e.stopPropagation();
      });
    }
    root.append(box);
    (document.body || document.documentElement).append(this.host);
    this.render();
    document.addEventListener('pointerdown', this.onOutside, true);
    const first = root.querySelector('.body input, .body button');
    if (first) first.focus();
  },

  close() {
    if (!this.isOpen()) return;
    document.removeEventListener('pointerdown', this.onOutside, true);
    this.host.remove();
    this.host = null;
    if (this.returnFocus && this.returnFocus.isConnected && typeof this.returnFocus.focus === 'function') this.returnFocus.focus();
  },

  toggle(anchor = null) { if (this.isOpen()) this.close(); else this.open(anchor); },

  /** Arrow function so it can be added and removed as a listener. */
  onOutside: (e) => {
    const m = TF.quickMenu;
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
    if (path.includes(m.host) || (m.anchor && path.includes(m.anchor))) return;
    m.close();
  },

  render() {
    const body = this.root.querySelector('.body');
    body.replaceChildren();
    for (const g of TF.quickGroups()) {
      body.append(TF.el('h2', { text: g.heading }), TF.el('div', { class: 'grid' }, g.fields.map((f) => {
        const id = `unyq-${f.key}`;
        return TF.el('div', { class: f.type === 'select' ? 'row wide' : 'row', 'data-key': f.key, title: f.desc || null }, [
          TF.el('label', { for: id, text: f.label }),
          TF.panel.renderControl(f, id),
        ]);
      })));
    }
  },

  /** Re-render after a settings change (this menu, another tab or the dialog), keeping focus and scroll. */
  refresh() {
    const root = this.root;
    const body = root.querySelector('.body');
    const scroll = body.scrollTop;
    const active = root.activeElement;
    const row = active && active.closest ? active.closest('[data-key]') : null;
    const value = active && active.dataset ? active.dataset.value : '';
    root.querySelector('.quick').dataset.theme = TF.panelThemeFor(TF.settings.panelTheme);
    this.render();
    body.scrollTop = scroll;
    if (!row) return;
    const target = root.querySelector(`[data-key="${row.dataset.key}"] ${value ? `[data-value="${value}"]` : 'input'}`);
    if (target) target.focus();
  },

  init() {
    TF.onSettings(() => { if (this.isOpen()) this.refresh(); });
  },
};

/* main.js: entry point. */

TF.main = function main() {
  // Each step is isolated: one failing module must not leave the rest of the page unconfigured.
  const steps = [
    () => TF.applyLayout(), // document-start: apply CSS before first paint to avoid a flash of the default layout
    () => TF.onSettings(() => TF.applyLayout()),
    // YouTube can drop or re-parent nodes in <head> while booting; re-apply (idempotent) after each navigation.
    () => TF.onNavigate(() => TF.applyLayout()),
    () => TF.watchStorage(),
    () => TF.features.init(),
    () => TF.liveDvr.init(),
    () => TF.panel.init(),
    () => TF.quickMenu.init(),
  ];
  for (const step of steps) {
    try { step(); } catch (e) { console.error('[UnYouTube]', e); }
  }
};

if (!TF.TEST) TF.main();

})();
