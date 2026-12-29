/* filters.js: hide or dim video cards by what they are (watched, live, channel, title), which CSS alone can't tell. */

/** Outer elements that stand for one video in feeds, search, related and channel pages. */
TF.CARD_SELECTOR = 'ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer, '
  + 'yt-lockup-view-model, ytm-shorts-lockup-view-model';

/** YouTube marks these only with translated text, so they work in English, Portuguese and Spanish. */
TF.UPCOMING_RE = /^(upcoming|premieres?|em breve|brevemente|estreia|próximamente|próximo|estreno)\b/i;
TF.STREAMED_RE = /^(streamed|transmitid[oa]|emitid[oa]|transmisión)\b/i;

/** "@Handle", "https://www.youtube.com/@Handle/videos", "/channel/UC..." or a name -> comparable form. */
TF.channelKey = function channelKey(text) {
  let s = String(text).trim();
  try { s = decodeURIComponent(s); } catch (_) { /* a stray % */ }
  const m = s.match(/^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com)?\/?(?:channel\/(UC[\w-]+)|(@[^/?#\s]+))(?:[/?#].*)?$/i);
  return (m ? m[1] || m[2] : s).toLowerCase();
};

/** Text settings -> { channels: Set, keywords: [test] }. Invalid /regex/ lines are ignored. Pure (unit-tested). */
TF.compileFilters = function compileFilters(s) {
  const lines = (text) => text.split('\n').map((l) => l.trim()).filter(Boolean);
  const keywords = [];
  for (const line of lines(s.blockedKeywords)) {
    const re = line.match(/^\/(.+)\/([imsu]*)$/);
    if (!re) { const low = line.toLowerCase(); keywords.push((t) => t.toLowerCase().includes(low)); continue; }
    try { const rx = new RegExp(re[1], re[2].includes('i') ? re[2] : `${re[2]}i`); keywords.push((t) => rx.test(t)); } catch (_) { /* skip */ }
  }
  return { channels: new Set(lines(s.blockedChannels).map(TF.channelKey)), keywords };
};

/** Read what the filters need from a card. */
TF.readCard = function readCard(card) {
  const text = (sel) => { const n = card.querySelector(sel); return n ? n.textContent.trim() : ''; };
  const meta = [...card.querySelectorAll('.ytContentMetadataViewModelMetadataText, #metadata-line > span')].map((n) => n.textContent.trim());
  const badges = [...card.querySelectorAll('badge-shape, ytd-thumbnail-overlay-time-status-renderer')];
  const channels = [];
  for (const a of card.querySelectorAll('a[href^="/@"], a[href^="/channel/"]')) channels.push(a.getAttribute('href'), a.textContent);
  // Related videos show the channel as plain text, first in the metadata.
  channels.push(text('ytd-channel-name #text'), text('.ytContentMetadataViewModelMetadataText'));
  const bar = card.querySelector('[class*="ProgressBarHostWatchedProgressBarSegment"], #progress.ytd-thumbnail-overlay-resume-playback-renderer');
  return {
    title: text('#video-title, .ytLockupMetadataViewModelTitle, h3'),
    channels: channels.map(TF.channelKey).filter(Boolean),
    watched: bar ? parseFloat(bar.style.width) || 0 : 0,
    live: badges.some((b) => b.classList.contains('ytBadgeShapeThumbnailLive') || b.getAttribute('overlay-style') === 'LIVE'),
    upcoming: badges.some((b) => b.getAttribute('overlay-style') === 'UPCOMING' || TF.UPCOMING_RE.test(b.textContent.trim())),
    past: meta.some((t) => TF.STREAMED_RE.test(t)),
  };
};

/** 'hide', 'dim' or '' for one card on a given page. Pure function (unit-tested). */
TF.cardVerdict = function cardVerdict(info, path, s, compiled) {
  if (/^\/(feed\/(history|you|playlists)|playlist)/.test(path)) return ''; // your own lists stay complete
  if (compiled.keywords.some((test) => test(info.title))) return 'hide';
  if (!/^\/(@|channel\/|c\/|user\/)/.test(path) && info.channels.some((c) => compiled.channels.has(c))) return 'hide';
  if (/^\/feed\/subscriptions/.test(path)
    && ((s.hideSubsLive && info.live) || (s.hideSubsUpcoming && info.upcoming) || (s.hideSubsPast && info.past))) return 'hide';
  if (s.watchedVideos !== 'off' && info.watched >= s.watchedThreshold && !/^\/results/.test(path)) return s.watchedVideos;
  return '';
};

TF.FILTER_CSS = `
  [data-unyt-filter="hide"] { display: none !important; }
  [data-unyt-filter="dim"] { opacity: .35; }
  [data-unyt-filter="dim"]:is(:hover, :focus-within) { opacity: 1; }
`;

TF.filters = {
  observer: null,
  timer: 0,
  compiled: null,

  active() {
    const s = TF.settings;
    return s.watchedVideos !== 'off' || s.hideSubsLive || s.hideSubsUpcoming || s.hideSubsPast
      || !!s.blockedChannels.trim() || !!s.blockedKeywords.trim();
  },

  run() {
    this.timer = 0;
    for (const card of document.querySelectorAll(TF.CARD_SELECTOR)) {
      if (card.parentElement && card.parentElement.closest(TF.CARD_SELECTOR)) continue; // judged with its outer card
      const verdict = TF.cardVerdict(TF.readCard(card), location.pathname, TF.settings, this.compiled);
      if ((card.dataset.unytFilter || '') === verdict) continue;
      if (verdict) card.dataset.unytFilter = verdict; else delete card.dataset.unytFilter;
    }
  },

  /** At most one pass per 200 ms, however many nodes YouTube adds. */
  schedule() { if (!this.timer) this.timer = setTimeout(() => this.run(), 200); },

  /** Watch the page only while a filter is on; otherwise this module costs nothing. */
  sync() {
    if (!this.active()) {
      if (this.observer) this.observer.disconnect();
      this.observer = null;
      clearTimeout(this.timer);
      this.timer = 0;
      for (const card of document.querySelectorAll('[data-unyt-filter]')) delete card.dataset.unytFilter;
      return;
    }
    TF.injectStyle('unyoutube-filters', TF.FILTER_CSS);
    this.compiled = TF.compileFilters(TF.settings);
    if (!this.observer) {
      this.observer = new MutationObserver((records) => {
        // The player updates its own nodes constantly; none of them are video cards.
        if (records.some((r) => !(r.target instanceof Element && r.target.closest('#movie_player, ytd-live-chat-frame')))) this.schedule();
      });
      // YouTube reuses card elements for other videos, which shows up as a changed link.
      this.observer.observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    }
    this.schedule();
  },

  init() {
    this.sync();
    TF.onNavigate(() => { if (this.observer) this.schedule(); });
    TF.onSettings((_s, changed) => {
      if (changed('watchedVideos', 'watchedThreshold', 'hideSubsLive', 'hideSubsUpcoming', 'hideSubsPast', 'blockedChannels', 'blockedKeywords')) this.sync();
    });
  },
};
