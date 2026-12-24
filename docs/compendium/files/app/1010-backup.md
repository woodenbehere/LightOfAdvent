---
title: Backups
summary: Save the whole history to a file, and restore it on this phone or another.
---
Everything lives on the phone, so a backup file is the way to keep it safe or move it to a new phone. The chapter [[pin-backup-offline|The PIN, backups, installing and working offline]] explains it.

@@ ^
**Save a backup** turns [[state]] into readable JSON and downloads it as `light-of-advent-backup-2026-12-24.json`: every day prayed, candle, St. Andrew count, reflection, the intention, the journal and the achievements. It doesn't include the PIN, the theme or today's progress through the prayers.

@@ "$('importBtn').onclick = () => $('importFile').click();"
**Restore a backup** opens the phone's file picker.

@@ "$('importFile').onchange = e => {"
The chosen file is read and checked: it must be JSON with a `days` object, or the app says "That file isn't a Light of Advent backup" and changes nothing. A good file **replaces** the history on the phone, laid over a blank state so any field it lacks is filled in. Then the achievements are recalculated from it and everything is redrawn. It doesn't ask first (see [Optimizations & corrections](#/issues)).
