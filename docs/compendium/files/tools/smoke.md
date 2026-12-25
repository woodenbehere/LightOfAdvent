---
title: The smoke test
summary: Opens the built app in headless Chrome at three phone widths, in light and dark, and walks through it.
---
Run with `node tools/smoke.mjs` (and by CI on every push). It fails on any script error, and its screenshots are the ones in this book.

@@ ^
It finds Playwright and Chrome, and makes a folder for the screenshots (`smoke-out/`, or `--out=`).

@@ "const TYPES"
A tiny web server for the repo folder, so the app loads as it does on GitHub Pages, with its service worker and manifest.

@@ "const browser"
For each width, **344** (Samsung folded), **390** (iPhone) and **884** (Samsung unfolded), and each of light and dark, it opens a fresh browser with Google Fonts blocked (the sandbox can't reach them, and the app must cope). Its clock is set to **Christmas Eve 2026, 7:30 PM**, so every run tests the same Advent day and the screenshots in this book don't change with the date it ran. Script errors are collected. `step` runs one part and records a failure without stopping; `shot` takes a screenshot; `tap` clicks through the app's own code, so a pop-up can't block it.

@@ "const hasPin"
If the lock screen asks for a PIN, it creates one (1234, twice, waiting for the app's 140 ms check), then checks the footer shows the version in [[sw.js]].

@@ "await step('sample history'"
Then it gives the app a **sample history**, so the screenshots show a well-used app: 18 days of last Advent; every day of this Advent but two, with Sundays as a family, one day in Latin and one marked from a booklet; the candles lit on their Sundays; the St. Andrew prayer said 15 times most days; three reflections, an intention and three journal entries. The words are generic: never anyone's real prayers. It reloads, enters the PIN, and checks the history loaded.

@@ "/* ---- Light of Advent walk-through ---- */"
The app's own walk-through:

1. **Light today's candle**, in season: tap the candle waiting to be lit and check one more burns. At 7:30 PM on Christmas Eve, with the fourth candle already lit in the sample history, that's the white Christ candle. Its message is then hidden so it doesn't cover the later screenshots.
2. **Open the prayers and say three**: open the first section and step three prayers; check three are counted.
3. **Latin hides the DR | WEB switch**.
4. **Close and reopen picks up where you left off**: the next prayer's section must be open, about 4 px under the header.
5. **Calendar day, journal and an achievement**: open each and check it shows.

With the clock fixed on Christmas Eve, every step runs; if the clock line is removed, the steps that need the Advent season are skipped outside it.

@@ "await ctx.close();"
After all six, it reports every problem found, or "smoke test passed".
