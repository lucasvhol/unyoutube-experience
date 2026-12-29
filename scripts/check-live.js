#!/usr/bin/env node
/* check-live.js: runs the built userscript on the real youtube.com and checks that its options still have an effect.
 * The unit tests only see our own markup, so they keep passing when YouTube renames things; this is what notices.
 * Needs Playwright (`npm install --no-save playwright && npx playwright install chromium`). Signed out, no account.
 *
 * Exit code: 0 = all good, or YouTube could not be checked (bot wall, network); 1 = an option stopped working.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const SCRIPT = fs.readFileSync(path.join(__dirname, '..', 'dist', 'unyoutube.user.js'), 'utf8');
const VIDEO = '/watch?v=jNQXAC9IVRw'; // "Me at the zoo", the oldest video on YouTube

/** Each page runs with its own settings. check() runs in the page and returns { 'what should hold': boolean }. */
const PAGES = [
  {
    name: 'search', url: '/results?search_query=python+tutorial',
    settings: { hideExplore: true, hideMoreFromYouTube: false, squareCorners: true, hideShorts: true, blockedKeywords: 'python', hideSearchRecs: true, hideMiniGuide: true },
    prepare: async (page) => { 
      const closed = () => page.evaluate(() => document.querySelector('ytd-app').hasAttribute('mini-guide-visible'));
      const setClosed = async (want) => {
        if (await closed() !== want) { await page.click('#guide-button button'); await page.waitForTimeout(2000); }
        if (await closed() !== want) throw new Error(`the sidebar did not ${want ? 'close' : 'open'}`);
      };
      await setClosed(false); // YouTube fills the sidebar when it first opens
      await setClosed(true);
      const left = await page.evaluate(() => [...document.querySelectorAll('ytd-mini-guide-renderer a, ytd-guide-renderer a')].filter((e) => e.offsetHeight).length);
      await setClosed(false);
      await page.evaluate((n) => { window.iconsLeftWhenClosed = n; }, left);
    },
    check: () => {
      const shown = (s) => [...document.querySelectorAll(s)].filter((e) => e.offsetHeight).length;
      const radius = (s) => { const e = document.querySelector(s); return e ? getComputedStyle(e).borderRadius : 'missing'; };
      return {
        'gear button stays in the top bar': shown('#unyt-gear') === 1,
        'gear button is readable in light and dark mode': (() => {
          const root = document.documentElement;
          const was = root.hasAttribute('dark');
          const light = [false, true].map((dark) => {
            root.toggleAttribute('dark', dark);
            return Number(getComputedStyle(document.getElementById('unyt-gear')).color.match(/\d+/)[0]);
          });
          root.toggleAttribute('dark', was);
          return light[0] < 60 && light[1] > 200;
        })(),
        'no icons left when the sidebar is closed': window.iconsLeftWhenClosed === 0,
        'sidebar still shows Home with Explore hidden': shown('ytd-guide-renderer ytd-guide-entry-renderer a[href="/"]') === 1,
        'sidebar links for Explore are hidden': document.querySelectorAll('ytd-guide-entry-renderer a[href="/gaming"]').length > 0
          && shown('ytd-guide-renderer a[href="/gaming"]') === 0,
        'chips are square': radius('.ytChipShapeChip') === '0px',
        'buttons are square': radius('.ytSpecButtonShapeNextHost') === '0px',
        'no Shorts in results': shown('ytd-search a[href^="/shorts/"]') === 0,
        'blocked words hide results': document.querySelectorAll('ytd-video-renderer[data-unyt-filter="hide"]').length > 0,
        'results have readable titles': !!document.querySelector('ytd-video-renderer #video-title'),
      };
    },
  },
  {
    name: 'watch', url: VIDEO,
    settings: { classicSubscribe: true, relatedSize: 'small', hideEndCards: true, watchedVideos: 'dim' },
    check: () => {
      const has = (s) => !!document.querySelector(s);
      const player = document.getElementById('movie_player');
      const sub = document.querySelector('#subscribe-button button');
      const thumb = document.querySelector('#secondary yt-lockup-view-model .ytLockupViewModelContentImage');
      return {
        'Subscribe is red': !!sub && getComputedStyle(sub).backgroundColor === 'rgb(204, 0, 0)',
        'related thumbnails are small': !!thumb && thumb.offsetWidth <= 140,
        'related videos show the channel as text': has('#secondary .ytContentMetadataViewModelMetadataText'),
        'player API for live, speed and quality': !!player && ['getProgressState', 'getVideoData', 'getPlayerResponse', 'setPlaybackRate',
          'getAvailableQualityLevels', 'setPlaybackQualityRange', 'seekToLiveHead'].every((f) => typeof player[f] === 'function'),
        'player buttons we use': ['.ytp-left-controls', '.ytp-size-button', '.ytp-autonav-toggle-button', '.ytp-remote-button'].every(has),
        'comments, sidebar and actions': ['ytd-comments#comments', '#secondary.ytd-watch-flexy', 'ytd-watch-metadata #owner', 'ytd-watch-metadata #actions'].every(has),
      };
    },
  },
  {
    name: 'channel', url: '/@Google/videos', settings: { videosPerRow: 5 },
    check: () => {
      const grid = [...document.querySelectorAll('ytd-rich-grid-renderer')].find((e) => e.offsetWidth);
      const items = grid ? [...grid.querySelectorAll('ytd-rich-item-renderer')] : [];
      const row = items.filter((e) => Math.abs(e.getBoundingClientRect().top - items[0].getBoundingClientRect().top) < 3);
      return { '5 videos per row, using the full width': row.length === 5 && items[0].offsetWidth * 5 > grid.offsetWidth * 0.75 };
    },
  },
];

