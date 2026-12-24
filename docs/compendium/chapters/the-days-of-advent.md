---
title: The days of Advent
summary: Each day's title, Scripture reading and O Antiphon, from the First Sunday to Christmas.
---
Once [[season]] has placed a day in Advent, three functions give it its character.

| Function | Gives | Rule |
|---|---|---|
| [[dayTitle]] | "Tuesday of the First Week of Advent", "December 19 · O Root of Jesse" | Sundays by number; December 17 to 23 by their O Antiphon; Christmas Eve by name; otherwise the weekday and week |
| [[readingKey]] | which reading in [[READINGS]] | a Sunday's own Gospel; December 17 to 24 by date; otherwise the weekday of the week (Isaias) |
| [[oDay]] | the O Antiphon, from December 17 to 23 | by date |

The dated days **take over** from the weekdays as Christmas comes near, as in the old Breviary: from December 17 the readings follow the story of Christ's coming (Jacob's prophecy, the just branch of David, then the Gospels of Zachary, the Annunciation, the Visitation, the Magnificat, the Benedictus and Joseph's dream).

Pick a year and see every day:

```try
id: advent-days
title: Every day of one Advent
kind: rules
show: dayTitle, readingKey
pull: READINGS, PRAYERS, PRAYERS_LA
inputs: 2026 = 2026 | 2027 = 2027 | 2028 = 2028 | Latin 2026 = -2026
ideas: Find the week whose weekdays never get their own reading because December 17 arrives first | In readingKey, move the `if (s.dow === 0)` line below the December line and see the Fourth Sunday lose its Gospel | Look at 2028: Christmas Eve is the Fourth Sunday, and its title says both
---
const y = Math.abs(input), la = input < 0;
const rows = adventDays(y).map(k => [fromDk(k).toDateString().slice(0, 10), dayTitle(k, la), READINGS[readingKey(k)][la ? 'refLa' : 'ref']]);
rows.push([fromDk(`${y}-12-25`).toDateString().slice(0, 10), dayTitle(`${y}-12-25`, la), READINGS.d25[la ? 'refLa' : 'ref']]);
table(rows, ['Day', 'Title', 'Reading']);
```

## Weeks

Advent always begins on a Sunday, so the week is simply the day's place in Advent divided by seven: days 1 to 7 are week 1, and so on. The fourth week is cut short by Christmas, from one day to seven.
