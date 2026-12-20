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
