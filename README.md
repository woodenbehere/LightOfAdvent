# Light of Advent

An Advent wreath prayer companion for the phone. The Advent season is worked out from the phone's clock (the First Sunday of Advent through Christmas Eve). The wreath lights week by week, and each day's prayers come in English or Latin: Scripture (Douay-Rheims, World English Bible or the Vulgate), the candle prayer, the Sunday collect, the O Antiphons, the Our Father, Hail Mary and Glory Be, the Alma Redemptoris Mater and the St. Andrew Christmas Novena. Tap or swipe through them one at a time, or use a game controller. Family mode marks Leader and All. You can keep a calendar of Advent days, streaks, past Advents, reflections, an intentions journal and achievements. Everything stays on the phone. It works offline, installs to the home screen, and can be locked with a PIN.

Use it: https://woodenbehere.github.io/LightOfAdvent/

Jacoby / Parden Web Apps 2026

**Code Compendium:** https://woodenbehere.github.io/LightOfAdvent/compendium/ explains every line of the code, with live examples you can edit and run (the Advent dates for any year, the wreath week by week, all 26 medals…). It installs as its own app (the crown of light with a CC seal).

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head and all the markup
  css/NNNN-name.css        the styles, one file per part of the page
  js/data/                 the words: English and Latin prayers, Scripture (Douay-Rheims, Vulgate, World English Bible)
  js/core/                 setup, saved data, dates, days prayed and streaks, render()
  js/season/               the Advent season from the phone's clock: First Sunday, weeks, day titles, readings
  js/wreath/               the wreath drawn in SVG, and lighting the candles
  js/home/                 the home screen: today, intention, stats, Advent calendar, past Advents, reflections
  js/badges/               achievements and medals
  js/prayers/              the prayer sheet: icon rows, next-prayer box, swipe, game controller, finish, resume
  js/ui/                   confirm box, pop-ups, toasts
  js/app/                  theme, backup, journal, install, PIN lock, start-up
  types/app.d.ts           the shape of the saved data, for autocomplete
tools/                     build, code map, version bump, smoke test
CODEMAP.md                 every file and every function, with links (generated)
compendium/                the Code Compendium app (built; its data is generated)
docs/compendium/           the compendium's chapters and explanations (written by hand)
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script. So a function in `home/` can call one in `wreath/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

**[CODEMAP.md](CODEMAP.md)** lists every file and every top-level name with a link to its line. In VS Code, Ctrl+P and a file name, or Ctrl+Shift+O and a function name, gets you anywhere fast.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, standalone copies, lint, code map, and a local server.
- Saving a `.js` or `.css` file formats it with Prettier.
- `index.html` and `CODEMAP.md` open read-only, as a reminder that they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/build.mjs --copies` | Also write `dist/LightOfAdvent-standalone.html` and `-blank.html` (open from phone files) |
| `node tools/version.mjs` | Bump the version (in `sw.js`; the footer follows) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/smoke.mjs` | Open the app at 344, 390 and 884 px in light and dark and walk through it |

### Releasing a change

1. Edit `src/`.
2. `node tools/version.mjs` (bumps `sw.js` and rebuilds).
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/smoke.mjs`.
4. Update the compendium: `node tools/compendium.mjs --status` lists explanations to review; see CLAUDE.md.
5. Add a line to `CHANGELOG.md`, commit and push. GitHub runs the same checks on every push.

### Where to change things

- **Prayer wording:** `src/js/data/0010-prayers-en.js` (English) and `0020-prayers-la.js` (Latin).
- **Scripture for each day:** `src/js/data/0030-readings-dr-vulgate.js` and `0040-readings-web.js`.
- **Which reading on which day, and the day titles:** `src/js/season/0200-advent-season.js`.
- **The wreath's look:** `src/js/wreath/0400-wreath-drawing.js`; when candles burn: `0410-wreath-lighting.js`.
- **Which prayers are in the sheet, and their icons:** `src/js/prayers/0810-draw-prayers.js` and `0820-icon-rows.js`.
- **Achievements:** `src/js/badges/0700-achievements.js`.
- **Colours** (light and dark): the top of `src/css/0010-theme-and-layout.css`.
