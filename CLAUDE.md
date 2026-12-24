# Light of Advent — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand**. A hand edit is overwritten by the next build, and CI fails while index.html and src/ disagree.

## Releasing a change

1. Edit `src/` (prayer texts and Bible verses are in `src/js/data/`). New files: `src/js/<folder>/NNNN-name.js`, numbered to run in the right place, starting with a one-line `/* title */` comment.
2. `node tools/version.mjs` bumps `VERSION` in `sw.js` and rebuilds; the footer and `APP_VERSION` follow it automatically.
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs` (all must pass), then look at the screenshots in `smoke-out/`.
4. **Update the Code Compendium** (`compendium/`, explanations in `docs/compendium/`). It must match every change:
   - `node tools/compendium.mjs --status` lists files with no explanation and explanations whose code changed.
   - Re-read each stale block's code, rewrite the explanation where it's no longer true, then `node tools/compendium.mjs --accept=<path>`. Never accept without re-reading.
   - New files get a new explanation file (and a place in `docs/compendium/book.json` if they're in a new folder); problems or ideas found go in `docs/compendium/issues.md`, and fixed ones come off it.
   - Live examples (```try blocks in chapters) take their code from src/js on every build: if a shown function changed, re-read the example's text and "Things to try". `node tools/try-check.js` runs them all.
   - Screenshots: `node tools/smoke.mjs --out=/tmp/smk`, then `python3 tools/compendium-shots.py /tmp/smk`.
   - `node tools/compendium.mjs` to rebuild; `--check` must pass (CI runs it).
5. Add a section to `CHANGELOG.md`.
6. Commit and push to `main`. CI runs the build check, the compendium check, lint, the smoke test and the live examples.
7. `node tools/build.mjs --copies` writes the standalone and blank copies to `dist/` for JD.
