---
title: Stepping one prayer, and Family mode
summary: One prayer forward or back, wreath taps inside the sheet, and the Just me | Family switch.
---
@@ ^
**`stepBead(dir)`** moves one prayer forward (`1`) or back (`-1`); swipes and the controller both use it. It finds the row with the next-prayer box. Going back from the start of a row steps into the previous row, so you can undo across a section. With every prayer said there's no box, so back starts from the last row. A very short buzz (8 ms, on phones that allow it) confirms the step. It marks the step as a swipe ([[viaSwipe]]) so the page keeps your section at the top.

@@ "wreathEvents($('prayBody')"
Taps on the wreath in the **Lighting the Candles** section light candles, for the day the sheet shows. Since [[onCandle]] lights candles only on today, a past day's wreath just says so, and a preview's does too.

@@ "$('prayBody').addEventListener('click', e => {"
The **Just me | Family** switch.

@@ setFamily
**`setFamily(v)`** turns Family mode on or off, remembers it, and redraws the sheet in place ([[redrawKeepingPlace]]) so every line gets or loses its Leader / All label without losing your place.
