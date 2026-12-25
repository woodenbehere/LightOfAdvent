#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, creates a PIN if the app asks for one, checks the footer
   version, and walks through the app the way it's used. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.css': 'text/css',
};
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'v' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({
      viewport: { width, height: 900 },
      colorScheme: scheme,
      deviceScaleFactor: 1,
    });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = async (name, full) => pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    // a fixed evening (Christmas Eve 2026), so every run, and the screenshots in the compendium, show the same Advent day
    await pg.clock.install({ time: new Date(2026, 11, 24, 19, 30) });
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    const hasPin = await pg.evaluate(
      () => !!document.getElementById('keypad') && !document.getElementById('lockScreen')?.hidden
    );
    if (hasPin) await shot('0-pin');
    if (hasPin)
      await step('create a PIN', async () => {
        for (let k = 0; k < 2; k++) {
          for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
          await pg.waitForTimeout(300); // the app checks the PIN 140 ms after the fourth digit
        }
        await pg.waitForTimeout(300);
        if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('still locked after creating a PIN');
      });
    await step('footer version', async () => {
      const v = await pg.evaluate(
        () => (document.getElementById('appVersion') || document.querySelector('footer') || document.body).textContent
      );
      if (!v.includes(want)) throw new Error(`the footer doesn't show ${want} (the version in sw.js)`);
    });
    await pg.waitForTimeout(hasPin ? 1800 : 300); // let any 'PIN saved' message fade
    /* Sample history, so the screenshots show a well-used app: generic words only, never anyone's real prayers.
       Last Advent: 18 days. This Advent: every day but two, Sundays as a family, a day in Latin, candles lit on
       their Sundays, the St. Andrew prayer most days, three reflections and a few journal entries. */
    await step('sample history', async () => {
      await pg.evaluate(() => {
        const s = blankState(),
          at = (k, h = 19) => new Date(fromDk(k).setHours(h, 30)).toISOString();
        adventDays(2025)
          .filter((k, i) => i % 3 !== 2)
          .slice(0, 18)
          .forEach(k => (s.days[k] = { at: at(k), src: 'app', lang: 'en', fam: false }));
        for (const k of adventDays(2026)) {
          if (k >= '2026-12-24' || k === '2026-12-02' || k === '2026-12-09') continue;
          const sun = fromDk(k).getDay() === 0;
          s.days[k] = {
            at: at(k),
            src: k === '2026-12-16' ? 'mark' : 'app',
            lang: k === '2026-12-20' ? 'la' : 'en',
            fam: sun,
          };
          if (k >= '2026-11-30') s.andrew[k] = 15;
        }
        [1, 2, 3, 4].forEach(w => (s.lit['2026-w' + w] = at(sundayOf(2026, w), 18)));
        s.reflections['2026-11-29'] = {
          text: 'Blessed the wreath together. A good start to Advent.',
          updatedAt: at('2026-11-29', 20),
        };
        s.reflections['2026-12-13'] = {
          text: 'Rejoice, the Lord is near. The rose candle lit at last.',
          updatedAt: at('2026-12-13', 20),
        };
        s.reflections['2026-12-19'] = {
          text: 'O Root of Jesse: come to deliver us, and tarry not.',
          updatedAt: at('2026-12-19', 20),
        };
        s.intention = 'For our family, and all who are waiting this Advent';
        s.journal = [
          {
            id: 'a1',
            text: 'For our family, and all who are waiting this Advent',
            createdAt: Date.parse(at('2026-11-28')),
            usedAt: at('2026-11-29'),
          },
          { id: 'a2', text: 'For a friend who is unwell', createdAt: Date.parse(at('2026-12-05')) },
          { id: 'a3', text: 'For travellers coming home for Christmas', createdAt: Date.parse(at('2026-12-18')) },
        ];
        s.litV2 = 1;
        localStorage.setItem(LS_KEY, JSON.stringify(s));
      });
      await pg.reload();
      await pg.waitForTimeout(300);
      if (hasPin) {
        for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
        await pg.waitForTimeout(400);
      }
      if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('still locked after reload');
      const n = await pg.evaluate(() => Object.keys(state.days).length);
      if (n < 30) throw new Error(`sample history not loaded (${n} days)`);
    });
    await shot('1-home', true);

    /* ---- Light of Advent walk-through ---- */
    const inSeason = await pg.evaluate(() => season(todayK()).kind !== 'none');
    await step("light today's candle", async () => {
      if (!inSeason) return;
      const before = await pg.evaluate(
        () => wreathState(todayK()).lit.filter(Boolean).length + (wreathState(todayK()).christ ? 1 : 0)
      );
      const ok = await pg.evaluate(() => {
        const c = document.querySelector('#homeWreath .cand.next');
        if (!c) return 'none';
        c.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        return 'tapped';
      });
      const after = await pg.evaluate(
        () => wreathState(todayK()).lit.filter(Boolean).length + (wreathState(todayK()).christ ? 1 : 0)
      );
      if (ok === 'tapped' && after <= before) throw new Error('tapping the next candle did not light it');
      await pg.evaluate(() => {
        badgeQueue = [];
        $('badgeOverlay').hidden = true;
      });
    });
    await shot('2-wreath');
    await pg.evaluate(() => document.querySelectorAll('.toast').forEach(t => (t.hidden = true))); // keep its message out of the next screenshots
    await step('open the prayers and say three', async () => {
      await tap('#prayBtn');
      await pg.waitForTimeout(250);
      if (await pg.evaluate(() => $('prayOverlay').hidden)) throw new Error('the prayers did not open');
      if (!inSeason) return;
      await pg.evaluate(() => {
        document.querySelector('#prayBody > details').open = true;
      });
      for (let i = 0; i < 3; i++) {
        await pg.evaluate(() => stepBead(1));
        await pg.waitForTimeout(500);
      }
      const said = await pg.evaluate(() => rowKeys().reduce((a, k) => a + rowCount(k), 0));
      if (said !== 3) throw new Error(`expected 3 prayers said, found ${said}`);
    });
    await shot('3-prayers');
    await step('Latin hides the DR | WEB switch', async () => {
      await tap('#langBtn');
      await pg.waitForTimeout(200);
      if (!(await pg.evaluate(() => $('bibleBtn').hidden))) throw new Error('DR | WEB still showing in Latin');
      await shot('4-latin');
      await tap('#langBtn');
    });
    await step('close and reopen picks up where you left off', async () => {
      if (!inSeason) return;
      await tap('#prayClose');
      await pg.evaluate(() => openPrayers(todayK()));
      await pg.waitForTimeout(300);
      const gap = await pg.evaluate(() => {
        const sl = [...document.querySelectorAll('#prayBody .next-slot')].find(x => x.innerHTML);
        const sec = sl && sl.closest('#prayBody > details');
        if (!sec || !sec.open) return null;
        const sh = document.querySelector('#prayOverlay .sheet');
        return Math.round(
          sec.getBoundingClientRect().top -
            sh.getBoundingClientRect().top -
            sh.querySelector('.sheet-head').offsetHeight
        );
      });
      if (gap === null || Math.abs(gap - 4) > 2) throw new Error(`next prayer not under the header (gap ${gap})`);
    });
    await step('calendar day, journal and an achievement', async () => {
      await tap('#prayClose');
      await pg.evaluate(() => openCalDay(todayK()));
      await pg.waitForTimeout(200);
      if (await pg.evaluate(() => $('calDayOverlay').hidden)) throw new Error('calendar day did not open');
      await shot('5-calendar-day');
      await tap('#calDayClose');
      await tap('#journalBtn');
      await pg.waitForTimeout(200);
      if (await pg.evaluate(() => $('journalOverlay').hidden)) throw new Error('journal did not open');
      await shot('6-journal');
      await tap('#journalClose');
      await pg.evaluate(() => showBadges([BADGES[0]], false));
      await pg.waitForTimeout(200);
      if (await pg.evaluate(() => $('badgeOverlay').hidden)) throw new Error('achievement card did not open');
      await shot('7-achievement');
      await tap('#badgeOk');
    });
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
