/* live-dvr.js: rewind / fast-forward / jump-to-live controls for livestreams on YouTube's native player. */

/** Seconds within which we treat a window as "no DVR" (streamer disabled rewind). */
TF.DVR_MIN_WINDOW = 30;

/**
 * Compute where a relative seek should land inside the seekable window.
 * Returns { target, toLive }: toLive=true means "jump to the live head" instead of a numeric seek,
 * which keeps the player in its low-latency live mode.
 * Pure function (unit-tested).
 */
TF.computeSeekTarget = function computeSeekTarget({ current, delta, start, end, edgeMargin = 3 }) {
  if (![current, delta, start, end].every(Number.isFinite) || end <= start) {
    return { target: current, toLive: false };
  }
  const raw = current + delta;
  if (raw >= end - edgeMargin) return { target: end, toLive: true };
  return { target: Math.max(start, raw), toLive: false };
};

/** "-1:02:03" style label for seconds behind live; "LIVE" at the edge. Pure function (unit-tested). */
TF.formatBehindLive = function formatBehindLive(seconds, edgeMargin = 3) {
  if (!Number.isFinite(seconds) || seconds <= edgeMargin) return 'LIVE';
  const s = Math.floor(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h > 0 ? `-${h}:${String(m).padStart(2, '0')}:${sec}` : `-${m}:${sec}`;
};

/**
 * Get #movie_player with its page-world API (getProgressState, seekTo, seekToLiveHead, ...).
 * Userscript managers run us in an isolated world where those expando methods are invisible,
 * so look through unsafeWindow (Tampermonkey/Violentmonkey) or wrappedJSObject (Firefox).
 */
TF.getPlayer = function getPlayer() {
  const docs = [];
  try { if (typeof unsafeWindow !== 'undefined') docs.push(unsafeWindow.document); } catch (_) { /* no grant */ }
  docs.push(document);
  for (const doc of docs) {
    const p = doc.getElementById('movie_player');
    if (!p) continue;
    if (typeof p.getProgressState === 'function') return p;
    if (p.wrappedJSObject && typeof p.wrappedJSObject.getProgressState === 'function') return p.wrappedJSObject;
  }
  return null;
};

TF.getVideo = () => document.querySelector('#movie_player video.html5-main-video') || document.querySelector('#movie_player video');

/** Is the current video a live broadcast (including DVR playback of an ongoing stream)? */
TF.isLiveNow = function isLiveNow() {
  const player = TF.getPlayer();
  try {
    const data = player && typeof player.getVideoData === 'function' ? player.getVideoData() : null;
    if (data && typeof data.isLive === 'boolean') return data.isLive;
  } catch (_) { /* API changed */ }
  const el = document.getElementById('movie_player');
  if (el && el.classList.contains('ytp-live')) return true;
  const v = TF.getVideo();
  return !!v && v.duration === Infinity;
};

/** Current position + seekable window, from the player API when available, else from the <video> element. */
TF.getLiveWindow = function getLiveWindow() {
  const player = TF.getPlayer();
  if (player) {
    try {
      const st = player.getProgressState();
      if (st && Number.isFinite(st.seekableStart) && Number.isFinite(st.seekableEnd)) {
        return { current: st.current, start: st.seekableStart, end: st.seekableEnd, source: 'api' };
      }
    } catch (_) { /* fall back */ }
  }
  const v = TF.getVideo();
  if (!v) return null;
  // Fallback: intersect seekable with buffered so we never seek into data the browser can't reach.
  const range = (r) => (r && r.length ? [r.start(0), r.end(r.length - 1)] : null);
  const seek = range(v.seekable);
  const buf = range(v.buffered);
  if (!seek && !buf) return null;
  const start = Math.max(seek ? seek[0] : -Infinity, buf ? buf[0] : -Infinity);
  const end = Math.min(seek && Number.isFinite(seek[1]) ? seek[1] : Infinity, buf ? buf[1] : Infinity);
  if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
  return { current: v.currentTime, start, end, source: 'video' };
};

TF.liveSeekBy = function liveSeekBy(delta) {
  const win = TF.getLiveWindow();
  if (!win) return;
  const { target, toLive } = TF.computeSeekTarget({ ...win, delta, edgeMargin: TF.settings.liveEdgeMarginSeconds });
  TF.liveSeekTo(target, toLive, win.source);
};

TF.liveSeekTo = function liveSeekTo(target, toLive, source) {
  const player = TF.getPlayer();
  if (player && source !== 'video') {
    if (toLive && typeof player.seekToLiveHead === 'function') return player.seekToLiveHead();
    if (typeof player.seekTo === 'function') return player.seekTo(target, true);
  }
  const v = TF.getVideo();
  if (v) v.currentTime = target;
};

TF.goLive = function goLive() {
  const win = TF.getLiveWindow();
  TF.liveSeekTo(win ? win.end : 0, true, win ? win.source : 'api');
};

TF.LIVE_CSS = `
  .unyt-live-controls { display: inline-flex; align-items: center; gap: 2px; height: 100%; margin-left: 4px; }
  .unyt-live-controls .unyt-btn {
    width: auto; min-width: 36px; padding: 0 6px; font: 500 12px/1 Roboto, Arial, sans-serif; color: #fff;
    opacity: .9; text-shadow: 0 0 2px rgba(0,0,0,.5);
  }
  .unyt-live-controls .unyt-btn:hover { opacity: 1; }
  .unyt-live-controls .unyt-behind { min-width: 56px; font-variant-numeric: tabular-nums; }
  .unyt-live-controls .unyt-behind.unyt-at-edge { color: #f33; }
  .unyt-live-controls[data-dvr="off"] .unyt-seek { opacity: .35; pointer-events: none; }
`;

TF.liveDvr = {
  timer: 0,
  root: null,

  build() {
    const s = TF.settings;
    const btn = (label, title, onclick, cls = 'unyt-seek') =>
      TF.el('button', { class: `ytp-button unyt-btn ${cls}`, title, 'aria-label': title, text: label, onclick });
    this.behind = btn('LIVE', 'Jump to live', () => TF.goLive(), 'unyt-behind');
    this.root = TF.el('div', { class: 'unyt-live-controls' }, [
      btn(`−${s.liveLongSkipSeconds}s`, `Rewind ${s.liveLongSkipSeconds}s (Alt+←)`, () => TF.liveSeekBy(-s.liveLongSkipSeconds)),
      btn(`−${s.liveSkipSeconds}s`, `Rewind ${s.liveSkipSeconds}s`, () => TF.liveSeekBy(-s.liveSkipSeconds)),
      btn(`+${s.liveSkipSeconds}s`, `Forward ${s.liveSkipSeconds}s`, () => TF.liveSeekBy(s.liveSkipSeconds)),
      this.behind,
    ]);
    return this.root;
  },

  mount() {
    const left = document.querySelector('#movie_player .ytp-left-controls');
    if (!left) return false;
    if (this.root && this.root.isConnected) return true;
    left.append(this.build());
    return true;
  },

  unmount() {
    clearInterval(this.timer);
    this.timer = 0;
    if (this.root) this.root.remove();
    this.root = null;
  },

  tick() {
    if (!this.root) return;
    const win = TF.getLiveWindow();
    if (!win) return;
    const dvrOn = win.end - win.start >= TF.DVR_MIN_WINDOW;
    this.root.dataset.dvr = dvrOn ? 'on' : 'off';
    const behindSec = win.end - win.current;
    const label = TF.formatBehindLive(behindSec, TF.settings.liveEdgeMarginSeconds);
    this.behind.textContent = label;
    this.behind.classList.toggle('unyt-at-edge', label === 'LIVE');
    this.behind.title = dvrOn ? 'Jump to live' : 'Rewind is disabled for this stream by the streamer';
  },

  refresh() {
    if (!TF.settings.liveDvr || !/^\/(watch|live)/.test(location.pathname) || !TF.isLiveNow()) {
      this.unmount();
      return;
    }
    if (!this.mount()) return;
    this.tick();
    if (!this.timer) this.timer = setInterval(() => this.tick(), 1000);
  },

  onKey(e) {
    if (!TF.settings.liveDvr || !e.altKey || e.ctrlKey || e.metaKey || !this.root) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    const s = TF.settings;
    const map = { ArrowLeft: -s.liveLongSkipSeconds, ArrowRight: s.liveLongSkipSeconds };
    if (e.key in map) TF.liveSeekBy(map[e.key]);
    else if (e.key === 'End') TF.goLive();
    else return;
    e.preventDefault();
    e.stopImmediatePropagation();
  },

  init() {
    TF.injectStyle('unyoutube-live', TF.LIVE_CSS);
    const refresh = () => this.refresh();
    TF.onNavigate(refresh);
    // The player is rebuilt / switches videos without a navigation event (e.g. a scheduled stream going live).
    document.addEventListener('yt-player-updated', refresh);
    document.addEventListener('loadedmetadata', refresh, true);
    document.addEventListener('keydown', (e) => this.onKey(e), true);
    TF.onSettings(() => { this.unmount(); refresh(); });
  },
};
