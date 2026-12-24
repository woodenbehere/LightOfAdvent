---
title: Marking a day prayed
summary: For prayers said from a printed booklet: count the day without going through the app.
---
@@ ^
**`markK`** is the day being marked. **`openMark(k)`** opens the small dialog: "Mark today prayed" (or "Mark a day prayed" for an earlier day from the calendar), the date, a reminder that it's for a printed booklet, and two boxes, **Prayed together as a family** and **Prayed in Latin**, ticked to match the prayers sheet's current settings.

@@ "$('markCancel').onclick = () => hide('markOverlay');"
Cancel closes it.

@@ "$('markGo').onclick = () => {"
**Mark prayed** counts the day through [[addDay]] with `src: 'mark'`, so it lights the week's candle and counts toward streaks and achievements exactly like a day prayed in the app. The two boxes go into the day's record, so family and Latin achievements can be earned from a booklet too.
