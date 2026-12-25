---
title: Setup and the saved data
summary: The version, the PIN setting, storage keys, three small helpers, and loading what's saved on the phone.
---
The first code after the words. Everything here is used all over the app.

@@ ^
The file's title. Until version 11 a line from the single-file days followed it, marking the end of the editable texts (which now live in the [[data]] folder); it was removed as a leftover.

@@ APP_VERSION
**`APP_VERSION`** is filled in by the build from `VERSION` in [[sw.js]], so the footer and the offline cache always agree. See [[build-and-tools|The build and the tools]].

@@ REQUIRE_PIN
**`REQUIRE_PIN`**: when `true`, the app asks for a PIN to be created on first opening. The blank copy is built with it set to `false`, so a person given that copy can start straight away and set a PIN later.

@@ LS_KEY
The names under which the app keeps things in the phone's storage: the saved data (**`LS_KEY`**), the theme and the PIN. Settings such as the language use `LS_KEY` plus a suffix (`-lang`, `-fam`, `-bible`, `-fs`, `-sec`, `-rows`); [[saved-data|The saved data]] lists them all.

@@ $
**`$(id)`** finds an element by its id: the app's shorthand for `document.getElementById`.

@@ esc
**`esc(s)`** makes text safe to put inside HTML, turning `&`, `<`, `>` and `"` into entities. Anything typed by the person (an intention, a reflection) goes through it, so typing `<b>` shows `<b>` rather than making text bold.

@@ uidGen
**`uidGen()`** makes a short unique id for a journal entry: the time in base 36 plus five random characters.

@@ ANDREW_N
Two numbers kept in one place: **`ANDREW_N`**, the 15 times a day the St. Andrew prayer is said, and **`ADVENT_PRAYED_MIN`**, the 7 days an Advent needs to count toward the "Advents in a row" achievements.

@@ blankState
**`blankState()`** is what a new phone starts with: no days, no candles, no St. Andrew counts, no reflections, no intention, an empty journal and no achievements. It's also the base a restored backup is laid on, so a field added in a later version is never missing. The full shape is in [[src/types/app.d.ts]].

@@ state
**`state`** is the whole saved history in memory. It's loaded once here: the text in storage is parsed, checked to have a `days` object, and laid over a blank state. If storage is empty, unreadable or blocked, the app simply starts blank rather than failing.
