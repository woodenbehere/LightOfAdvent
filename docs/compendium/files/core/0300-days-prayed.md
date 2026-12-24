---
title: Days prayed
summary: Streaks, a summary of each Advent, marking a day prayed and unmarking it.
---
Every day prayed is one entry in `state.days`, keyed by its day key. This file reads and changes those entries; the chapter [[streaks-and-calendar|Streaks, the calendar and past Advents]] shows where the numbers appear.

@@ ^
**`prayedKeys()`** lists the days prayed, oldest first. Day keys sort correctly as plain text, which is one reason they're written `YYYY-MM-DD`.

@@ streaks
**`streaks()`** counts two runs of days in a row:

- **longest**: walking the days in order, a day that follows the previous one adds to the run; any gap starts a new run of 1.
- **current** (`cur`): counted backwards from today, or from yesterday if today isn't prayed yet. So the streak isn't broken until a whole day passes without prayer; on a morning before praying it still shows last night's count.

These count any day, so Christmas Day carries an Advent streak on.

@@ adventSummary
**`adventSummary(ay)`** describes one Advent (`ay` is its year): how many days it has (22 to 28; see [[the-advent-calendar|The Advent calendar]]), how many have come so far, how many were prayed, how many of its four Sundays, its longest run, whether Christmas Day was prayed, and whether every day was. The stats, the calendar and the past Advents list all read it.

@@ focusAdvent
**`focusAdvent()`** picks the Advent the home screen is about: the current one during Advent and on Christmas Day; last year's in January (it just ended); otherwise this year's, the one coming.

@@ addDay
**`addDay(k, o)`** records day `k` as prayed. The time is now for today, or noon of that day for a past day marked later. `o` says how: `src` (`app` from the Amen button, `mark` from a printed booklet), the language and whether it was prayed as a family. It also lights that week's candle ([[lightFor]]), saves, redraws the home screen and checks the achievements, announcing any new one.

@@ lightFor
**`lightFor(k, at)`**: praying a day lights that week's candle, or the Christ candle on Christmas Day, if it isn't lit already, so a family lighting a real wreath doesn't also have to tap the one on screen. If the candle was recorded as lit only later in the week, the earlier time wins.

@@ unmarkDay
**`unmarkDay(k)`** undoes a day completely, as the confirmation promises ("no gold, nothing lit"): the day's entry, any candle lit that day, its St. Andrew count, its gold sections ([[clearSecGold]]) and its icon-row progress. Then it saves, redraws, re-checks the achievements (a medal earned only by that day is taken back), and redraws the prayers if they're open.
