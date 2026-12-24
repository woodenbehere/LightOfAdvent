---
title: The build and the tools
summary: How src/ becomes index.html, where the version lives, and the checks that run on every push.
---
The tools are small Node scripts in `tools/`. None of them is part of the app; they make it and check it.

| Command | What it does |
|---|---|
| `node tools/build.mjs` | joins the stylesheets and scripts in number order, minifies them (names kept, so the browser console still knows `state`), fills in the version and writes `index.html` |
| `node tools/build.mjs --dev` | the same, not minified, easier to debug |
| `node tools/build.mjs --copies` | also writes the **standalone** copy (icons inside, opens straight from the phone's files) and the **blank** copy (no PIN until one is set) to `dist/` |
| `node tools/build.mjs --check` | fails if `index.html` doesn't match `src/`: a hand edit is caught |
| `node tools/version.mjs` | bumps the version and rebuilds |
| `node tools/codemap.mjs` | writes CODEMAP.md, and the list of names the linter knows |
| `npx eslint src/js` | catches mistakes such as a misspelt name |
| `node tools/smoke.mjs` | opens the app in Chrome at 344, 390 and 884 px, light and dark, and walks through it |
| `node tools/compendium.mjs` | builds this book |

## The version lives in one place

`const VERSION = "lightofadvent-v9"` in [[sw.js]] is the only place the version is written. The build copies the number into the footer and [[APP_VERSION]]. The service worker uses the same name for its offline cache, so a new version always means phones fetch the new files.

## On every push

GitHub runs [[.github/workflows/check.yml]]: the build check, the lint, the smoke test, this book's check, and every live example. A red cross on a commit means one of them failed.

## Restructured, not rewritten

Until version 8, the app was one hand-written `index.html`. Version 9 split it into these files. The script and stylesheet built from them were checked to be **identical** to version 8's once minified, so the split changed nothing in how the app runs.
