---
title: The Advent calendar
summary: Every day from the First Sunday to Christmas, week by week, and the pop-up for one day.
shots: 390-light-5-calendar-day
---
The chapter [[streaks-and-calendar|Streaks, the calendar and past Advents]] shows it with sample history.

@@ ^
**`calY`** is the Advent the calendar is showing. It starts empty and is set to the current one ([[focusAdvent]]) on first drawing; the arrows move it a year at a time.

@@ drawCal
**`drawCal()`** draws one Advent as a grid of seven columns, Sunday first. Since Advent always starts on a Sunday, each row is one week, labelled "Week 1" to "Week 4"; if Christmas falls on a Sunday it gets a row of its own, labelled "Christmas". Each day is a button:

| Looks like | Means |
|---|---|
| filled violet | prayed |
| violet ring | a Sunday of Advent |
| rose ring (rose fill when prayed) | Gaudete Sunday |
| gold number (gold fill when prayed) | Christmas Day |
| gold outer ring | today |
| faded, can't be tapped | a day still to come |
| small star | has a reflection |

The first day of a month shows the month's short name under its number. Each button's label reads the whole story to a screen reader ("Sunday, December 13, Gaudete Sunday, prayed, has a reflection").

@@ drawCal / const a = adventSummary
Above the grid: "18 of 26 days prayed", and "· and Christmas Day" if it was. The ‹ › arrows go back as far as the earliest Advent with a day prayed and forward to the current one.

@@ "$('calCard').addEventListener('click', e => {"
A tap on any day that has come opens its pop-up. One listener on the card serves every day, even after a redraw.

@@ calDayK
**`calDayK`** is the day the pop-up is showing; **`openCalDay(k)`** opens it.

@@ drawCalDay
**`drawCalDay()`** fills the pop-up: the date (or "Today, Dec 24"), the day's title, how it was prayed ("Prayed here at 7:30 PM · as a family · in Latin", or "Not marked as prayed."), the reflection if there is one, and three buttons. The last one is **I prayed this day** for a day not counted, or **Unmark this day** in rose.

@@ "$('calDayClose').onclick = () => hide('calDayOverlay');"
The × closes it.

@@ "$('calDayReflBtn').onclick = () => {"
**Add reflection** opens the [[openRefl|reflection notepad]] for that day, remembering to come back to this pop-up afterwards.

@@ "$('calDayPray').onclick = () => {"
**Open this day's prayers** opens the prayers sheet for that day: its own reading, collect and O Antiphon. Finishing them there counts that day.

@@ "$('calDayAdd').onclick = () => {"
The third button marks the day ([[openMark]]) or, for a day already counted, asks before unmarking it, then returns to the pop-up either way.
