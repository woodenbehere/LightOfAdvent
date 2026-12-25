---
title: Backups
summary: Save the whole history to a file, and restore it on this phone or another.
---
Everything lives on the phone, so a backup file is the way to keep it safe or move it to a new phone. The chapter [[pin-backup-offline|The PIN, backups, installing and working offline]] explains it.

@@ ^
**Save a backup** turns [[state]] into readable JSON and downloads it as `light-of-advent-backup-2026-12-24.json`: every day prayed, candle, St. Andrew count, reflection, the intention, the journal and the achievements. It doesn't include the PIN, the theme or today's progress through the prayers.

@@ historySummary
**`historySummary(s)`** says what a saved record holds, in words for the restore question: "23 days prayed, 3 reflections and 2 journal entries" (reflections and journal entries only when there are some).

@@ hasHistory
**`hasHistory(s)`** is true when the phone holds anything worth asking about: a day prayed, a reflection, a journal entry or a candle lit.

@@ "$('importBtn').onclick = () => $('importFile').click();"
**Restore a backup** opens the phone's file picker.

@@ "$('importFile').onchange = e => {"
The chosen file is read and checked: it must be JSON with a `days` object, or the app says "That file isn't a Light of Advent backup" and changes nothing. A good file **replaces** the history on the phone, laid over a blank state so any field it lacks is filled in. Then the achievements are recalculated from it and everything is redrawn.

Because that replaces everything, the app **asks first** when the phone already has history: "Replace your history with this backup? The backup (saved December 1, 2025) has 18 days prayed. It will replace everything on this phone now: 23 days prayed and 3 reflections. This can't be undone." Picking an old backup by mistake is then caught before anything is lost. On a new or empty phone there's nothing to lose, so it restores straight away. The question is the same as Rose Garden of Mary's.
