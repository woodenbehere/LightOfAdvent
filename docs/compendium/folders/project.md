---
title: The project folder
summary: The page template, the service worker, the manifest, the build tools and the settings.
---
Everything that isn't the app's script or styles: the page it's built into, what makes it installable and work offline, and the tools that build and check it. The chapter [[build-and-tools|The build and the tools]] explains how they fit together.

| File | What it is |
|---|---|
| [[src/index.template.html]] | the page: its head and all the markup |
| [[sw.js]] | the service worker: works offline, picks up new versions |
| [[manifest.webmanifest]] | name, colours and icons for installing |
| [[src/types/app.d.ts]] | the shape of the saved data, for VS Code |
| [[tools/build.mjs]] | builds `index.html`, and the standalone copies |
| [[tools/version.mjs]] | bumps the version |
| [[tools/codemap.mjs]] | writes CODEMAP.md |
| [[tools/smoke.mjs]] | opens the app at three widths and walks through it |
| [[tools/compendium.mjs]], [[tools/tries.mjs]], [[tools/try-check.js]], [[tools/compendium-shots.py]] | build this book, its live examples and screenshots |
| [[eslint.config.mjs]], [[package.json]], [[.github/workflows/check.yml]] | lint rules, the tool list, and the checks GitHub runs on every push |
