---
title: Picking up where you left off, and the header buttons
summary: Reopening the prayers goes straight to the next prayer; the ×, the a / A size, DR | WEB and English | Latin.
---
@@ ^
**`resumePlace()`** runs every time the prayers open. Close them partway (with the ×, by leaving the app, or by closing it completely) and they open at your place:

| State of the day | Opens at |
|---|---|
| not started (no prayer said) | the top, every section closed |
| in progress | the section with the next-prayer box, opened, its top 4 px under the header |
| every prayer said, not finished | the Amen button |
| finished, or a preview | the top |

Progress is saved on every tap and swipe ([[hmSave]]), so this works even after the phone has closed the app. It jumps straight there, with no gliding, and waits one frame (`requestAnimationFrame`) so the opened section has its full height before measuring. The place it scrolls to is the section holding the box (until version 11 it first looked for a list item, as in Rose Garden of Mary's sheet, which this sheet never has).

@@ "$('prayClose').onclick = () => hide('prayOverlay');"
The × closes the sheet. Nothing is lost: progress is already saved.

@@ FS_STEPS
**`FS_STEPS`** are the six text sizes, from 85% to 175%; **`fsIdx`** is the one chosen, remembered in storage.

@@ applyFs
**`applyFs()`** sets the size (the CSS variable `--ps`, which every prayer line multiplies its font size by) and greys out **a** or **A** at either end.

@@ stepFs
**`stepFs(d)`** goes one size smaller or larger and remembers it.

@@ "$('bibleBtn').addEventListener('click', e => {"
The **DR | WEB** switch: it remembers the choice, redraws the sheet in place, and says "Verses from the World English Bible" (or "the Douay-Rheims"). That message stays English on purpose: the switch is hidden while the prayers are in Latin.

@@ "applyBible();"
The switches are set to their saved state when the app starts.

@@ "$('langBtn').onclick = () => {"
**English | Latin**: it remembers the choice and redraws the sheet in place and both wreaths, whose candles' spoken labels are in the sheet's language.
