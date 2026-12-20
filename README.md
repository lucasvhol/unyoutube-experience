<div align="center">
  <img src="./assets/icon.png" alt="UnYouTube Experience" width="112" />
  <h1>UnYouTube Experience</h1>
  <p><strong>Customize YouTube's look, cut the clutter, and rewind livestreams — without replacing YouTube's player.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/version-0.5.0-e5302f?style=flat-square" alt="Version 0.5.0" />
    <img src="https://img.shields.io/badge/license-MIT-3b82f6?style=flat-square" alt="MIT License" />
    <img src="https://img.shields.io/badge/56_options_%2B_3_presets-2ea44f?style=flat-square" alt="56 options and 3 presets" />
    <img src="https://img.shields.io/badge/runs_at-document--start-555555?style=flat-square" alt="Runs at document-start" />
    <img src="https://img.shields.io/badge/Tampermonkey_%7C_Violentmonkey-ready-00485b?style=flat-square" alt="Tampermonkey and Violentmonkey ready" />
  </p>

  <p>
    <a href="https://raw.githubusercontent.com/lucasvhol/unyoutube-experience/main/unyoutube.user.js"><strong>Install Userscript</strong></a> ·
    <a href="#why-unyoutube">Why UnYouTube</a> ·
    <a href="#livestream-rewind-dvr">Live DVR</a> ·
    <a href="#presets">Presets</a> ·
    <a href="#all-options">All Options</a> ·
    <a href="#development">Development</a>
  </p>
</div>

---

UnYouTube Experience is a lightweight userscript that gives you **56 instant-apply settings** and **3 era-inspired presets** layered right on top of YouTube's current web app. Clean up Shorts and recommendations, switch to a sharper classic look, automate theater mode or redirects, and get dedicated rewind controls on livestreams — all with zero layout flicker on load.

## Why UnYouTube?

