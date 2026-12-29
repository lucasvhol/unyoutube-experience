/* settings-panel.js: the settings popover (gear in YouTube's top bar, a shortcut, or the userscript menu).
 *
 * One compact popover with three levels: quick toggles (everyday Hide options + `quick: true` fields) -> "All settings"
 * category list -> one category's options, with a back button. Search covers every setting from any level.
 * Rendered inside a shadow root so YouTube's CSS can't restyle it and ours can't leak out.
 * Changes apply instantly; there is no Save button.
 */

/**
 * Menu entries in display order. `quick: false` keeps a Hide option out of the quick view (All settings and search still
 * have it); `quick: true` adds a field from another section to the quick view's Behavior group.
 */

TF.SETTINGS_SCHEMA = [
  { section: 'Hide', icon: 'hide' },
  { heading: 'Hide in feeds and search' },
  { key: 'hideHomeFeed', label: 'Home feed', desc: 'Home shows an empty page instead of recommendations' },
  { key: 'hideShorts', label: 'Shorts', desc: 'Shelves, sidebar entry and search results' },
  { key: 'hideMixes', label: 'Mixes', desc: 'Auto-generated "Mix" playlists in feeds and related' },
  { key: 'hideSearchRecs', label: 'Recommendations in search results', desc: '"People also watched", "For you" and similar rows' },
  { heading: 'Hide on watch page' },
  { key: 'hideSidebar', label: 'Whole right sidebar', desc: 'Related videos, playlist and chat' },
  { key: 'hideRelated', label: 'Related videos' },
  { key: 'hideLiveChat', label: 'Live chat' },
  { key: 'hidePlaylist', label: 'Playlist panel' },
  { key: 'hideComments', label: 'Comments' },
  { key: 'hideEndCards', label: 'End screen and info cards' },
  { key: 'hideVideoInfo', label: 'Everything below the player', desc: 'Title, channel, buttons and description' },
  { key: 'disableAmbientMode', label: 'Ambient mode glow' },
  { key: 'hideChannelRow', label: 'Channel and Subscribe row', quick: false },
  { key: 'hideActions', label: 'Like, Share and Save buttons', quick: false },
  { key: 'hideDescription', label: 'Description', quick: false },
  { key: 'hideMerch', label: 'Merch, tickets and offers', quick: false },
  { key: 'hideFundraiser', label: 'Fundraisers', quick: false },
  { key: 'hideFullscreenGrid', label: 'More videos in fullscreen', desc: 'The grid that slides up from the bottom', quick: false },
  { heading: 'Hide in top bar and sidebar' },
  { key: 'hideTopBar', label: 'Whole top bar', desc: 'The keyboard shortcut still opens this menu' },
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
  { key: 'videosPerRow', label: 'Videos per row', desc: 'Home, Subscriptions and channel pages', type: 'range', zeroLabel: 'Auto' },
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
  { section: 'Playback', icon: 'speed' },
  { key: 'defaultSpeed', label: 'Default speed', desc: 'Not applied to live streams', type: 'dropdown',
    options: [['default', 'YouTube default'], ...TF.ENUMS.defaultSpeed.slice(1).map((v) => [v, `${v}x`])] },
  { key: 'defaultQuality', label: 'Preferred quality', desc: 'Or the best one below it', type: 'dropdown',
    options: [['default', 'YouTube default'], ...TF.QUALITIES] },
  { key: 'speedButtons', label: 'Speed buttons in the player' },
  { key: 'channelSpeedMemory', label: 'Remember speed per channel', desc: 'Saves the speed you pick and reuses it on that channel' },
  { key: 'channelSpeeds', label: 'Channel speeds', desc: 'Filled in automatically. Delete a line to forget it.', type: 'text' },
  { section: 'Filters', icon: 'filter' },
  { key: 'watchedVideos', label: 'Watched videos', desc: 'Not applied to search, history or playlists', type: 'select',
    options: [['off', 'Show'], ['dim', 'Dim'], ['hide', 'Hide']] },
  { key: 'watchedThreshold', label: 'Counts as watched from', type: 'range', step: 5, unit: '%' },
  { heading: 'Subscriptions feed' },
  { key: 'hideSubsLive', label: 'Hide live streams' },
  { key: 'hideSubsUpcoming', label: 'Hide upcoming videos' },
  { key: 'hideSubsPast', label: 'Hide past streams' },
  { heading: 'Blocked videos' },
  { key: 'blockedChannels', label: 'Channels', desc: 'One per line: @handle, channel link or exact name', type: 'text' },
  { key: 'blockedKeywords', label: 'Words in the title', desc: 'One per line, or a /regular expression/', type: 'text' },
  { section: 'Livestreams', icon: 'live' },
  { key: 'liveDvr', label: 'Rewind controls', desc: 'Skip and jump-to-live buttons in the player (DVR)' },
  { key: 'liveSkipSeconds', label: 'Short skip', type: 'range', unit: 's', max: 60 },
  { key: 'liveLongSkipSeconds', label: 'Long skip', type: 'range', unit: 's', step: 5, min: 5, max: 600 },
  { key: 'liveEdgeMarginSeconds', label: 'Snap to live within', type: 'range', unit: 's' },
  { section: 'Shortcuts', icon: 'keyboard' },
  { key: 'shortcutMenu', label: 'Open this menu', type: 'key' },
  { key: 'shortcutRewind', label: 'Live: long skip back', type: 'key' },
  { key: 'shortcutForward', label: 'Live: long skip forward', type: 'key' },
  { key: 'shortcutGoLive', label: 'Live: jump to live', type: 'key' },
  { key: 'shortcutSlower', label: 'Slower', type: 'key' },
  { key: 'shortcutFaster', label: 'Faster', type: 'key' },
  { key: 'shortcutSpeedReset', label: 'Reset speed', type: 'key' },
  { section: 'Menu', icon: 'menu' },
  { key: 'menuLanguage', label: 'Menu language', type: 'select', options: [['auto', 'Auto'], ['en', 'English'], ['pt', 'Português']] },
  { key: 'panelTheme', label: 'Menu theme', type: 'select', options: [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']] },
  { key: 'mastheadButton', label: 'Gear button in the top bar', desc: 'The keyboard shortcut always opens this menu' },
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
  speed: [['path', { d: 'M4 17a9 9 0 1 1 16 0' }], ['path', { d: 'M12 14l4-5' }], ['circle', { cx: '12', cy: '14', r: '1.2' }]],
  filter: [['path', { d: 'M4 5h16l-6.2 7.2V19l-3.6-2v-4.8z' }]],
  keyboard: [['rect', { x: '2', y: '6', width: '20', height: '12', rx: '2' }], ['path', { d: 'M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10' }]],
  backup: [['path', { d: 'M12 3v11M8 10l4 4 4-4M4 17v3h16v-3' }]],
  close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
  back: [['path', { d: 'M15 5l-7 7 7 7' }]],
  chevron: [['path', { d: 'M9 5l7 7-7 7' }]],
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


/** Quick view groups: [{ heading, fields, hides }]: everyday Hide options, then fields marked `quick: true`. Pure (unit-tested). */
TF.quickGroups = function quickGroups() {
  const groups = [];
  for (const s of TF.schemaSections()) {
    if (s.section === 'Hide') groups.push(...s.groups.map((g) => ({ heading: g.heading || 'Hide', fields: g.fields.filter((f) => f.quick !== false), hides: true })));
  }
  const extra = TF.SETTINGS_SCHEMA.filter((f) => f.quick);
  if (extra.length) groups.push({ heading: 'Behavior', fields: extra, hides: false });
  return groups;
};

/** "3 hidden" for a group title: its switches that are on. '' at zero. */
TF.hiddenCount = function hiddenCount(fields, s = TF.settings) {
  const n = fields.filter((f) => s[f.key]).length;
  return n ? TF.t(n === 1 ? '1 hidden' : '{n} hidden').replace('{n}', String(n)) : '';
};

/** Why an option is grayed out, or '' when it can be changed. */
TF.coveredNote = function coveredNote(key, s = TF.settings) {
  const by = TF.COVERED_BY[key];
  if (!by || !s[by]) return '';
  return `${TF.t('Already hidden by')} "${TF.t(TF.SETTINGS_SCHEMA.find((f) => f.key === by).label)}"`;
};

TF.PANEL_CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  ${TF.themeCss('.panel')}
  .panel {
    position: fixed; top: 56px; right: 16px; z-index: 2147483000; width: min(600px, calc(100vw - 32px));
    max-height: calc(100vh - 72px); display: flex; flex-direction: column; overflow: hidden;
    background: var(--bg); color: var(--fg); border: 1px solid var(--line); border-radius: 14px; box-shadow: var(--shadow);
    font: 13px/1.4 Roboto, "Segoe UI", system-ui, -apple-system, Arial, sans-serif; animation: pop .1s ease-out;
  }
  @keyframes pop { from { opacity: 0; transform: translateY(-4px); } }
  header { display: flex; align-items: center; gap: 8px; padding: 8px; border-bottom: 1px solid var(--line); }
  .logo { width: 22px; height: 22px; flex: none; margin-left: 6px; user-select: none; }
  h1 { font-size: 14px; font-weight: 600; margin: 0 4px 0 0; white-space: nowrap; }
  .search { flex: 1; min-width: 60px; height: 30px; padding: 0 12px; border-radius: 15px; border: 1px solid var(--line);
    background: var(--bg2); color: var(--fg); font: inherit; }
  .search::placeholder { color: var(--fg2); }
  .btn { border: 1px solid var(--line); background: var(--bg2); color: var(--fg); font: inherit; padding: 5px 12px;
    border-radius: 15px; cursor: pointer; white-space: nowrap; }
  .btn:hover { background: var(--bg3); }
  .icon-btn { width: 30px; height: 30px; flex: none; border-radius: 50%; border: 0; background: transparent; color: var(--fg2);
    cursor: pointer; display: grid; place-items: center; }
  .icon-btn:hover { background: var(--bg3); color: var(--fg); }
  svg { display: block; }
  main { overflow-y: auto; padding: 2px 14px 12px; }
  h2 { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--fg2); margin: 12px 0 2px; }
  .count { margin-left: 6px; color: var(--fg); text-transform: none; letter-spacing: 0; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 18px; }
  .grid .row { padding: 4px 0; min-height: 30px; border: 0; }
  .grid .row.wide { grid-column: 1 / -1; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 8px 0; border-bottom: 1px solid var(--line); }
  .list .row:last-child { border-bottom: 0; }
  .label { display: flex; flex-direction: column; min-width: 0; cursor: pointer; }
  .desc { color: var(--fg2); font-size: 12px; }
  .row.covered .label { color: var(--fg2); cursor: default; }
  .row.covered .switch { opacity: .45; cursor: default; }
  .empty { color: var(--fg2); padding: 20px 0; text-align: center; }
  .cats { display: flex; flex-direction: column; gap: 2px; margin-top: 8px; }
  .cat { display: flex; align-items: center; gap: 12px; width: 100%; padding: 9px 10px; border: 0; border-radius: 10px;
    background: transparent; color: var(--fg); font: inherit; text-align: left; cursor: pointer; }
  .cat:hover { background: var(--bg2); }
  .cat .ico { width: 32px; height: 32px; flex: none; border-radius: 8px; display: grid; place-items: center; background: var(--bg2); color: var(--accent); }
  .cat .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .cat .txt span { color: var(--fg2); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cat .chev { color: var(--fg2); flex: none; }
  ${TF.CONTROLS_CSS}
  .grid .switch { width: 32px; height: 18px; border-radius: 9px; }
  .grid .switch::after { width: 12px; height: 12px; }
  .grid .switch:checked::after { transform: translateX(14px); }
  .seg button { font-size: 12px; padding: 4px 9px; }
  .range { display: flex; align-items: center; gap: 8px; flex: none; }
  .range input { width: 140px; accent-color: var(--accent); }
  .range output { min-width: 40px; text-align: right; font-variant-numeric: tabular-nums; color: var(--fg2); }
  .color { display: flex; align-items: center; gap: 10px; flex: none; }
  .color input[type="color"] { width: 30px; height: 24px; padding: 0; border: 1px solid var(--line); border-radius: 6px; background: none; cursor: pointer; }
  .color input[type="color"]:disabled { opacity: .35; cursor: default; }
  .presets { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 8px; margin-top: 8px; }
  .preset { text-align: left; border: 1px solid var(--line); background: var(--bg2); color: var(--fg); border-radius: 10px;
    padding: 10px 12px; font: inherit; cursor: pointer; }
  .preset:hover { border-color: var(--fg2); }
  .preset b { display: block; margin-bottom: 2px; }
  .preset span { color: var(--fg2); font-size: 12px; }
  .preset[aria-pressed="true"] { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
  .row.stack { flex-direction: column; align-items: stretch; gap: 6px; }
  textarea, .name { width: 100%; padding: 7px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg2);
    color: var(--fg); font: inherit; }
  textarea { min-height: 74px; resize: vertical; font-family: ui-monospace, Consolas, monospace; font-size: 12px; }
  .dd { flex: none; padding: 5px 8px; border: 1px solid var(--line); border-radius: 8px; background: var(--bg3); color: var(--fg); font: inherit; }
  .key { min-width: 110px; }
  .key.rec { border-color: var(--accent); color: var(--accent); }
  .actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  .actions .name { flex: 1; width: auto; min-width: 120px; }
  .saved { display: flex; align-items: center; gap: 8px; }
  .saved .preset { flex: 1; }
  .status { min-height: 18px; margin: 8px 0 0; color: var(--fg2); }
  footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  @media (max-width: 520px) { .grid { grid-template-columns: 1fr; } h1 { display: none; } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
`;

/** Own colors, keyed to html[dark]: YouTube's color variables get renamed, which once left a black gear on a black bar. */
TF.GEAR_CSS = `
  #unyt-gear { width: 40px; height: 40px; flex: none; margin-right: 8px; padding: 0; border: 0; border-radius: 50%;
    background: transparent; color: #0f0f0f; cursor: pointer; display: inline-grid; place-items: center; }
  html[dark] #unyt-gear { color: #f1f1f1; }
  #unyt-gear:hover { background: rgba(128, 128, 128, .2); }
`;

TF.panel = {
  host: null,
  /** 'quick' (toggles), 'all' (category list), 'Presets', or a schema section name. */
  view: 'quick',
  query: '',
  anchor: null,
  returnFocus: null,
  /** True while a text field saves itself. */
  quiet: false,
  gearParent: null,
  gearObserver: null,

  isOpen() { return !!(this.host && this.host.isConnected); },

  /** Shadow root of the open panel (tests use this too). */
  get root() { return this.host ? this.host.shadowRoot : null; },

  /** anchor: the element that opened the panel (gear); clicks on it toggle instead of counting as "outside". */
  open(anchor = null) {
    if (this.isOpen()) return;
    this.anchor = anchor;
    this.returnFocus = document.activeElement;
    this.view = 'quick';
    this.query = '';
    this.host = TF.el('div', { id: 'unyt-settings-host' });
    const root = this.host.attachShadow({ mode: 'open' });
    root.append(TF.el('style', { text: TF.PANEL_CSS }));
    const panel = TF.el('div', {
      class: 'panel', role: 'dialog', 'aria-labelledby': 'unyt-title', 'data-theme': TF.panelThemeFor(TF.settings.panelTheme),
    }, [TF.el('header'), TF.el('main')]);
    // Keep YouTube's global hotkeys (k, j, l, f, /...) from firing while the panel has focus.
    for (const type of ['keydown', 'keypress', 'keyup']) {
      panel.addEventListener(type, (e) => {
        if (type === 'keydown') this.onKey(e);
        e.stopPropagation();
      });
    }
    root.append(panel);
    (document.body || document.documentElement).append(this.host);
    this.render();
    document.addEventListener('pointerdown', this.onOutside, true);
    root.querySelector('.search').focus();
  },

  /** Save a text field that is still being edited; removing it from the page would drop the text. */
  commitText() {
    const active = this.root && this.root.activeElement;
    if (active && active.tagName === 'TEXTAREA') active.blur();
  },

  close() {
    if (!this.isOpen()) return;
    this.commitText();
    document.removeEventListener('pointerdown', this.onOutside, true);
    TF.shortcuts.recording = false;
    this.host.remove();
    this.host = null;
    if (this.returnFocus && this.returnFocus.isConnected && typeof this.returnFocus.focus === 'function') this.returnFocus.focus();
  },

  toggle(anchor = null) { if (this.isOpen()) this.close(); else this.open(anchor); },

  /** Arrow function so it can be added and removed as a listener. */
  onOutside: (e) => {
    const p = TF.panel;
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
    if (path.includes(p.host) || (p.anchor && path.includes(p.anchor))) return;
    p.close();
  },

  /** One step up: search -> view, category -> All settings -> quick toggles. Returns false at the top. */
  back() {
    if (this.query) this.setQuery('');
    else if (this.view === 'quick') return false;
    else this.go(this.view === 'all' ? 'quick' : 'all');
    return true;
  },

  go(view) {
    this.commitText();
    this.view = view;
    this.query = '';
    this.render();
    const main = this.root.querySelector('main');
    main.scrollTop = 0;
    const first = main.querySelector('button, input');
    (first || this.root.querySelector('.search')).focus();
  },

  setQuery(q) {
    this.query = q.trim().toLowerCase();
    const search = this.root.querySelector('.search');
    if (search && !q) search.value = '';
    this.renderMain();
  },

  onKey(e) {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    if (!this.back()) this.close();
  },

  title() {
    if (this.view === 'quick') return 'UnYouTube';
    return TF.t(this.view === 'all' ? 'All settings' : this.view);
  },

  render() {
    const header = this.root.querySelector('header');
    const top = this.view === 'quick';
    const search = TF.el('input', {
      class: 'search', type: 'search', placeholder: TF.t('Search settings'), 'aria-label': TF.t('Search settings'), value: this.query,
      oninput: (e) => this.setQuery(e.target.value),
    });
    header.replaceChildren(...[
      top ? (TF.ICON_URL ? TF.el('img', { class: 'logo', src: TF.ICON_URL, alt: '', width: '22', height: '22', draggable: 'false' }) : null)
        : TF.el('button', { class: 'icon-btn', title: `${TF.t('Back')} (Esc)`, 'aria-label': TF.t('Back'), 'data-action': 'back', onclick: () => this.back() }, [TF.icon('back', 18)]),
      TF.el('h1', { id: 'unyt-title', text: this.title() }),
      search,
      top ? TF.el('button', { class: 'btn', text: TF.t('All settings'), 'data-action': 'all-settings', onclick: () => this.go('all') }) : null,
      TF.el('button', { class: 'icon-btn', title: TF.t('Close'), 'aria-label': TF.t('Close'), onclick: () => this.close() }, [TF.icon('close', 16)]),
    ].filter(Boolean));
    this.renderMain();
  },

  matches(f, section = '') {
    const q = this.query;
    if (!q) return true;
    const words = [section, f.label, f.desc || '', ...(f.options || []).map(([, text]) => text)];
    // English always matches too, so names from the README work in any menu language.
    return `${words.join(' ')} ${words.map(TF.t).join(' ')}`.toLowerCase().includes(q);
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
        main.append(TF.el('h2', { text: TF.t(s.section) }), TF.el('div', { class: 'list' }, fields.map((f) => this.renderField(f))));
      }
      if (!found) main.append(TF.el('p', { class: 'empty', text: `${TF.t('No settings match')} \u201C${this.query}\u201D` }));
      return;
    }
    if (this.view === 'quick') main.append(...this.renderQuick());
    else if (this.view === 'all') main.append(this.renderCategories());
    else if (this.view === 'Presets') main.append(...this.renderPresets());
    else if (this.view === 'Backup') main.append(...this.renderBackup());
    else main.append(...this.renderSection(this.view));
  },

  renderQuick() {
    return TF.quickGroups().flatMap((g, i) => {
      const count = g.hides ? TF.hiddenCount(g.fields) : '';
      const title = TF.el('h2', { id: `unyt-group-${i}` }, [TF.t(g.heading), count ? ' ' : null, count ? TF.el('span', { class: 'count', text: count }) : null]);
      return [title, TF.el('div', { class: 'grid', role: 'group', 'aria-labelledby': title.id }, g.fields.map((f) => {
        const id = `unyt-${f.key}`;
        const covered = TF.coveredNote(f.key);
        return TF.el('div', {
          class: `row${f.type === 'select' ? ' wide' : ''}${covered ? ' covered' : ''}`, 'data-key': f.key, title: covered || (f.desc ? TF.t(f.desc) : null),
        }, [
          TF.el('label', { class: 'label', for: id, text: TF.t(f.label) }),
          this.renderControl(f, id),
        ]);
      }))];
    });
  },

  /** Category list: Presets first, then every schema section with a preview of what it holds. */
  renderCategories() {
    const cats = [{ name: 'Presets', icon: 'presets', hint: Object.values(TF.PRESETS).map((p) => TF.t(p.label)).join(', ') },
      ...TF.schemaSections().map((s) => ({ name: s.section, icon: s.icon, hint: s.fields.map((f) => TF.t(f.label)).join(', ') })),
      { name: 'Backup', icon: 'backup', hint: TF.t('Export and import your settings') }];
    return TF.el('nav', { class: 'cats', 'aria-label': TF.t('Categories') }, cats.map((c) => TF.el('button', {
      class: 'cat', 'data-cat': c.name, onclick: () => this.go(c.name),
    }, [
      TF.el('span', { class: 'ico', 'aria-hidden': 'true' }, [TF.icon(c.icon, 18)]),
      TF.el('span', { class: 'txt' }, [TF.el('b', { text: TF.t(c.name) }), TF.el('span', { text: c.hint })]),
      TF.el('span', { class: 'chev', 'aria-hidden': 'true' }, [TF.icon('chevron', 16)]),
    ])));
  },

  renderSection(name) {
    const s = TF.schemaSections().find((x) => x.section === name);
    if (!s) return [];
    const out = [];
    for (const g of s.groups) {
      if (g.heading) out.push(TF.el('h2', { text: TF.t(g.heading) }));
      out.push(TF.el('div', { class: 'list' }, g.fields.map((f) => this.renderField(f))));
    }
    out.push(TF.el('footer', {}, [TF.el('button', {
      class: 'btn', text: `${TF.t('Reset')}: ${TF.t(s.section)}`, 'data-action': 'reset-section',
      onclick: () => TF.saveSettings(Object.fromEntries(s.fields.map((f) => [f.key, TF.DEFAULTS[f.key]]))),
    })]));
    return out;
  },

  renderPresets() {
    const active = TF.activePreset(TF.settings);
    return [
      TF.el('p', { class: 'desc', text: TF.t('One click sets the look. What you hide, redirects, watch-page defaults and live settings stay as they are.') }),
      TF.el('div', { class: 'presets' }, Object.entries(TF.PRESETS).map(([name, p]) => TF.el('button', {
        class: 'preset', 'aria-pressed': String(name === active), 'data-preset': name,
        onclick: () => TF.saveSettings(TF.presetSettings(name, TF.settings)),
      }, [TF.el('b', { text: TF.t(p.label) }), TF.el('span', { text: TF.t(p.desc || '') })]))),
      TF.el('h2', { text: TF.t('My presets') }),
      TF.el('p', { class: 'desc', text: TF.t('Saves every setting except your blocked lists and channel speeds.') }),
      ...TF.userPresets.list().map((p) => TF.el('div', { class: 'saved', 'data-user-preset': p.name }, [
        TF.el('button', { class: 'preset', 'aria-pressed': String(TF.userPresets.isActive(p)), onclick: () => { TF.userPresets.load(p.name); this.renderMain(); } },
          [TF.el('b', { text: p.name })]),
        TF.el('button', { class: 'icon-btn', title: TF.t('Delete'), 'aria-label': `${TF.t('Delete')} ${p.name}`,
          onclick: () => { TF.userPresets.remove(p.name); this.renderMain(); } }, [TF.icon('close', 16)]),
      ])),
      this.renderPresetForm(),
      TF.el('footer', {}, [TF.el('button', {
        class: 'btn', text: TF.t('Reset everything'), 'data-action': 'reset-all',
        onclick: () => TF.saveSettings({ ...TF.DEFAULTS }),
      })]),
    ];
  },

  renderPresetForm() {
    const name = TF.el('input', { class: 'name', type: 'text', maxlength: '40', placeholder: TF.t('Preset name'), 'aria-label': TF.t('Preset name') });
    return TF.el('form', { class: 'actions', onsubmit: (e) => {
      e.preventDefault();
      if (!name.value.trim()) return;
      TF.userPresets.save(name.value);
      this.renderMain();
    } }, [name, TF.el('button', { class: 'btn', type: 'submit', text: TF.t('Save current settings'), 'data-action': 'save-preset' })]);
  },

  renderBackup() {
    const status = TF.el('p', { class: 'status', role: 'status' });
    const file = TF.el('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async (e) => {
      const picked = e.target.files[0];
      e.target.value = '';
      if (!picked) return;
      const ok = picked.size < 5e6 && TF.importData(await picked.text());
      if (this.isOpen() && this.view === 'Backup') this.root.querySelector('.status').textContent = TF.t(ok ? 'Settings imported.' : 'That is not an UnYouTube settings file. Nothing changed.');
    } });
    return [
      TF.el('p', { class: 'desc', text: TF.t('One file holds all your settings, blocked lists, channel speeds and presets. Importing replaces your current settings and adds the presets.') }),
      TF.el('div', { class: 'actions' }, [
        TF.el('button', { class: 'btn', text: TF.t('Export to a file'), 'data-action': 'export', onclick: () => {
          const url = URL.createObjectURL(new Blob([TF.exportData()], { type: 'application/json' }));
          TF.el('a', { href: url, download: 'unyoutube-settings.json' }).click();
          setTimeout(() => URL.revokeObjectURL(url), 10000);
        } }),
        TF.el('button', { class: 'btn', text: TF.t('Import from a file'), 'data-action': 'import', onclick: () => file.click() }),
        file,
      ]),
      status,
    ];
  },

  renderField(f) {
    const id = `unyt-${f.key}`;
    const covered = TF.coveredNote(f.key);
    const desc = covered || (f.desc ? TF.t(f.desc) : '');
    const label = TF.el('label', { class: 'label', for: id }, [TF.t(f.label), desc ? TF.el('span', { class: 'desc', text: desc }) : null]);
    return TF.el('div', { class: `row${f.type === 'text' ? ' stack' : ''}${covered ? ' covered' : ''}`, 'data-key': f.key }, [label, this.renderControl(f, id)]);
  },

  renderControl(f, id) {
    const s = TF.settings;
    const save = (v) => TF.saveSettings({ [f.key]: v });
    if (f.type === 'select') {
      return TF.el('div', { class: 'seg', role: 'radiogroup', 'aria-label': TF.t(f.label), id },
        f.options.map(([value, text]) => TF.el('button', {
          role: 'radio', 'aria-checked': String(s[f.key] === value), 'data-value': value, text: TF.t(text),
          onclick: () => save(value),
        })));
    }
    if (f.type === 'dropdown') {
      const select = TF.el('select', { class: 'dd', id, onchange: (e) => save(e.target.value) },
        f.options.map(([value, text]) => TF.el('option', { value, text: TF.t(text) })));
      select.value = s[f.key];
      return select;
    }
    if (f.type === 'text') {
      const area = TF.el('textarea', { id, rows: '4', spellcheck: 'false', onchange: (e) => {
        // Saving happens when the field loses focus, often because another control was pressed: re-rendering now would
        // remove that control before its click arrives.
        this.quiet = true;
        save(e.target.value);
        this.quiet = false;
      } });
      area.value = s[f.key];
      return area;
    }
    if (f.type === 'key') return this.renderKey(f, id);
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
        type: 'color', value: s[f.key] || '#ff0000', disabled: !on, 'aria-label': TF.t(f.label),
        onchange: (e) => save(e.target.value),
      });
      const sw = TF.el('input', {
        type: 'checkbox', class: 'switch', role: 'switch', id, checked: on,
        onchange: (e) => save(e.target.checked ? color.value : ''),
      });
      return TF.el('div', { class: 'color' }, [color, sw]);
    }
    return TF.el('input', {
      type: 'checkbox', class: 'switch', role: 'switch', id, checked: !!s[f.key], disabled: !!TF.coveredNote(f.key),
      onchange: (e) => save(e.target.checked),
    });
  },

  /** Button that records the next key press. Backspace or Delete turns the shortcut off, Esc cancels. */
  renderKey(f, id) {
    const text = () => TF.formatShortcut(TF.settings[f.key]) || TF.t('Off');
    const stop = () => { TF.shortcuts.recording = false; btn.classList.remove('rec'); btn.textContent = text(); };
    const btn = TF.el('button', {
      class: 'btn key', id, text: text(), title: TF.t('Click, then press the keys. Backspace turns it off.'),
      onclick: () => { TF.shortcuts.recording = true; btn.classList.add('rec'); btn.textContent = TF.t('Press keys...'); },
      onblur: stop,
      onkeydown: (e) => {
        if (!btn.classList.contains('rec')) return;
        e.preventDefault();
        e.stopPropagation();
        const plain = !e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey;
        if (plain && e.key === 'Escape') { stop(); return; }
        const combo = plain && /^(Backspace|Delete)$/.test(e.key) ? '' : TF.eventCombo(e);
        if (!combo && !/^(Backspace|Delete)$/.test(e.key)) return; // only a modifier so far
        TF.shortcuts.recording = false;
        TF.shortcuts.assign(f.key, combo);
        stop();
      },
    });
    return btn;
  },

  formatRange(f, v) {
    if (v === 0 && f.zeroLabel) return TF.t(f.zeroLabel);
    return `${v}${f.unit || ''}`;
  },

  /** Re-render after a settings change (here, another tab or a preset), keeping the view, focus and scroll. */
  refreshValues(changed) {
    if (this.quiet) return;
    const root = this.root;
    const main = root.querySelector('main');
    const scroll = main.scrollTop;
    const active = root.activeElement;
    const row = active && active.closest ? active.closest('[data-key]') : null;
    const ds = (active && active.dataset) || {};
    const inner = ds.value ? `[data-value="${ds.value}"]` : ds.preset ? `[data-preset="${ds.preset}"]`
      : ds.action ? `[data-action="${ds.action}"]` : null;
    root.querySelector('.panel').dataset.theme = TF.panelThemeFor(TF.settings.panelTheme);
    // Don't wipe text being typed when something else saves (another tab, a remembered channel speed).
    if (active && active.matches('textarea, .name')) return;
    if (changed && changed('menuLanguage')) this.render(); else this.renderMain();
    main.scrollTop = scroll;
    if (active && active.classList && active.classList.contains('search')) return; // header is not re-rendered
    let target = null;
    if (row) target = root.querySelector(`main [data-key="${row.dataset.key}"] ${inner || 'input, main [data-key="' + row.dataset.key + '"] :is(select, textarea, .key)'}`);
    else if (inner) target = root.querySelector(`main ${inner}`);
    if (target) (target.disabled ? root.querySelector('.search') : target).focus();
  },

  /** Gear button in YouTube's top bar, next to notifications. */
  syncMastheadButton() {
    const existing = document.getElementById('unyt-gear');
    if (!TF.settings.mastheadButton) { if (existing) existing.remove(); return; }
    if (existing) return;
    const buttons = document.querySelector('ytd-masthead #end #buttons');
    if (!buttons) return;
    // The gear goes next to #buttons, not into it: YouTube redraws the inside of #buttons and would drop it.
    // Should YouTube redraw the outer row as well, put the gear back (with a limit, so we never fight in a loop).
    const parent = buttons.parentElement;
    if (this.gearParent !== parent) {
      this.gearParent = parent;
      let restores = 0;
      if (this.gearObserver) this.gearObserver.disconnect();
      this.gearObserver = new MutationObserver(() => {
        if (!document.getElementById('unyt-gear') && ++restores <= 10) this.syncMastheadButton();
      });
      this.gearObserver.observe(parent, { childList: true });
    }
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    for (const [k, v] of [['viewBox', '0 0 24 24'], ['width', '24'], ['height', '24'], ['aria-hidden', 'true']]) svg.setAttribute(k, v);
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('fill', 'currentColor');
    path.setAttribute('d', 'M19.4 13a7.7 7.7 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.3 7.3 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.3 7.3 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.7 7.7 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.3 7.3 0 0 0 1.7 1L11 21h4l.4-2.9a7.3 7.3 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z');
    svg.append(path);
    const btn = TF.el('button', {
      id: 'unyt-gear', title: TF.t('UnYouTube settings'), 'aria-label': TF.t('UnYouTube settings'),
      'aria-haspopup': 'dialog',
      onclick: () => this.toggle(btn),
    }, [svg]);
    TF.injectStyle('unyoutube-gear', TF.GEAR_CSS);
    parent.insertBefore(btn, buttons);
  },

  init() {
    try {
      if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand('Settings', () => TF.panel.open());
    } catch (_) { /* manager without menu support */ }
    TF.onSettings((_s, changed) => { this.syncMastheadButton(); if (this.isOpen()) this.refreshValues(changed); });
    TF.onNavigate(() => this.syncMastheadButton());
    // On first load the masthead renders after our first navigation hook; retry for a few seconds.
    let tries = 0;
    const retry = setInterval(() => {
      this.syncMastheadButton();
      if (document.getElementById('unyt-gear') || !TF.settings.mastheadButton || ++tries > 20) clearInterval(retry);
    }, 500);
  },
};