class Inconclusive extends Error {}

async function open(page, url) {
  for (let attempt = 1; ; attempt++) {
    try { await page.goto(`https://www.youtube.com${url}`, { waitUntil: 'domcontentloaded', timeout: 30000 }); break; } catch (e) {
      if (attempt === 3) throw new Inconclusive(e.message.split('\n')[0]);
      await page.waitForTimeout(2000);
    }
  }
  const { host } = new URL(page.url());
  if (host !== 'www.youtube.com') throw new Inconclusive(`redirected to ${host}`); // consent page or CAPTCHA: never bypassed
  await page.waitForTimeout(9000);
  if (!await page.$('ytd-masthead #buttons')) throw new Inconclusive('YouTube did not finish loading');
}

async function run(browser, spec) {
  const context = await browser.newContext({ viewport: { width: 1500, height: 950 }, locale: 'en-US' });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.text().includes('[UnYouTube]')) errors.push(m.text()); });
    await page.addInitScript({ content: `
      window.GM_getValue = (k, d) => k === 'unyoutube.settings' ? ${JSON.stringify(spec.settings)} : d;
      window.GM_setValue = () => {}; window.unsafeWindow = window;\n${SCRIPT}` });
    await open(page, spec.url);
    if (spec.prepare) await spec.prepare(page);
    if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, `${spec.name}.png`) });
    return { ...await page.evaluate(spec.check), 'no script errors': errors.length === 0 };
  } finally { await context.close(); }
}

(async () => {
  const browser = await chromium.launch();
  const results = await Promise.allSettled(PAGES.map((p) => run(browser, p)));
  await browser.close();
  let failed = 0;
  results.forEach((r, i) => {
    const { name } = PAGES[i];
    if (r.status === 'rejected') {
      // Our own mistakes and missing elements count as failures; only an unreachable YouTube does not.
      const skip = r.reason instanceof Inconclusive;
      if (!skip) failed += 1;
      console.log(`${skip ? '::warning::SKIPPED' : '::error::FAILED'} ${name}: ${r.reason.message.split('\n')[0]}`);
      return;
    }
    for (const [what, ok] of Object.entries(r.value)) {
      if (!ok) failed += 1;
      console.log(`${ok ? 'ok     ' : '::error::FAILED'} ${name}: ${what}`);
    }
  });
  process.exitCode = failed ? 1 : 0;
})();