Projects like [StarTube](https://github.com/lightbeam24/StarTube) (MIT) recreate older YouTube eras through the closed-source V3 client, which swaps in older player builds. That swap is likely why StarTube users lose livestream rewind. UnYouTube takes a different trade-off: **keep YouTube's native player and page architecture intact, and restyle around it.**

| | Default YouTube | V3 / Legacy Client Replacements | **UnYouTube Experience** |
| :--- | :---: | :---: | :---: |
| **Native current player** | Yes | No (older player build) | **Yes** |
| **Livestream rewind (DVR)** | Scrub bar only | Often broken | **Full controls + shortcuts** |
| **Visual customization** | Minimal | Deep era recreation (`watch4`–`watch8`, `Channels3`) | **56 CSS/JS tweaks + 3 era-ish presets** |
| **No flash of default layout** | — | Varies | **Yes (`document-start` CSS)** |
| **Open-source, single file** | — | Depends on closed-source V3 | **Yes (plain JS + CSS, MIT)** |

> **Scope note:** True pixel-for-pixel legacy layouts (`watch4`–`watch8`, `Channels3`, old player builds) require replacing YouTube's client and player, which are intentionally out of scope here.

---

## Install

1. Install a userscript manager: [**Tampermonkey**](https://www.tampermonkey.net/) or [**Violentmonkey**](https://violentmonkey.github.io/).
2. Open the raw script: [**`unyoutube.user.js`**](https://raw.githubusercontent.com/lucasvhol/unyoutube-experience/main/unyoutube.user.js) and click **Install**.
3. Open YouTube and launch the settings menu in any of three ways:
   - Click the **gear button** in YouTube's top bar (next to notifications) for the **quick menu** of on/off toggles
   - Press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd> for the quick menu, or <kbd>Alt</kbd>+<kbd>U</kbd> for all settings
   - Open your userscript manager menu → **UnYouTube quick menu** / **UnYouTube settings**

---

## Highlights

### Livestream Rewind (DVR)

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

---

### Quick Menu

A compact popover under the gear button with every **Hide** option plus *Turn off autoplay* and the Home redirect, in a two-column grid that fits on one screen. Toggles apply instantly; <kbd>Esc</kbd> or a click outside closes it, and **All settings** opens the full dialog. Prefer the full dialog on the gear? Set **Menu → Gear button opens → All settings**.

### Settings Menu

Designed to feel native and never get in your way:

- **Instant apply, no Save button** — toggle any switch, drag any slider, or pick a preset and watch the page update immediately.
- **Live search** — filters across section names, option labels, descriptions, *and* choice names (e.g., searching `Arial` finds Font; searching `DVR` finds Rewind controls).
- **Theme-aware** — **Auto** follows YouTube's dark mode automatically, or lock it to **Light** or **Dark**.
- **Isolated UI** — rendered inside an open Shadow DOM so YouTube's CSS can't break the menu and the script's styles can't leak onto YouTube.
- **Keyboard-friendly** — arrow keys / <kbd>Home</kbd> / <kbd>End</kbd> move between sections, <kbd>Tab</kbd> stays trapped inside the modal, YouTube's hotkeys (<kbd>K</kbd>, <kbd>J</kbd>, <kbd>L</kbd>, <kbd>F</kbd>, <kbd>/</kbd>) are suppressed while open, and <kbd>Esc</kbd> clears search first before closing.
- **Safe resets** — reset a single section from its footer, or restore all 56 settings from the **Presets** tab.

---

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
> - Livestream DVR settings & menu preferences (theme, top-bar gear button)

---

## All Options

Pure CSS options inject at **`document-start`** so you never see a flash of the default layout. Options marked **`JS`** use lightweight runtime behavior.

### Hide
Grouped into **Feeds and search**, **Watch page**, and **Top bar and sidebar** (also all in the quick menu).

| Option | Default | What it does |
| :--- | :---: | :--- |
| **Home feed** | Off | Home shows an empty page instead of the recommendation grid and chips |
| **Shorts** | Off | Removes Shorts shelves, Home/channel tabs, sidebar entries, and search results |
| **Mixes** | Off | Hides auto-generated "Mix" playlists in feeds, search, and related |
| **Recommendations in search results** | Off | Hides "People also watched", "For you", and shelf rows in search |
| **Related videos** | Off | Clears the recommendation list on watch pages |
| **Whole right sidebar** | Off | Hides the entire right column: related, playlist, and chat |
| **Comments** | Off | Hides the comment section below videos |
| **Live chat** | Off | Hides the live chat panel |
| **Playlist panel** | Off | Hides the playlist/queue panel on watch pages |
| **End screen and info cards** | **On** | Hides end-screen video grids and corner info-card teasers |
| **Everything below the player** | Off | Hides title, channel row, buttons, and description |
| **Channel and Subscribe row** | Off | Hides the channel name, avatar, and Subscribe button |
| **Like, Share and Save buttons** | Off | Hides the action bar under the video |
| **Description** | Off | Hides the description box |
| **Merch, tickets and offers** | Off | Hides merch shelves, ticket and offer modules |
| **Fundraisers** | Off | Hides donation shelves |
| **Ambient mode glow** | **On** | Turns off the colored glow behind the player |
| **Whole top bar** | Off | Hides the masthead (<kbd>Alt</kbd>+<kbd>U</kbd> / <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd> still open the menus) |
| **Notification bell** | Off | Hides the notifications button |
| **Subscriptions** | Off | Hides Subscriptions sidebar entries and the Subscriptions feed |
| **Explore / Trending** | Off | Hides the Explore section and Trending entries |
| **"More from YouTube"** | Off | Hides the Music/Kids/Premium sidebar section |
| **Logo Doodles** | Off | Hides holiday/event logo animations and keeps the standard logo |

### Look
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Square thumbnails, buttons and chips** | Off | Removes rounded corners across cards, buttons, dialogs, search box, and chips |
| **Square player corners** | Off | Removes rounded corners from the video player |
| **Square avatars** | Off | Gives channel and profile avatars crisp `2px` corners |
| **Font** | Default | Overrides UI font with **Roboto** or **Arial** (player text untouched) |
| **UI scale** | `100%` | Zooms the interface from `80%` to `130%` (step `5%`) |
| **Videos per row on Home** | Auto (`0`) | Locks the Home grid to `1`–`8` columns |
| **Progress bar color** | Default | Custom hex color for playback bar, scrubber, volume handle, and watched bars |
| **Classic loading spinner** | Off | Replaces the buffering animation with a simple rotating ring |
| **Reduce animations** | Off | Disables UI transition and animation delays (player untouched) |

### Top Bar
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Compact height** | Off | Slims the top masthead down to `48px` |
| **Shadow under the bar** | Off | Restores a subtle drop shadow beneath the header |
| **Wider search box** | Off | Expands the search field up to `900px` |
| **Logo opens** `JS` | Home | Routes clicks and middle-clicks on the logo to Home, Subscriptions, History, or Watch later |
| **Opening Home goes to** `JS` | Home | Redirects bare `/` loads straight to `/feed/subscriptions` |
| **Create button** | Default | Shows full button, **Icon** only, or **Hidden** |
| **Hide voice search** | Off | Removes the microphone button beside the search bar |

### Sidebar
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Hide the collapsed icon sidebar** | Off | Removes the left mini guide and reclaims its horizontal margin |
| **Auto-expand subscriptions** `JS` | Off | Automatically clicks "Show more" in Subscriptions when the sidebar opens |

### Watch Page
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

### Livestreams & Menu
| Option | Default | Range / Choices |
| :--- | :---: | :--- |
| **Rewind controls** `JS` | **On** | On / Off |
| **Short skip** | `10s` | `1–60s` |
| **Long skip** | `60s` | `5–600s` (step `5s`) |
| **Snap to live within** | `3s` | `0–30s` |
| **Menu theme** | Auto | Auto / Light / Dark |
| **Gear button in the top bar** | **On** | On / Off (<kbd>Alt</kbd>+<kbd>U</kbd> always works) |
| **Gear button opens** | Quick menu | Quick menu / All settings |

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| <kbd>Alt</kbd>+<kbd>U</kbd> | Toggle the UnYouTube settings menu |
| <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd> | Toggle the quick menu |
| <kbd>Alt</kbd>+<kbd>←</kbd> | Rewind livestream by the long skip interval |
| <kbd>Alt</kbd>+<kbd>→</kbd> | Forward livestream by the long skip interval |
| <kbd>Alt</kbd>+<kbd>End</kbd> | Jump back to the live edge |
| <kbd>↑</kbd> / <kbd>↓</kbd> / <kbd>←</kbd> / <kbd>→</kbd> / <kbd>Home</kbd> / <kbd>End</kbd> | Move between settings sections (when focused in the sidebar) |
| <kbd>Esc</kbd> | Clear search query, then close settings |

---

## FAQ & Troubleshooting

<details>
<summary><strong>Why are the livestream rewind buttons greyed out?</strong></summary>

The streamer disabled DVR for that broadcast (or the stream's seekable window is shorter than 30 seconds). When DVR is off, the buttons are disabled and hovering over the live badge explains why.
</details>

<details>
<summary><strong>I hid the gear button in the top bar — how do I open settings?</strong></summary>

Press <kbd>Alt</kbd>+<kbd>U</kbd> on any YouTube page, or open your userscript manager extension icon and click **UnYouTube settings**.
</details>

<details>
<summary><strong>Does it work on mobile YouTube (<code>m.youtube.com</code>)?</strong></summary>

The script matches both `www.youtube.com` and `m.youtube.com`, though the CSS layout rules and player hooks are built primarily for desktop YouTube (`ytd-*` components and `#movie_player`).
</details>

<details>
<summary><strong>A setting stopped matching after a YouTube update. What should I check?</strong></summary>

YouTube frequently rolls out A/B tests and renames DOM elements or classes. Open an issue with the option name, your browser, and a brief description of what changed so the selector can be updated.
</details>

---

## Development

Source files live in `src/` and are concatenated into `unyoutube.user.js` by `build.py`. The built file is committed so users can install directly from GitHub.

### Module Overview

| File | Responsibility |
| :--- | :--- |
| `src/core.js` | Defaults, enums/ranges, normalization, storage (`GM_getValue` / `localStorage`), Trusted Types DOM builder, navigation hooks |
| `src/layout.js` | Pure CSS rule builders injected at `document-start` |
| `src/live-dvr.js` | Live window math, player API / `<video>` fallback, control bar UI, keyboard shortcuts |
| `src/features.js` | Runtime behaviors (logo target, redirects, Shorts → watch, theater, loop, idle guard, expand subscriptions, autoplay off) |
| `src/presets.js` | Era presets and preserved-setting merge logic |
| `src/settings-panel.js` | Shadow DOM settings dialog, inline SVG icons, live search, keyboard navigation, top-bar gear button |
| `src/quick-menu.js` | Compact quick-toggle popover (gear / <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd>) |
| `src/main.js` | Entry point wiring everything together |

### Build & Test

```bash
npm install
python build.py          # rebuild unyoutube.user.js from src/
python build.py --check  # verify the built file is up to date (CI)
npm test                 # run node:test + jsdom suite
```

### Adding a New Option

1. Add its default value to `TF.DEFAULTS` in `src/core.js` (plus `TF.ENUMS` or `TF.RANGES` if it's a select or number).
2. Add its CSS rule to `src/layout.js` (`TF.LAYOUT_RULES` for booleans, `TF.LAYOUT_VALUE_RULES` otherwise), or implement JS behavior in `src/features.js` / `src/live-dvr.js`.
3. Add a matching entry in `TF.SETTINGS_SCHEMA` in `src/settings-panel.js`.
4. Run `python build.py && npm test` — the test suite verifies that defaults, schema entries, and presets stay in sync.

### Implementation Constraints

- **Trusted Types compliant:** YouTube enforces Trusted Types, so `innerHTML` throws. Build all DOM nodes through `TF.el` (`createElement` / `textContent` only).
- **Safe storage normalization:** `TF.normalizeSettings` drops unknown keys, validates hex colors and enums, and clamps numeric ranges on read and write.
- **No external assets or build dependencies:** Settings icons are crisp inline SVGs; the script runs cleanly with zero runtime dependencies.

---

## Credits

Layout ideas inspired by [StarTube](https://github.com/lightbeam24/StarTube) by **lightbeam24** (MIT) and [YouTube Classic](https://codeberg.org/adamlui/youtube-classic) by **Adam Lui** and **Magma_Craft** (MIT). No code from either project is included.

## License

[MIT](LICENSE) — © lucasvhol
