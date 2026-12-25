---
title: Achievements
summary: The 26 achievements, and how the date each was earned is worked out from the history.
shots: 390-light-7-achievement
---
The chapter [[achievements|Achievements]] shows all the medals and explains the rules.

@@ ^
**`B(...)`** is shorthand for one achievement: its id, name, hint (shown under a locked medal and in its card), which medal drawing to use, and an optional label for the drawing (a numeral or a number).

@@ BADGES
**`BADGES`** lists them in the order the grid shows them: the First Candle; the four Sundays (the third is **Gaudete Sunday**) and **Every Sunday**; **All Four Lit**; a full week, the whole of Advent, the seven O Antiphons, the Ember Days, Christmas Eve and Christmas Day; streaks of 3, 7 and 14 days; two for praying as a family; two for the St. Andrew Novena; one for Latin; two for reflections; and three for Advents in a row.

@@ earnedDates
**`earnedDates()`** works out, from the history alone, which achievements are earned and **when**. Nothing is ticked off as it happens; everything is recalculated, so unmarking a day or restoring a backup always gives the right answer.

- **Candles**: the earliest week-candle ever lit is the First Candle; the earliest fourth-week candle is All Four Lit.
- For each year with days prayed, **`firstAt(list)`** gives the moment a set of days was complete (the latest of their times), or nothing if any day is missing. With it: each Sunday; all four Sundays; each Sunday-to-Saturday week; the whole Advent; December 17 to 23; the Ember Wednesday, Friday and Saturday after Gaudete Sunday; Christmas Eve and Day; and the St. Andrew prayer said 15 times on every day from November 30 to December 24.
- **`earliest`** keeps the first year an achievement was met, so a medal keeps its original date.

@@ earnedDates / // streaks
- **Streaks** walk the days in order and note the day a run first reaches 3, 7 and 14.
- **Family**: the first day prayed as a family, and the seventh.
- **St. Andrew**: the first day the prayer reached 15.
- **Latin**: the first day prayed in Latin.
- **Reflections**: the first and the tenth, by when each was first written (`createdAt`). Reflections saved before version 11 have no `createdAt` and fall back to when they were last saved; editing them adds it, so their date then stays put.

@@ earnedDates / // Advents in a row
- **Advents in a row**: Advents with at least 7 days prayed ([[ADVENT_PRAYED_MIN]]), in consecutive years. The date is the seventh day of the Advent that completes the run.

@@ evalBadges
**`evalBadges(announce)`** compares the result with what's saved: a new achievement is added (and collected to be announced), a changed date is corrected, and one no longer earned (a day unmarked, a candle taken back) is removed. Then it saves, redraws the grid, and, if `announce` is true and something is new, shows the achievement cards with a celebration. At start-up it runs quietly (`false`).
