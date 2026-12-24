---
title: The intention card
summary: Today's intention, shown at the top of the prayers, written here or picked from the journal.
---
@@ ^
**`editing`** says whether the card is open for typing.

@@ drawIntent
**`drawIntent()`** shows the intention ("No intention written yet." in gray when there's none) with two links: **From your journal** opens the [[app/1020-journal.js|intentions journal]], where an entry can be chosen for today, and **Add an intention** (or **Edit intention**) turns the card into a text box with Save and Cancel. Saving trims the text, keeps it in `state.intention` and redraws. The intention stays until it's changed: it's shown at the top of the prayers each day, under "Praying for".
