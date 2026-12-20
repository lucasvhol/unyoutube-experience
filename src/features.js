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
