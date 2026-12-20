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
