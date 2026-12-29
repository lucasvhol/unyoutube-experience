/* playback.js: default speed and quality, speed remembered per channel, speed buttons in the player. */

/** YouTube's quality names, best first, with the label people know them by. */
TF.QUALITIES = Object.freeze([['highres', '4320p'], ['hd2160', '2160p'], ['hd1440', '1440p'], ['hd1080', '1080p'], ['hd720', '720p'],
  ['large', '480p'], ['medium', '360p'], ['small', '240p'], ['tiny', '144p']]);

/** The best available level that does not exceed the preferred one, else the lowest there is. Pure (unit-tested). */
TF.pickQuality = function pickQuality(preferred, available) {
  const order = TF.QUALITIES.map(([id]) => id);
  const have = order.filter((q) => (available || []).includes(q));
  return have.find((q) => order.indexOf(q) >= order.indexOf(preferred)) || have[have.length - 1] || '';
};

/** "UCxxxx = 1.5 # Name" lines -> Map(id -> { rate, name }). Bad lines are skipped. Pure (unit-tested). */
TF.parseChannelSpeeds = function parseChannelSpeeds(text) {
  const out = new Map();
  for (const line of String(text).split('\n')) {
    const m = line.match(/^\s*(UC[\w-]{22})\s*=\s*(\d+(?:\.\d+)?)\s*(?:#\s*(.*?))?\s*$/);
    const rate = m && Number(m[2]);
    if (rate >= 0.25 && rate <= 4) out.set(m[1], { rate, name: m[3] || '' });
  }
  return out;
};

TF.formatChannelSpeeds = (map) => [...map].map(([id, { rate, name }]) => `${id} = ${rate}${name ? ` # ${name}` : ''}`).join('\n');

TF.playback = {
  /** Video ids already handled, so a change you make by hand sticks for that video. */
  speedFor: '',
  qualityFor: '',
  /** When we last set the speed or a video loaded: rate changes right after that are not the user's. */
  settledAt: 0,
  /** A per-channel speed is active; YouTube carries it to the next video, where it must be undone. */
  carried: false,
  saveTimer: 0,
  root: null,

  /** { player, id, live, channel, author } for the video being watched, or null while it is loading or an ad plays. */
  current() {
    if (!/^\/watch/.test(location.pathname)) return null;
    const player = TF.getPlayer();
    const el = document.getElementById('movie_player');
    if (!player || !el || el.classList.contains('ad-showing') || typeof player.getVideoData !== 'function') return null;
    try {
      const data = player.getVideoData();
      const id = data && data.video_id;
      if (!id || id !== new URLSearchParams(location.search).get('v')) return null; // still on the previous video
      const response = typeof player.getPlayerResponse === 'function' ? player.getPlayerResponse() : null;
      const details = response && response.videoDetails;
      return { player, id, live: !!data.isLive, author: data.author || '',
        channel: details && details.videoId === id ? details.channelId || '' : '' };
    } catch (_) { return null; } // API changed
  },

  baseRate() { return TF.settings.defaultSpeed === 'default' ? 1 : Number(TF.settings.defaultSpeed); },

  setRate(player, rate) {
    if (typeof player.setPlaybackRate !== 'function') return;
    this.settledAt = Date.now();
    if (player.getPlaybackRate() !== rate) player.setPlaybackRate(rate);
  },

  apply() {
    const s = TF.settings;
    const cur = this.current();
    if (!cur) return;
    if (this.speedFor !== cur.id) {
      const saved = s.channelSpeedMemory && !cur.live ? TF.parseChannelSpeeds(s.channelSpeeds).get(cur.channel) : null;
      if (cur.live) { if (this.carried || s.defaultSpeed !== 'default') this.setRate(cur.player, 1); }
      else if (saved) this.setRate(cur.player, saved.rate);
      else if (s.defaultSpeed !== 'default' || this.carried) this.setRate(cur.player, this.baseRate());
      this.carried = !!saved;
      this.settledAt = Date.now();
      this.speedFor = cur.id;
    }
    if (s.defaultQuality !== 'default' && this.qualityFor !== cur.id && typeof cur.player.setPlaybackQualityRange === 'function') {
      const q = TF.pickQuality(s.defaultQuality, cur.player.getAvailableQualityLevels());
      if (q) { // the list is empty until the stream starts; the next event retries
        cur.player.setPlaybackQualityRange(q, q);
        this.qualityFor = cur.id;
      }
    }
  },

  /** Remember a speed the user picked. Waits a moment, so holding the mouse for 2x is not saved. */
  onRateChange() {
    this.updateLabel();
    if (!TF.settings.channelSpeedMemory) return;
    clearTimeout(this.saveTimer);
    const cur = this.current();
    if (!cur || cur.live || !cur.channel || this.speedFor !== cur.id) return;
    if (Date.now() - this.settledAt < 1500 || Date.now() - TF.features.lastInput > 3000) return;
    this.saveTimer = setTimeout(() => {
      const now = this.current();
      if (!now || now.id !== cur.id) return;
      const map = TF.parseChannelSpeeds(TF.settings.channelSpeeds);
      const rate = now.player.getPlaybackRate();
      if (rate === this.baseRate()) map.delete(cur.channel);
      else map.set(cur.channel, { rate, name: cur.author.replace(/\s+/g, ' ') });
      this.carried = map.has(cur.channel);
      TF.saveSettings({ channelSpeeds: TF.formatChannelSpeeds(map) });
    }, 1500);
  },

  /** Step the speed by delta; 0 goes back to your default. Returns false when there is no video to change. */
  nudge(delta) {
    const cur = this.current();
    if (!cur || typeof cur.player.setPlaybackRate !== 'function') return false;
    const max = Math.max(2, ...(cur.player.getAvailablePlaybackRates() || []));
    const next = delta ? cur.player.getPlaybackRate() + delta : this.baseRate();
    TF.features.lastInput = Date.now();
    this.settledAt = 0; // this one is the user's choice
    cur.player.setPlaybackRate(Math.min(max, Math.max(0.25, next)));
    return true;
  },

  updateLabel() {
    const video = TF.getVideo();
    if (this.label && video) this.label.textContent = `${+video.playbackRate.toFixed(2)}x`;
  },

  syncButtons() {
    const cur = TF.settings.speedButtons ? this.current() : null;
    if (!cur || cur.live) {
      // Keep the buttons through ads and loading; drop them when they are off, on a live stream, or off the watch page.
      if (this.root && (cur || !TF.settings.speedButtons || !/^\/watch/.test(location.pathname))) { this.root.remove(); this.root = null; }
      return;
    }
    if (!this.root || !this.root.isConnected) {
      const left = document.querySelector('#movie_player .ytp-left-controls');
      if (!left) return;
      const btn = (text, title, delta) => TF.el('button', { class: 'ytp-button unyt-btn', title: TF.t(title), 'aria-label': TF.t(title), text,
        onclick: () => this.nudge(delta) });
      this.label = btn('1x', 'Reset speed', 0);
      this.root = TF.el('div', { class: 'unyt-live-controls unyt-speed' }, [btn('−', 'Slower', -0.25), this.label, btn('+', 'Faster', 0.25)]);
      left.append(this.root);
    }
    this.updateLabel();
  },

  refresh() { this.apply(); this.syncButtons(); },

  init() {
    const refresh = () => this.refresh();
    TF.onNavigate(refresh);
    document.addEventListener('yt-player-updated', refresh);
    document.addEventListener('loadedmetadata', () => { this.settledAt = Date.now(); refresh(); }, true);
    document.addEventListener('playing', refresh, true); // quality levels and post-ad state are known by now
    document.addEventListener('ratechange', () => this.onRateChange(), true);
    TF.onSettings((_s, changed) => {
      if (changed('defaultSpeed', 'channelSpeedMemory')) this.speedFor = '';
      if (changed('defaultQuality')) this.qualityFor = '';
      if (changed('defaultSpeed', 'channelSpeedMemory', 'defaultQuality', 'speedButtons', 'menuLanguage')) {
        if (this.root) { this.root.remove(); this.root = null; }
        refresh();
      }
    });
  },
};
