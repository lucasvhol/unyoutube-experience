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
    ytd-search ytd-shelf-renderer, ytd-search ytd-horizontal-card-list-renderer:not(ytd-video-renderer *),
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
  hideFullscreenGrid: `.ytp-fullscreen-grid, .ytp-fullscreen-grid-expand-button { display: none !important; }`,
  hideNotifications: `ytd-notification-topbar-button-renderer { display: none !important; }`,
  hideSubscriptions: `
    ytd-guide-entry-renderer:has(a[href="/feed/subscriptions"]), ytd-mini-guide-entry-renderer:has(a[href="/feed/subscriptions"]),
    ytd-guide-section-renderer:has(#guide-section-title a[href="/feed/channels"]),
    ytd-guide-section-renderer:has(ytd-guide-entry-renderer a[href="/feed/channels"]):not(:has(a[href="/"])),
    ytd-guide-collapsible-section-entry-renderer:has(#header-entry a[href="/feed/subscriptions"]),
    ytd-browse[page-subtype="subscriptions"] #primary { display: none !important; }`,
  // The sidebar used to have an Explore section; since late 2026 those links sit in one shared section, so hide entries,
  // and only hide a whole section when it doesn't also hold Home.
  hideExplore: `
    ytd-guide-section-renderer:has(a[href="/gaming"], a[href="/feed/explore"], a[href^="/feed/trending"]):not(:has(a[href="/"])),
    :is(ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer):has(
      a[href^="/feed/trending"], a[href="/feed/explore"], a[href="/gaming"], a[href^="/feed/storefront"], a[href="/feed/charts"],
      a[href="/podcasts"], a[href="/playables"]),
    ytd-guide-collapsible-section-entry-renderer:has(a[href="/gaming"]) ytd-guide-entry-renderer:has(a[href^="/channel/"], a[href^="/@"]) { display: none !important; }`,
  hideMoreFromYouTube: `
    ytd-guide-section-renderer:has(a[href^="https://music.youtube.com"]):not(:has(a[href="/"])),
    ytd-guide-entry-renderer:has(
      a[href^="https://music.youtube.com"], a[href^="https://www.youtubekids.com"], a[href^="https://studio.youtube.com"],
      a[href^="https://tv.youtube.com"], a[href="/premium"], a[href="/labs"]) { display: none !important; }`,
  hideEndCards: `.ytp-ce-element, .ytp-cards-teaser, .ytp-endscreen-content { display: none !important; }`,
  disableAmbientMode: `#cinematics, #cinematics-container { display: none !important; }`,
  squareCorners: `
    ytd-thumbnail, ytd-thumbnail #thumbnail, yt-image img, .yt-core-image, yt-thumbnail-view-model,
    .yt-spec-button-shape-next, .ytSpecButtonShapeNextHost, tp-yt-paper-dialog, ytd-searchbox #container,
    .ytChipShapeChip, .shortsLockupViewModelHostThumbnailParentContainerRounded, .ytThumbnailViewModelHost,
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
  // Keep 0s: with a tiny value such as 0.01ms, inherited properties transition level by level and the page freezes.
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
    /* Once the sidebar was opened, YouTube shrinks it to icons instead of showing the mini guide. */
    ytd-app[mini-guide-visible] tp-yt-app-drawer#guide[persistent] { display: none !important; }
    ytd-app[mini-guide-visible] ytd-page-manager.ytd-app { margin-left: 0 !important; }`,
  classicSubscribe: `
    :is(#subscribe-button, yt-subscribe-button-view-model) :is(.ytSpecButtonShapeNextFilled, .yt-spec-button-shape-next--filled) {
      background: #cc0000 !important; color: #fff !important; border-radius: 2px !important; text-transform: none;
    }
    :is(#subscribe-button, yt-subscribe-button-view-model) :is(.ytSpecButtonShapeNextTonal, .yt-spec-button-shape-next--tonal) {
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
    ytd-rich-grid-renderer:not([is-shorts-grid]) { --ytd-rich-grid-items-per-row: ${v} !important; }` : ''),
  accentColor: (v) => (v ? `
    .ytp-play-progress, .ytp-swatch-background-color, .ytp-scrubber-button,
    #progress.ytd-thumbnail-overlay-resume-playback-renderer,
    .ytThumbnailOverlayProgressBarHostWatchedProgressBarSegment { background: ${v} !important; }
    .ytp-volume-slider-handle, .ytp-volume-slider-handle::before { background: ${v} !important; }` : ''),
  createButton: (v) => {
    const sel = 'ytd-masthead #end #buttons > ytd-button-renderer';
    if (v === 'hidden') return `${sel} { display: none !important; }`;
    if (v === 'icon') {
      return `${sel} :is(.ytSpecButtonShapeNextButtonTextContent, .yt-spec-button-shape-next__button-text-content) { display: none !important; }
      ${sel} :is(.ytSpecButtonShapeNextHost, .yt-spec-button-shape-next) { padding: 0 8px !important; }
      ${sel} :is(.ytSpecButtonShapeNextIcon, .yt-spec-button-shape-next__icon) { margin: 0 !important; }`;
    }
    return '';
  },
  relatedSize: (v) => {
    if (v === 'default') return '';
    const w = v === 'small' ? 120 : 220;
    return `
      #secondary ytd-compact-video-renderer ytd-thumbnail, #secondary ytd-compact-video-renderer #thumbnail { width: ${w}px !important; flex: none !important; }
      #secondary yt-lockup-view-model .ytLockupViewModelContentImage,
      #secondary yt-lockup-view-model .yt-lockup-view-model-wiz__content-image,
      #secondary yt-lockup-view-model .yt-lockup-view-model__content-image { width: ${w}px !important; flex: none !important; }`;
  },
};

/**
 * Hide options that a broader one already covers: { option: broader option }. The broader option applies their CSS too,
 * because in narrow windows YouTube moves these out of the right column to below the player. The menu grays them out.
 */
TF.COVERED_BY = Object.freeze({ hideRelated: 'hideSidebar', hideLiveChat: 'hideSidebar', hidePlaylist: 'hideSidebar' });

/** Build the full CSS text for a settings object. Pure function (unit-tested). */
TF.buildLayoutCss = function buildLayoutCss(s) {
  const parts = [];
  for (const [key, css] of Object.entries(TF.LAYOUT_RULES)) {
    if (s[key] || s[TF.COVERED_BY[key]]) parts.push(`/* ${key} */${css}`);
  }
  // With both groups of links gone, the sidebar's "More" section would be an empty header.
  if (s.hideExplore && s.hideMoreFromYouTube) {
    parts.push('ytd-guide-collapsible-section-entry-renderer:has(a[href^="https://music.youtube.com"]) { display: none !important; }');
  }
  for (const [key, rule] of Object.entries(TF.LAYOUT_VALUE_RULES)) {
    const css = rule(s[key]);
    if (css) parts.push(`/* ${key} */${css}`);
  }
  return parts.join('\n');
};

TF.applyLayout = () => TF.injectStyle('unyoutube-layout', TF.buildLayoutCss(TF.settings));
