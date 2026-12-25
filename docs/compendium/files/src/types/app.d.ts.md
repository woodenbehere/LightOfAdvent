---
title: The shape of the saved data
summary: Types for VS Code's autocomplete and hover; the build ignores this file.
---
This file isn't part of the app. It describes [[state]] so that VS Code can complete names and show what each field means when you hover over it (`/** @type {AppState} */` above `let state` connects them). The chapter [[saved-data|The saved data]] explains each part.

@@ ^
The storage keys, for reference.

@@ "interface DayPrayed"
**One day prayed**: when, how (`app` from the Amen button, `mark` from a booklet), the language and whether it was prayed as a family.

@@ "interface Reflection"
A reflection's text, when it was first written (`createdAt`, which dates the reflection medals; missing on reflections from before version 11) and when it was last saved.

@@ "interface JournalEntry"
An intentions journal entry: its id, text, when it was added and when it was last brought to the wreath.

@@ "interface AppState"
The whole history: days, candles lit (`2026-w1` to `2026-w4`, and `2026-c` for the Christ candle), St. Andrew counts, reflections, the intention, the journal, achievements with the time each was earned, and the version-2 catch-up flag.
