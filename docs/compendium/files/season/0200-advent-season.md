---
title: The Advent season
summary: The First Sunday of Advent for any year, what any day is, its title, and which reading it gets.
shots: 390-light-1-home
---
Everything the app knows about the calendar comes from here, worked out from the phone's clock with no list of dates to keep up to date. The chapter [[the-advent-calendar|The Advent calendar]] explains the rules, with live examples.

@@ ^
**`adventStart(y)`** finds the First Sunday of Advent: the **fourth Sunday before Christmas**. It takes Christmas Day's weekday (`getDay()`, 0 for Sunday) and steps back to the last Sunday before Christmas; `|| 7` makes a Christmas on a Sunday step back a whole week, since that Sunday is Christmas itself. Three more weeks back is the First Sunday. It always falls between November 27 and December 3.

@@ season
**`season(k)`** says what kind of day `k` is:

| kind | When | What else it gives |
|---|---|---|
| `advent` | the First Sunday to December 24 | `ay` (the year), `start`, `idx` (0 on the First Sunday), `week` (1 to 4), `dow` (0 = Sunday), `total` (days in this Advent) |
| `christmas` | December 25 | `ay`, `start` |
| `none` | any other day | `next` (the next First Sunday), `tide` (true from December 26 to January 6, Christmastide) |

Week is simply the day's index divided by 7, because Advent always starts on a Sunday. The fourth week is the short one: it can be a single day, when Christmas Eve is the Fourth Sunday.

@@ adventDays
**`adventDays(ay)`** lists every day key of one Advent, the First Sunday through Christmas Eve, and **`sundayOf(ay, w)`** gives the key of its Sunday number `w`.

@@ ORD
Names used to build titles: ordinals and Roman numerals for the weeks, weekday names in English and in the Latin of the Breviary (*Feria II* for Monday, *Sabbato* for Saturday), and the names of the four candles, in the order they're lit.

@@ oDay
**`oDay(k)`** gives the date if `k` is December 17 to 23, the days of the O Antiphons, or 0. **`andrewDay(k)`** is true from November 30 (St. Andrew) to December 24, the days of the St. Andrew Christmas Novena.

@@ dayTitle
**`dayTitle(k, la)`** names the day, in English or Latin:

- Sundays: "Second Sunday of Advent", with "(Gaudete)" on the third.
- Christmas Eve: "Christmas Eve", or "Fourth Sunday of Advent · Christmas Eve" in a year when they fall together.
- December 17 to 23: the date and that day's O Antiphon ("December 17 · O Wisdom").
- Other days: "Tuesday of the First Week of Advent" (*Feria III hebdomadae I Adventus*).
- Christmas: "The Nativity of the Lord".

@@ readingKey
**`readingKey(k)`** picks the key of the day's reading in [[READINGS]], checking in this order: Christmas Day; Christmas Eve; a Sunday's own reading; December 17 to 23; otherwise the weekday of its week (`w2d3` is Wednesday of week 2). So from December 17 on, the dated readings replace the weekday ones, as in the old Breviary. The fallback to the Sunday reading is never needed in practice (the fourth week's weekdays always fall on or after the 17th) but keeps a missing key from breaking the sheet.
