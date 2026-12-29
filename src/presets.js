/* presets.js: one-click bundles of layout settings. Approximations of an era's look, not recreations. */

/** Settings a preset never touches: what content you hide and how live rewind behaves are personal choices. */
TF.PRESET_KEEP = Object.freeze(['hideShorts', 'hideComments', 'hideRelated', 'liveDvr', 'liveSkipSeconds',
  'liveLongSkipSeconds', 'liveEdgeMarginSeconds', 'homeRedirect', 'logoTarget', 'loopByDefault', 'theaterByDefault',
  'panelTheme', 'mastheadButton', 'hideSearchRecs', 'shortsToWatch', 'preventIdle', 'disableAutoplay',
  'hideHomeFeed', 'hideMixes', 'hideSidebar', 'hideLiveChat', 'hidePlaylist', 'hideVideoInfo', 'hideChannelRow',
  'hideActions', 'hideDescription', 'hideMerch', 'hideFundraiser', 'hideTopBar', 'hideNotifications',
  'hideSubscriptions', 'hideExplore', 'hideMoreFromYouTube', 'hideFullscreenGrid', 'defaultSpeed', 'channelSpeedMemory',
  'channelSpeeds', 'speedButtons', 'defaultQuality', 'watchedVideos', 'watchedThreshold', 'hideSubsLive', 'hideSubsUpcoming',
  'hideSubsPast', 'blockedChannels', 'blockedKeywords', 'shortcutMenu', 'shortcutRewind', 'shortcutForward', 'shortcutGoLive',
  'shortcutSlower', 'shortcutFaster', 'shortcutSpeedReset', 'menuLanguage']);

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
