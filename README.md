# UnYouTube Experience

A userscript that lets you customize YouTube's layout **on top of YouTube's own, current player**, and adds proper rewind controls for livestreams.

It's inspired by [StarTube](https://github.com/lightbeam24/StarTube) (MIT), which restores old YouTube layouts but depends on the closed-source V3 client. V3 swaps in an older player build, which is likely why StarTube users can't rewind livestreams. UnYouTube keeps the native player and only restyles around it, so live rewind (DVR) keeps working wherever the streamer allows it.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open [`unyoutube.user.js`](unyoutube.user.js) (raw) and confirm the install.
3. Open settings with **Alt+U** or the userscript manager menu → *UnYouTube settings*.

## Features

### Livestream rewind (DVR)

On a live stream the player's control bar gets:

| Control | Action |
| --- | --- |
| `−60s` / **Alt+←** | Rewind the long skip (configurable) |
| `−10s` / `+10s` | Short skip (configurable) |
| **Alt+→** | Forward the long skip |
| `LIVE` / `-1:23` badge, **Alt+End** | Shows how far behind live you are; click to jump back to live |

Seeks go through the player API (`seekTo` / `seekToLiveHead`) inside the stream's seekable window, so the player stays in low-latency mode when you return to live. If the streamer disabled DVR (window under 30 s), the seek buttons are greyed out with a tooltip explaining why. YouTube's own arrow keys, J/L and the seek bar keep working as usual.

### Layout options

Hide Shorts, comments, related videos, end-screen cards, ambient-mode glow; square corners and avatars (classic look); compact top bar; videos per row on the home grid; custom progress-bar color. All options are pure CSS applied at `document-start`, so there's no flash of the default layout.

## Development

Source lives in `src/`; `build.py` concatenates it into `unyoutube.user.js` (committed, so it can be installed from GitHub).

```bash
npm install
python build.py          # rebuild unyoutube.user.js
python build.py --check  # CI: built file is up to date
npm test                 # node:test + jsdom
```

To add a layout option: add a default in `src/core.js` (`TF.DEFAULTS`), a CSS rule in `src/layout.js` (`TF.LAYOUT_RULES`), and a row in `src/settings-panel.js` (`TF.SETTINGS_SCHEMA`). The tests check the three stay in sync.

The DOM is built with `createElement` only: YouTube enforces Trusted Types, so `innerHTML` throws.

## Credits

Layout ideas from [StarTube](https://github.com/lightbeam24/StarTube) by lightbeam24, MIT License. No StarTube code is included.
