---
title: Icon rows
summary: One icon per prayer, how today's progress is kept, and the icons themselves.
shots: 390-light-3-prayers
---
As in Rose Garden of Mary, each prayer has an icon in a row: tap it (or swipe the next-prayer box) when the prayer is said and it fills in rose; a finished row turns gold. The chapter [[praying-one-at-a-time|Praying one prayer at a time]] explains the whole flow.

@@ ^
**`ROWS`** holds the prayers of each row on the page, by key, filled by [[drawPrayers]].

@@ hmState
**`hmState`** is today's progress: how many prayers of each row are said, by key. It's loaded from storage here, so progress survives closing the app.

@@ hmCounts
**`hmCounts()`** gives the counts, but first throws them all away if they were saved on an earlier day. Progress is for today only: a sheet half-prayed yesterday starts fresh today.

@@ hmSave
**`hmSave()`** saves the counts after every tap and swipe.

@@ isAndrew
**`isAndrew(key)`** spots the St. Andrew row. Its count is different: it's kept with the day's history in `state.andrew`, because it counts toward achievements and must survive the night.

@@ rowCount
**`rowCount(key)`** is how many of a row's prayers are said (for the St. Andrew row, that day's count from the history).

@@ rowLen
**`rowLen(key)`** is how many prayers a row has.

@@ rowFull
**`rowFull(key)`** is true when every prayer in a row is said.

@@ roseIcon
**`roseIcon()`** draws the Hail Mary rose, the same as Rose Garden of Mary's: five outer petals, five inner petals turned half a step, and a curl in the middle.

@@ PR_ICON
**`PR_ICON`** holds the other icons, each drawn in a 52 × 52 square around 0,0 from three kinds of shape: `hp-o` (outer, filled rose), `hp-i` (inner, lighter) and `hp-c` (lines). The same prayers have the same icons as in Rose Garden of Mary: the Sign of the Cross, the Our Father's praying hands, the Glory Be's cross, the open book for Scripture and the crown for the Marian antiphon. New ones were drawn to match: a **candle** with its flame, the **wreath** with a drop of holy water for the blessing, a **church window** for the collect, an **O with a star** for the O Antiphons, and **St. Andrew's cross**.

@@ prIcon
**`prIcon(k)`** gets an icon by name.

@@ hmRose
**`hmRose(key, i, cls)`** draws one icon as a button, labelled with the prayer's name and ", prayed" once said.

@@ hmRowInner
**`hmRowInner(key)`** draws a row's icons: said ones filled (`on`), all of them gold (`gold`) once the row is full.

@@ hmRow
**`hmRow(key)`** wraps them in the row. The St. Andrew row has the class `many`, so its 15 crosses shrink to fit across a phone instead of keeping their full size.
