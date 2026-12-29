<div align="center">

<img src="assets/icon-224.png" alt="UnYouTube Experience icon" width="112" height="112">

# UnYouTube Experience

**Customize YouTube's look, cut the clutter, and rewind livestreams, without replacing YouTube's player.**

[![CI](https://github.com/lucasvhol/unyoutube-experience/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/lucasvhol/unyoutube-experience/actions/workflows/ci.yml)
[![Version](https://img.shields.io/github/package-json/v/lucasvhol/unyoutube-experience?label=version&color=e5302f)](package.json)
[![License](https://img.shields.io/github/license/lucasvhol/unyoutube-experience?color=e5302f)](LICENSE)
[![Userscript](https://img.shields.io/badge/userscript-install-e5302f)](https://raw.githubusercontent.com/lucasvhol/unyoutube-experience/main/dist/unyoutube.user.js)

[Install](#install) · [Features](#features) · [Settings](#settings) · [Keyboard shortcuts](#keyboard-shortcuts) · [Compatibility](#compatibility) · [Known limitations](#known-limitations) · [FAQ](#faq) · [Development](#development)

</div>

---

UnYouTube Experience is a lightweight userscript that gives you **76 instant-apply settings** and **3 era-inspired presets** layered right on top of YouTube's current web app. Clean up Shorts and recommendations, switch to a sharper classic look, automate theater mode or redirects, set a default speed and quality, filter watched videos and blocked channels, and get dedicated rewind controls on livestreams — all with zero layout flicker on load.

## Install

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. On Chrome or Edge, turn on **Allow user scripts** for the manager in `chrome://extensions` → **Details**.
3. Open this link and confirm:

   **[Install UnYouTube Experience](https://raw.githubusercontent.com/lucasvhol/unyoutube-experience/main/dist/unyoutube.user.js)**

4. Open [YouTube](https://www.youtube.com/) and press <kbd>Alt</kbd>+<kbd>U</kbd>, or click the gear button in the top bar.

Your manager checks this repository for updates on its own.

## Features

### Livestream rewind (DVR)

Every ongoing livestream on `/watch` or `/live` gets compact rewind controls mounted directly inside the player's bottom-left control bar:

| Control | Shortcut | Default | What it does |
| :--- | :---: | :---: | :--- |
| **`−60s`** | <kbd>Alt</kbd>+<kbd>←</kbd> | `60s` (`5–600s`) | Rewinds the long skip interval |
| **`−10s` / `+10s`** | — | `10s` (`1–60s`) | Fine-grained rewind and fast-forward steps |
| Forward long skip | <kbd>Alt</kbd>+<kbd>→</kbd> | `60s` (`5–600s`) | Jumps forward by the long skip interval |
| **`LIVE` / `-1:23`** | <kbd>Alt</kbd>+<kbd>End</kbd> | `3s` margin (`0–30s`) | Shows live lag (hours/min/sec); click to snap back to live |

- **Low-latency friendly:** Seeks go through YouTube's own player API (`seekTo` / `seekToLiveHead`) inside the stream's seekable window, keeping low-latency live mode intact when returning to the live edge.
- **Automatic fallback:** If the isolated sandbox can't reach the player API, it safely falls back to the `<video>` element's `seekable` ∩ `buffered` range.
- **Graceful when DVR is disabled:** If a streamer turned off rewind (seekable window under 30 seconds), the seek buttons dim out with a tooltip explaining why.
- **Plays nice with native controls:** YouTube's arrow keys, <kbd>J</kbd>/<kbd>L</kbd>, and seek bar continue to work as usual. Shortcuts are automatically ignored while typing in search or comment boxes.

### Compared with other projects

Projects like [StarTube](https://github.com/lightbeam24/StarTube) (MIT) recreate older YouTube eras through the closed-source V3 client, which swaps in older player builds. That swap is likely why StarTube users lose livestream rewind. UnYouTube takes a different trade-off: **keep YouTube's native player and page architecture intact, and restyle around it.**

| | Default YouTube | V3 / Legacy Client Replacements | **UnYouTube Experience** |
| :--- | :---: | :---: | :---: |
| **Native current player** | Yes | No (older player build) | **Yes** |
| **Livestream rewind (DVR)** | Scrub bar only | Often broken | **Full controls + shortcuts** |
| **Visual customization** | Minimal | Deep era recreation (`watch4`–`watch8`, `Channels3`) | **76 CSS/JS tweaks + 3 era-ish presets** |
| **No flash of default layout** | — | Varies | **Yes (`document-start` CSS)** |
| **Open-source, single file** | — | Depends on closed-source V3 | **Yes (plain JS + CSS, MIT)** |

> **Scope note:** True pixel-for-pixel legacy layouts (`watch4`–`watch8`, `Channels3`, old player builds) require replacing YouTube's client and player, which are intentionally out of scope here.

## Settings

One compact popover under the gear button, with three levels:

1. **Quick toggles** (what opens first): the everyday **Hide** options plus *Turn off autoplay* and the Home redirect, in a two-column grid that fits on one screen. Each hiding group shows how many of its switches are on.
2. **All settings**: a list of categories (Presets, Hide, Look, Top bar, Sidebar, Watch page, Playback, Filters, Livestreams, Shortcuts, Menu, Backup), each with a preview of what it holds.
3. **A category**: its options with descriptions, plus a reset button. The back arrow (or <kbd>Esc</kbd>) goes up one level.

- **Instant apply, no Save button** — toggle any switch, drag any slider, or pick a preset and watch the page update immediately.
- **Live search from any level** — filters across section names, option labels, descriptions, *and* choice names (e.g., searching `Arial` finds Font; searching `DVR` finds Rewind controls).
- **Theme-aware** — **Auto** follows YouTube's dark mode automatically, or lock it to **Light** or **Dark**.
- **English and Portuguese** — follows YouTube's language, or pick one. Search finds the English names in either.
- **Isolated UI** — rendered inside an open Shadow DOM so YouTube's CSS can't break the menu and the script's styles can't leak onto YouTube.
- **Keyboard-friendly** — the search box is focused on open, YouTube's hotkeys (<kbd>K</kbd>, <kbd>J</kbd>, <kbd>L</kbd>, <kbd>F</kbd>, <kbd>/</kbd>) are suppressed while you're in the menu, and <kbd>Esc</kbd> clears search, then goes back a level, then closes. A click outside also closes it.
- **Safe resets** — reset a single section from its footer, or restore all 76 settings from the **Presets** category.

### Presets

One click applies a cohesive look inspired by an era of YouTube. They are **approximations**, not pixel recreations — and they run on YouTube's current engine.

| Option | Modern clean | 2017 Material-ish | 2013 Classic-ish |
| :--- | :---: | :---: | :---: |
| **Vibe** | Today's YouTube, decluttered | Flat, square, Roboto, red Subscribe | Arial, compact bar, small thumbnails |
| **Corners (UI & player)** | Default | Square | Square |
| **Avatars** | Default | Default | Square (`2px`) |
| **Font** | Default | Roboto | Arial |
| **UI scale** | `100%` | `100%` | `90%` |
| **Videos per row (Home)** | Auto | `4` | `5` |
| **Progress bar color** | Default | `#ff0000` | `#cc181e` |
| **Top bar** | Default | Drop shadow | Compact (`48px`) + drop shadow |
| **Create button** | Icon only | Icon only | Hidden |
| **Voice search** | Hidden | Shown | Hidden |
| **Collapsed mini sidebar** | Shown | Shown | Hidden |
| **Related thumbnails** | Default | Small (`120px`) | Small (`120px`) |
| **Subscribe button** | Default | Classic red (`#cc0000`) | Classic red (`#cc0000`) |
| **Loading spinner & motion** | Default | Default | Classic spinner + reduced animations |
| **End cards, ambient glow, Doodles** | Hidden | Hidden | Hidden |

> **What presets never overwrite:** Switching presets resets visual look options to defaults before applying the preset, but **keeps your personal choices** intact:
> - Content hides: everything in the Hide tab except Ambient glow, End cards and Doodles
> - Navigation & watch-page defaults: Logo destination, Home → Subscriptions redirect, Theater mode, Loop, Shorts in normal player, Skip idle pauses, Autoplay off
> - Playback, filters, shortcuts, livestream DVR settings and menu preferences

**Your own presets:** under **Presets → My presets**, save the current settings under a name and load them with one click. They hold every setting except your blocked lists and channel speeds, so loading one never rolls those back.

**Backup:** **Export to a file** writes all settings, lists and presets to one JSON file. Importing replaces your current settings and adds the presets.

### All options

Pure CSS options inject at **`document-start`** so you never see a flash of the default layout. Options marked **`JS`** use lightweight runtime behavior.

#### Hide
Grouped into **Hide in feeds and search**, **Hide on watch page**, and **Hide in top bar and sidebar**. The everyday ones are also on the first screen of the menu; those marked † are only in **All settings** and search.

| Option | Default | What it does |
| :--- | :---: | :--- |
| **Home feed** | Off | Home shows an empty page instead of the recommendation grid and chips |
| **Shorts** | Off | Removes Shorts shelves, Home/channel tabs, sidebar entries, and search results |
| **Mixes** | Off | Hides auto-generated "Mix" playlists in feeds, search, and related |
| **Recommendations in search results** | Off | Hides "People also watched", "For you", and shelf rows in search |
| **Whole right sidebar** | Off | Hides the entire right column: related, playlist, and chat, also when a narrow window moves them below the player. While it is on, the next three options are grayed out and keep their values |
| **Related videos** | Off | Clears the recommendation list on watch pages |
| **Live chat** | Off | Hides the live chat panel |
| **Playlist panel** | Off | Hides the playlist/queue panel on watch pages |
| **Comments** | Off | Hides the comment section below videos |
| **End screen and info cards** | **On** | Hides end-screen video grids and corner info-card teasers |
| **Everything below the player** | Off | Hides title, channel row, buttons, and description |
| **Ambient mode glow** | **On** | Turns off the colored glow behind the player |
| **Channel and Subscribe row** † | Off | Hides the channel name, avatar, and Subscribe button |
| **Like, Share and Save buttons** † | Off | Hides the action bar under the video |
| **Description** † | Off | Hides the description box |
| **Merch, tickets and offers** † | Off | Hides merch shelves, ticket and offer modules |
| **Fundraisers** † | Off | Hides donation shelves |
| **More videos in fullscreen** † | Off | Hides the suggestion grid that slides up from the bottom in fullscreen |
| **Whole top bar** | Off | Hides the masthead (<kbd>Alt</kbd>+<kbd>U</kbd> still opens the menu) |
| **Notification bell** | Off | Hides the notifications button |
| **Subscriptions** | Off | Hides Subscriptions sidebar entries and the Subscriptions feed |
| **Explore / Trending** | Off | Hides Trending, Gaming, Movies, Podcasts, Playables and the topic channels in the sidebar |
| **"More from YouTube"** | Off | Hides the Music/Kids/Premium sidebar section |
| **Logo Doodles** | Off | Hides holiday/event logo animations and keeps the standard logo |

#### Look
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Square thumbnails, buttons and chips** | Off | Removes rounded corners across cards, buttons, dialogs, search box, and chips |
| **Square player corners** | Off | Removes rounded corners from the video player |
| **Square avatars** | Off | Gives channel and profile avatars crisp `2px` corners |
| **Font** | Default | Overrides UI font with **Roboto** or **Arial** (player text untouched) |
| **UI scale** | `100%` | Zooms the interface from `80%` to `130%` (step `5%`) |
| **Videos per row** | Auto (`0`) | Locks the grid on Home, Subscriptions and channel pages to `1`–`8` columns |
| **Progress bar color** | Default | Custom hex color for playback bar, scrubber, volume handle, and watched bars |
| **Classic loading spinner** | Off | Replaces the buffering animation with a simple rotating ring |
| **Reduce animations** | Off | Disables UI transition and animation delays (player untouched) |

#### Top Bar
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Compact height** | Off | Slims the top masthead down to `48px` |
| **Shadow under the bar** | Off | Restores a subtle drop shadow beneath the header |
| **Wider search box** | Off | Expands the search field up to `900px` |
| **Logo opens** `JS` | Home | Routes clicks and middle-clicks on the logo to Home, Subscriptions, History, or Watch later |
| **Opening Home goes to** `JS` | Home | Redirects bare `/` loads straight to `/feed/subscriptions` |
| **Create button** | Default | Shows full button, **Icon** only, or **Hidden** |
| **Hide voice search** | Off | Removes the microphone button beside the search bar |

#### Sidebar
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Hide the collapsed icon sidebar** | Off | Removes the left mini guide and reclaims its horizontal margin |
| **Auto-expand subscriptions** `JS` | Off | Automatically clicks "Show more" in Subscriptions when the sidebar opens |

#### Watch Page
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Theater mode by default** `JS` | Off | Enables theater mode once per video (manual toggles stick for that video) |
| **Turn off autoplay** `JS` | Off | Switches off "Autoplay next video" once per video (turning it back on sticks for that video) |
| **Loop videos by default** `JS` | Off | Automatically turns on looping for non-live videos |
| **Open Shorts in the normal player** `JS` | Off | Intercepts Shorts links and `/shorts/` loads to open at `/watch?v=` |
| **Skip "Continue watching?" pauses** `JS` | Off | Keeps YouTube's activity timer fresh and auto-resumes idle pause prompts (won't interfere if you interacted in the last 5 seconds) |
| **Related thumbnails** | Default | Resizes watch-sidebar thumbnails to **Small** (`120px`), **Default**, or **Large** (`220px`) |
| **Classic red Subscribe button** | Off | Restores the `#cc0000` red Subscribe button with `2px` corners |
| **Hide Cast button** | Off | Removes the remote/Cast button from the player bar |

> ReRoute Web has the same Shorts and Home redirects as tweaks. With both scripts on, only the first one to act redirects the page.

#### Playback
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Default speed** `JS` | YouTube default | Starts every video at `0.5x`–`3x`. A speed you pick by hand sticks for that video. Live streams always play at `1x` |
| **Preferred quality** `JS` | YouTube default | `144p`–`4320p`, or the best available one below it |
| **Speed buttons in the player** `JS` | Off | `−` / `1.25x` / `+` in the control bar; click the number to reset |
| **Remember speed per channel** `JS` | Off | Saves the speed you pick (after 1.5 s) and reuses it on that channel |
| **Channel speeds** | — | The saved list, one `channelId = speed # name` per line. Delete a line to forget it |

#### Filters
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Watched videos** `JS` | Show | **Dim** or **Hide** videos you already watched. Search, history and playlists are left alone |
| **Counts as watched from** | `90%` | `10–100%`, from the red bar on the thumbnail |
| **Hide live streams / upcoming videos / past streams** `JS` | Off | Only on the Subscriptions feed |
| **Channels** `JS` | — | Hides videos by `@handle`, channel link or exact name, one per line. The channel's own page still works |
| **Words in the title** `JS` | — | Hides videos whose title contains the text, or matches a `/regular expression/`, one per line |

> YouTube marks upcoming videos and past streams only with translated text, so those two filters work with YouTube in English, Portuguese or Spanish. A related video shows only its channel's name, so block by name to catch it there too.

#### Livestreams & Menu
| Option | Default | Range / Choices |
| :--- | :---: | :--- |
| **Rewind controls** `JS` | **On** | On / Off |
| **Short skip** | `10s` | `1–60s` |
| **Long skip** | `60s` | `5–600s` (step `5s`) |
| **Snap to live within** | `3s` | `0–30s` |
| **Menu language** | Auto | Auto / English / Português |
| **Menu theme** | Auto | Auto / Light / Dark |
| **Gear button in the top bar** | **On** | On / Off (the shortcut always works) |

## Keyboard shortcuts

All of these except <kbd>Esc</kbd> can be changed or turned off under **All settings → Shortcuts**, where you can also set keys for slower, faster and reset speed.

| Shortcut | Action |
| :--- | :--- |
| <kbd>Alt</kbd>+<kbd>U</kbd> | Toggle the UnYouTube settings menu |
| <kbd>Alt</kbd>+<kbd>←</kbd> | Rewind livestream by the long skip interval |
| <kbd>Alt</kbd>+<kbd>→</kbd> | Forward livestream by the long skip interval |
| <kbd>Alt</kbd>+<kbd>End</kbd> | Jump back to the live edge |
| <kbd>Esc</kbd> | Clear search, then go back a level, then close settings |

## Compatibility

| Platform | Support |
| :--- | :--- |
| Chrome and other Chromium browsers | Checked against youtube.com every Monday by an automated test |
| Firefox | Not tested, should work |
| Mobile site (`m.youtube.com`) | Partial: the script runs, but most options target the desktop layout |

## Known limitations

- **YouTube changes often.** It tests new layouts on some accounts and renames parts of the page, so an option can stop working until its selector is updated.
- **Rewind depends on the streamer.** It doesn't work when they turned DVR off, or when the stream can be rewound less than 30 seconds.
- **Presets are approximations.** Exact old layouts would mean replacing YouTube's client and player.
- **Upcoming and past stream filters** work with YouTube in English, Portuguese or Spanish only.

## FAQ

<details>
<summary><b>Why are the livestream rewind buttons greyed out?</b></summary>

The streamer disabled DVR for that broadcast (or the stream's seekable window is shorter than 30 seconds). When DVR is off, the buttons are disabled and hovering over the live badge explains why.

</details>

<details>
<summary><b>I hid the gear button in the top bar — how do I open settings?</b></summary>

Press <kbd>Alt</kbd>+<kbd>U</kbd> on any YouTube page, or open your userscript manager extension icon and click **Settings**.

</details>

<details>
<summary><b>Does it work on mobile YouTube (<code>m.youtube.com</code>)?</b></summary>

The script matches both `www.youtube.com` and `m.youtube.com`, though the CSS layout rules and player hooks are built primarily for desktop YouTube (`ytd-*` components and `#movie_player`).

</details>

<details>
<summary><b>A setting stopped matching after a YouTube update. What should I check?</b></summary>

YouTube frequently rolls out A/B tests and renames DOM elements or classes. Open an issue with the option name, your browser, and a brief description of what changed so the selector can be updated.

</details>

## Development

`scripts/build.py` joins the files in `src/` into `dist/`. Edit `src/`, never `dist/`: the build overwrites it. The built files are committed so they can be installed straight from GitHub, and CI fails when they are out of date.

```bash
npm install
python scripts/build.py          # rebuild dist/unyoutube.user.js from src/
python scripts/build.py --check  # verify the built file is up to date (CI)
npm test                         # run node:test + jsdom suite
node scripts/check-live.js       # try the built script on the real youtube.com (needs Playwright)
```

The unit tests only see our own markup, so they can't tell when YouTube renames something. `check-live.js` does: it runs every Monday in GitHub Actions and fails when an option stops having an effect. If YouTube shows a consent or bot page instead, the run is skipped with a warning.

### Project structure

| Path | Purpose |
| :--- | :--- |
| `src/modules.json` | Module list and order, shared by the build and the tests; add new files here |
| `src/core.js` | Defaults, enums/ranges, normalization, storage (`GM_getValue` / `localStorage`), Trusted Types DOM builder, navigation hooks |
| `src/i18n.js` | Portuguese menu texts, keyed by the English text |
| `src/layout.js` | Pure CSS rule builders injected at `document-start` |
| `src/live-dvr.js` | Live window math, player API / `<video>` fallback, control bar UI, keyboard shortcuts |
| `src/features.js` | Runtime behaviors (logo target, redirects, Shorts → watch, theater, loop, idle guard, expand subscriptions, autoplay off) |
| `src/shortcuts.js` | Customizable keyboard shortcuts |
| `src/playback.js` | Default speed and quality, per-channel speed, speed buttons |
| `src/filters.js` | Watched, channel, title and Subscriptions filters |
| `src/presets.js` | Era presets and preserved-setting merge logic |
| `src/backup.js` | Saved presets, export and import |
| `src/settings-panel.js` | Shadow DOM settings popover (quick toggles → categories → options), inline SVG icons, live search, top-bar gear button |
| `src/main.js` | Entry point wiring everything together |

### Adding an option

1. Add its default value to `TF.DEFAULTS` in `src/core.js` (plus `TF.ENUMS` or `TF.RANGES` if it's a select or number).
2. Add its CSS rule to `src/layout.js` (`TF.LAYOUT_RULES` for booleans, `TF.LAYOUT_VALUE_RULES` otherwise), or implement JS behavior in `src/features.js` / `src/live-dvr.js`.
3. Add a matching entry in `TF.SETTINGS_SCHEMA` in `src/settings-panel.js`.
4. Add the Portuguese texts to `TF.PT` in `src/i18n.js`, and the key to `TF.PRESET_KEEP` if built-in presets should not touch it.
5. Run `python scripts/build.py && npm test` — the test suite verifies that defaults, schema entries, and presets stay in sync.

### Contributing

- **Trusted Types compliant:** YouTube enforces Trusted Types, so `innerHTML` throws. Build all DOM nodes through `TF.el` (`createElement` / `textContent` only).
- **Safe storage normalization:** `TF.normalizeSettings` drops unknown keys, validates hex colors and enums, and clamps numeric ranges on read and write.
- **Reduce animations stays at `0s`:** with `0.01ms`, inherited properties transition level by level and YouTube freezes.
- **No external assets or build dependencies:** Settings icons are crisp inline SVGs; the script runs cleanly with zero runtime dependencies.

## Credits

Layout ideas inspired by [StarTube](https://github.com/lightbeam24/StarTube) by **lightbeam24** (MIT) and [YouTube Classic](https://codeberg.org/adamlui/youtube-classic) by **Adam Lui** and **Magma_Craft** (MIT). No code from either project is included.

## License

[MIT](LICENSE) © 2026 lucasvhol
