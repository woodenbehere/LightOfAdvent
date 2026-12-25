---
title: Streaks, the calendar and past Advents
summary: Counting days in a row, the Advent calendar's marks, comparing Advents, and gentle notes.
shots: 390-light-1-home, 390-light-5-calendar-day
---
!shot 390-light-1-home | The home screen with sample history: the numbers, the calendar and past Advents

## This Advent's numbers

[[drawStats]] shows six: days prayed (out of the days so far), days in a row, the longest streak, Sundays prayed out of four, reflections, and Advents with prayer (any Advent with a day prayed; the Advents medals ask more, 7 days in each, in a row).

**Days in a row** ([[streaks]]) count back from today, or from yesterday if today isn't prayed yet, so a streak isn't broken until a whole day passes. The **longest** walks every day ever prayed.

```try
id: streaks
title: Counting days in a row
kind: logic
show: streaks
inputs: Prayed through yesterday = 0 | Missed yesterday = 1 | Prayed today = 2
ideas: Make the current streak count only from today: remove the `addDays(t, -1)` part | Count only Advent days: skip keys where `season(k).kind` isn't 'advent'
---
state = blankState();
const t = todayK();
for (let i = 1; i <= 9; i++) if (!(input === 1 && i === 1) && i !== 6) state.days[addDays(t, -i)] = { at: '', src: 'app' };
if (input === 2) state.days[t] = { at: '', src: 'app' };
const s = streaks();
print(`Days prayed: ${prayedKeys().map(k => k.slice(5)).join(', ')}`);
print(`Today is ${t.slice(5)}. Current streak: ${s.cur}. Longest: ${s.longest}.`);
```

## The Advent calendar

[[drawCal]] draws one Advent, a week to a row (Advent always begins on a Sunday), from the First Sunday to Christmas:

| Mark | Means |
|---|---|
| violet fill | prayed |
| violet ring | a Sunday |
| rose ring, rose fill once prayed | Gaudete Sunday |
| gold | Christmas Day |
| gold outer ring | today |
| star | a reflection |

!shot 390-light-5-calendar-day | A day's pop-up: how it was prayed, its reflection, and buttons to write, pray or mark

Tapping a day opens its pop-up ([[drawCalDay]]): how it was prayed, its reflection, and buttons to add a reflection, open that day's prayers, or mark or unmark it. The arrows go back to earlier Advents.

## Past Advents

[[drawHist]] lists every Advent with a day prayed, each with a bar for the share of its days prayed. Advents run from 22 to 28 days, so the bar compares them fairly where a plain count wouldn't. **Every day** in gold marks an Advent prayed without a gap.

## Gentle notes

On a day not yet prayed, [[drawDailyNote]] may add a word: encouragement on a run, or after a gap, "Missed days happen to everyone; Our Lord is glad whenever you return." Nothing in the app counts a missed day against anyone.
