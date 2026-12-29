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

/**
 * ReRoute Web offers the same Shorts and Home redirects. The first script to redirect a page leaves a note in
 * the tab's sessionStorage, and the other then does not navigate again. Both scripts share this key and format.
 * The note only counts for this page load and target. Returns false when another script is already on it.
 */
TF.claimRedirect = function claimRedirect(path) {
  try {
    const target = new URL(path, location.href).href;
    const page = performance.timeOrigin;
    const last = JSON.parse(sessionStorage.getItem('userscripts:redirect'));
    if (last && last.target === target && last.page === page && Date.now() - last.at < 1500) return false;
    sessionStorage.setItem('userscripts:redirect', JSON.stringify({ target, page, at: Date.now() }));
  } catch (_) { /* no sessionStorage: both scripts may navigate, to the same page */ }
  return true;
};

TF.features = {
  /** Video id we already applied per-video defaults (theater) to, so user changes stick within a video. */
  appliedFor: '',

  redirect() {
    const target = TF.redirectFor(location.pathname, location.search, TF.settings);
    if (target && TF.claimRedirect(target)) location.replace(target);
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
    if (TF.claimRedirect(target)) location.assign(target);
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

  /** True once the list was expanded on this page load, so a user who collapses it keeps it collapsed. */
  subsExpanded: false,
  subsTimer: 0,

  /** Expand the Subscriptions list in the sidebar ("Show N more"). Returns true when there is nothing left to do. */
  expandSubscriptions() {
    if (!TF.settings.expandSubscriptions || this.subsExpanded) return true;
    for (const list of document.querySelectorAll('ytd-guide-collapsible-entry-renderer')) {
      const section = list.closest('ytd-guide-collapsible-section-entry-renderer') || list.closest('ytd-guide-section-renderer');
      if (!section || !section.querySelector('a[href^="/@"], a[href^="/channel/"]')) continue;
      const expander = list.querySelector('#expander-item');
      if (!expander) continue;
      if (!list.hasAttribute('expanded')) expander.click();
      this.subsExpanded = true;
      return true;
    }
    return false;
  },

  /** YouTube fills the sidebar some time after navigation, or when it is first opened: retry for 10 seconds. */
  watchSubscriptions() {
    clearInterval(this.subsTimer);
    if (this.expandSubscriptions()) return;
    let tries = 0;
    this.subsTimer = setInterval(() => { if (this.expandSubscriptions() || ++tries > 20) clearInterval(this.subsTimer); }, 500);
  },

  init() {
    if (this.redirect()) return;
    document.addEventListener('click', (e) => this.onClick(e), true);
    document.addEventListener('click', (e) => this.onShortsClick(e), true);
    for (const type of ['pointerdown', 'keydown']) document.addEventListener(type, () => { this.lastInput = Date.now(); }, true);
    setInterval(() => this.idleTick(), 10000);
    TF.onNavigate(() => { if (this.redirect()) return; this.syncLogoHref(); this.onVideo(); this.watchSubscriptions(); });
    document.addEventListener('loadedmetadata', () => this.onVideo(), true);
    // The guide is rendered lazily when first opened.
    document.addEventListener('click', (e) => {
      if (e.target instanceof Element && e.target.closest('#guide-button')) this.watchSubscriptions();
    }, true);
    TF.onSettings((_s, changed) => {
      this.syncLogoHref();
      // Only a change to these options may touch the current video: the user may have left theater mode on purpose.
      if (changed('theaterByDefault')) this.appliedFor = '';
      if (changed('disableAutoplay')) this.autoplayFor = '';
      if (changed('theaterByDefault', 'disableAutoplay', 'loopByDefault')) this.onVideo();
      if (changed('expandSubscriptions')) { this.subsExpanded = false; this.watchSubscriptions(); }
    });
  },
};
