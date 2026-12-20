/* layout.js: builds the layout stylesheet from settings. Pure CSS, applied on top of the current YouTube UI. */

TF.LAYOUT_RULES = {
  hideShorts: `
    ytd-reel-shelf-renderer, ytd-rich-shelf-renderer[is-shorts],
    ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
    ytd-guide-entry-renderer:has(a[title="Shorts"]),
    ytd-mini-guide-entry-renderer[aria-label="Shorts"],
    ytd-video-renderer:has(a[href^="/shorts/"]),
    grid-shelf-view-model:has(ytm-shorts-lockup-view-model),
    yt-tab-shape[tab-title="Shorts"] { display: none !important; }`,
  hideComments: `ytd-comments#comments { display: none !important; }`,
  hideRelated: `#secondary #related, ytd-watch-next-secondary-results-renderer { display: none !important; }`,
  hideEndCards: `.ytp-ce-element, .ytp-cards-teaser, .ytp-endscreen-content { display: none !important; }`,
  disableAmbientMode: `#cinematics, #cinematics-container { display: none !important; }`,
  squareCorners: `
    ytd-thumbnail, ytd-thumbnail #thumbnail, yt-image img, .yt-core-image,
    ytd-player, #ytd-player, .html5-video-player, #movie_player, yt-thumbnail-view-model,
    .yt-spec-button-shape-next, .ytSpecButtonShapeNextHost, tp-yt-paper-dialog,
    ytd-rich-item-renderer, #chips yt-chip-cloud-chip-renderer { border-radius: 0 !important; }`,
  squareAvatars: `
    #avatar img, yt-img-shadow#avatar, #author-thumbnail img, yt-avatar-shape img,
    .yt-spec-avatar-shape__image, .yt-spec-avatar-shape { border-radius: 2px !important; }`,
  compactMasthead: `
    #masthead-container, ytd-masthead { --ytd-masthead-height: 48px; }
    ytd-masthead #container.ytd-masthead { height: 48px !important; }
    ytd-app { --ytd-toolbar-height: 48px !important; }`,
};

/** Build the full CSS text for a settings object. Pure function (unit-tested). */
TF.buildLayoutCss = function buildLayoutCss(s) {
  const parts = [];
  for (const [key, css] of Object.entries(TF.LAYOUT_RULES)) {
    if (s[key]) parts.push(`/* ${key} */${css}`);
  }
  if (s.videosPerRow > 0) {
    parts.push(`/* videosPerRow */
    ytd-rich-grid-renderer { --ytd-rich-grid-items-per-row: ${s.videosPerRow} !important; }
    ytd-rich-grid-row #contents.ytd-rich-grid-row { display: contents !important; }
    ytd-rich-grid-renderer #contents.ytd-rich-grid-renderer {
      display: grid !important;
      grid-template-columns: repeat(${s.videosPerRow}, minmax(0, 1fr));
    }
    ytd-rich-item-renderer[rendered-from-rich-grid] { width: auto !important; margin-inline: 8px !important; }`);
  }
  if (s.accentColor) {
    parts.push(`/* accentColor */
    .ytp-play-progress, .ytp-swatch-background-color, .ytp-scrubber-button,
    #progress.ytd-thumbnail-overlay-resume-playback-renderer,
    .ytThumbnailOverlayProgressBarHostWatchedProgressBarSegment { background: ${s.accentColor} !important; }
    .ytp-volume-slider-handle, .ytp-volume-slider-handle::before { background: ${s.accentColor} !important; }`);
  }
  return parts.join('\n');
};

TF.applyLayout = () => TF.injectStyle('unyoutube-layout', TF.buildLayoutCss(TF.settings));
