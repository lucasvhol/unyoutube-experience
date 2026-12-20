# UnYouTube Experience

A userscript that lets you customize YouTube's layout **on top of YouTube's own, current player**, and adds proper rewind controls for livestreams.

It's inspired by [StarTube](https://github.com/lightbeam24/StarTube) (MIT), which restores old YouTube layouts but depends on the closed-source V3 client. V3 swaps in an older player build, which is likely why StarTube users can't rewind livestreams. UnYouTube keeps the native player and only restyles around it, so live rewind (DVR) keeps working wherever the streamer allows it.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open [`unyoutube.user.js`](unyoutube.user.js) (raw) and confirm the install.
3. Open settings with **Alt+U**, the gear button in YouTube's top bar, or the userscript manager menu → *UnYouTube settings*.

The settings menu has a section sidebar, a search box (matches option names, descriptions and choices), light/dark themes (Auto follows YouTube's dark mode), and applies every change instantly. It's keyboard-friendly: arrow keys move between sections, Tab stays inside the menu, Esc clears the search and then closes.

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

Every option is pure CSS applied at `document-start` (no flash of the default layout) unless marked *JS*.

| Group | Options |
| --- | --- |
| Presets | **Modern clean**, **2017 Material-ish**, **2013 Classic-ish**: one click sets the look options below. They approximate an era's look; they are not recreations. What you hide, redirects and live settings are kept. |
| Hide | Shorts, comments, related videos, end-screen cards, ambient-mode glow, logo Doodles, recommendation rows in search results |
| Look | Square thumbnails/buttons, square player, square avatars, site font (Roboto / Arial), UI scale, videos per row, progress-bar color, classic loading spinner, reduce animations (player untouched) |
| Top bar | Compact height, shadow, wider search, logo target (Home / Subscriptions / History / Watch later, *JS*), Home → Subscriptions redirect (*JS*), Create button (default / icon / hidden), hide voice search |
| Sidebar | Hide the collapsed icon sidebar, auto-expand subscriptions (*JS*) |
| Watch page | Theater mode by default (*JS*), loop by default (*JS*), open Shorts in the normal player (*JS*), skip "Continue watching?" pauses (*JS*), related thumbnail size, classic red Subscribe button, hide Cast button |

StarTube features that need the V3 client (old player builds, watch4 to watch8 page layouts, Channels3) are out of scope: they replace YouTube's page and player, and that is what breaks live rewind.

## Development

Source lives in `src/`; `build.py` concatenates it into `unyoutube.user.js` (committed, so it can be installed from GitHub).

```bash
npm install
python build.py          # rebuild unyoutube.user.js
python build.py --check  # CI: built file is up to date
npm test                 # node:test + jsdom
```

To add an option: add a default in `src/core.js` (`TF.DEFAULTS`, plus `TF.ENUMS` / `TF.RANGES` for selects and numbers), its CSS in `src/layout.js` (`TF.LAYOUT_RULES` for booleans, `TF.LAYOUT_VALUE_RULES` otherwise) or behavior in `src/features.js`, and a row in `src/settings-panel.js` (`TF.SETTINGS_SCHEMA`). The tests check the schema and defaults stay in sync and that presets only use valid values.

The DOM is built with `createElement` only: YouTube enforces Trusted Types, so `innerHTML` throws.

## Credits

Layout ideas from [StarTube](https://github.com/lightbeam24/StarTube) by lightbeam24 (MIT) and [YouTube Classic](https://codeberg.org/adamlui/youtube-classic) by Adam Lui and Magma_Craft (MIT). No code from either is included.

## Compatibility

Works alongside [Untranslate Web](https://github.com/lucasvhol/untranslate-web)'s YouTube modules (titles, audio, description, experimental thumbnails/captions): they use different storage keys and style ids, and UnYouTube doesn't touch titles, audio tracks, descriptions or captions. If [Reroute Web](https://github.com/lucasvhol/reroute-web)'s experimental YouTube → Invidious redirect is turned on, YouTube pages are sent to Invidious and UnYouTube never runs there (it's off by default).
