---
title: How the code is laid out
summary: One page built from 41 small script files and 18 stylesheets, run in number order in one shared scope.
---
The app is one web page, `index.html`, but nobody edits it: it's **built** from the files in `src/`. They're small, named for what they do, and kept in folders by area.

| Folder | What's in it |
|---|---|
| `src/index.template.html` | the page: its head and all the markup |
| `src/css/` | 18 stylesheets, joined in number order |
| `src/js/data/` | the words: prayers in English and Latin, Scripture in three Bibles |
| `src/js/core/` | setup, saved data, dates, days prayed, drawing the home screen |
| `src/js/season/` | the Advent calendar |
| `src/js/wreath/` | the wreath |
| `src/js/home/` | the home screen's cards |
| `src/js/ui/` | shared pop-ups and messages |
| `src/js/badges/` | achievements |
| `src/js/prayers/` | the prayers sheet |
| `src/js/app/` | theme, backup, journal, install, PIN, start-up |

## One scope, in number order

Every script file starts with a number: `core/0100-setup.js`, `season/0200-advent-season.js`, `prayers/0810-draw-prayers.js`. The build puts them together **in number order, across all folders**, into one script, exactly as if it had been written as one. So a function in `home/` can call one in `wreath/` with no imports, and the numbers say what runs first.

That's why the season (0200) sits between two core files (0120 and 0300): the code that counts days prayed uses the season, so it must come later. Functions can be called from anywhere (JavaScript lifts them to the top), but code that **runs** at once, such as `let state = blankState()` or the start-up at the very end, must come after what it uses.

Numbers go up in tens, so a new file can slip in between two others without renaming anything.

## Finding your way

- **CODEMAP.md** in the repo lists every file and every top-level name, with links.
- In VS Code, **Ctrl+P** and a file name, or **Ctrl+Shift+O** and a function name.
- In this book, every name in the code is a link to where it's defined.
