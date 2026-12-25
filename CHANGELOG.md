# Changes

Newest first. Each version matches the footer and the cache name in sw.js.

## v11 — 2026-12-25

Fixes for the problems the Code Compendium found:

- **Restoring a backup asks first** when the phone already has history, saying what the backup and the phone each hold ("18 days prayed… 23 days prayed and 3 reflections"), as Rose Garden of Mary does.
- **A candle lit on an earlier day stays lit**: only a candle lit today can be taken back. Taking back Sunday's candle on Wednesday used to put Sunday to Tuesday in the dark and could remove First Candle or All Four Lit.
- **The Christ candle can be lit on Christmas Eve** from 4 PM, once the fourth candle burns, for the vigil or after Christmas Eve Mass. It stays lit on Christmas Day.
- **Clearing history, or erasing after a forgotten PIN, also clears today's prayer taps.**
- **Latin**: the candle messages and the Unmark question are in Latin with the prayers; three Latin words corrected (*Sequitur* for "Next", *Prospectus* for "A preview", *coepit*). The Latin written for the app still wants a reader who knows ecclesiastical Latin.
- **"Advents with prayer"** replaces "Advents prayed" (the Advents medals need 7 days in each), and the past Advents list says **Last Advent** from January.
- **Reflection medals keep their dates** when an old reflection is edited (reflections now keep when they were first written).
- **The St. Andrew row wraps** into two lines of 8 and 7 on phones, so each cross is about 36 px to tap on a folded Samsung.
- Removed styles and script left over from sibling apps; two stylesheets renamed to say what they hold (cards and links; footer links).
- The compendium is updated to match: every changed explanation rewritten, a Christmas Eve choice in the "which candles" live example, new screenshots.

## v10 — 2026-12-24

- The **Code Compendium** (`compendium/`): every line of the app explained, in 8 parts and 18 chapters, with 14 live examples you can edit and run (the Advent dates for any year, every day of an Advent with its title and reading, the wreath week by week, which candles burn when, all 26 medals, how fast a 4-digit PIN falls…), screenshots with sample history beside the code, search, and a list of 11 problems found while writing it. It installs as its own app, with a CC seal on the crown of light.
- The app's service worker leaves the compendium to its own service worker.
- The smoke test runs on a fixed day (Christmas Eve 2026) with sample history, for steady screenshots. Two files split where they held more than their name said (saving, and the reflection star). The built app is unchanged apart from the version.

## v9 — 2026-12-24

- The code is now laid out for VS Code: `src/` holds one file per feature, the prayer texts and Scripture sit in `src/js/data/`, and `index.html` is built from them (minified). Nothing changes in the app itself: the built script is identical to v8's apart from the version.
- Tools: build (with standalone and blank copies), code map, version bump, lint, smoke test, and a CI check on every push.

## v8 — 2026-12-14

- Sturdier game controller scrolling; D-pad up and down also scroll.

## v7 — 2026-12-14

- The right stick on a game controller scrolls long prayers.

## v6 — 2026-12-14

- Circle on a game controller goes back one prayer.

## v5 — 2026-12-14

- PlayStation controller support: ✕ = next prayer, D-pad left = back.

## v4 — 2026-12-13

- Tap or swipe icon rows for every prayer (the same icons as Rose Garden of Mary), a next-prayer swipe box, and pick up where you left off.

## v3 — 2026-12-03

- DR | WEB switch for the Scripture readings (World English Bible, public domain).

## v2 — 2026-11-29

- Praying a day lights that week's candle; lining numerals in the stats.

## v1 — 2026-11-29

- Light of Advent: the Advent wreath prayer app.
