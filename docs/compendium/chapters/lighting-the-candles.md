---
title: Lighting the candles
summary: Which candles burn on which day, lighting and taking back, and how praying lights the week's candle.
shots: 390-light-2-wreath
---
## One record per week

Each week's candle is lit once, on any day of its week, and then burns for the rest of that week. The app keeps **one record per week**: `state.lit['2026-w3']` is the moment the rose candle was lit in Advent 2026. The Christ candle is `'2026-c'`.

[[wreathState]] turns those records into the candles burning on any day:

| Day | Burning |
|---|---|
| week `N` of Advent | every candle of the earlier weeks, and this week's once its record is on or before this day |
| Christmas Eve | the four of Advent, and the Christ candle if it was lit that evening (from 4 PM) |
| Christmas Day | all four, and the Christ candle once lit (on the Eve or the Day) |
| Christmastide (December 26 to January 6) | all of them, as a picture |
| any other day | none |

So looking back at a past day (from the calendar) shows the wreath as it was then: a rose candle first lit on Tuesday is dark on Gaudete Sunday and Monday.

```try
id: which-candles
title: Which candles burn, day by day
kind: rules
show: wreathState
inputs: Lit each Sunday = 0 | Week 3 lit on Tuesday = 1 | Week 2 never lit = 2 | Christ candle on Christmas Eve = 3
ideas: In wreathState, change `i < N - 1` to `i < N` and every candle lights itself on its Sunday | Change `dk(rec) <= k` to `true` and the Tuesday candle burns on Sunday and Monday too
---
const sundays = ['2026-11-29', '2026-12-06', '2026-12-13', '2026-12-20'];
state = blankState();
sundays.forEach((s, i) => (state.lit['2026-w' + (i + 1)] = s + 'T19:00:00'));
if (input === 1) state.lit['2026-w3'] = '2026-12-15T19:00:00';
if (input === 2) delete state.lit['2026-w2'];
if (input === 3) state.lit['2026-c'] = '2026-12-24T19:00:00';
const names = ['violet', 'violet', 'rose', 'violet'];
const rows = adventDays(2026).concat('2026-12-25').map(k => {
  const ws = wreathState(k);
  const lit = ws.lit.map((on, i) => (on ? names[i] : '·')).join('  ');
  return [fromDk(k).toDateString().slice(0, 10), ws.s.week || 'Christmas', lit + (ws.christ ? '  + Christ' : '')];
});
table(rows, ['Day', 'Week', 'Candles burning']);
```

## Tapping a candle

Only today's wreath can be changed. [[onCandle]] answers every tap:

- **This week's candle**: lights it (the flame grows in, "Come, Lord Jesus"). Tapped again **the same day**, it's taken back. On a later day it stays: "The rose candle was lit on Sunday and stays lit this week". One record keeps the candle lit for the whole week, so taking back Sunday's record on Wednesday would put Sunday to Tuesday in the dark too, and could take away a medal earned days ago.
- **An earlier week's**: "has burned since the Second Sunday".
- **A later week's**: "is lit on the Fourth Sunday, Dec 20".
- **The Christ candle**: from 4 PM on Christmas Eve (for the vigil, or after Christmas Eve Mass), once the fourth candle burns, and on Christmas Day. Lit on the Eve, it's still lit on the Day: both use the same record.

Each message has a Latin pair, shown while the prayers are in Latin (*Candela rosea Dominica accensa est et hac hebdomada ardet*).

## Praying lights the candle

Many families light a real wreath and pray from the app without tapping the one on screen. So **finishing a day's prayers, or marking it prayed, lights that week's candle too**, if it isn't lit already ([[lightFor]]). Unmarking a day puts out any candle lit that day.

## Two achievements

**First Candle** is earned by the first week-candle ever lit, and **All Four Lit** by the first fourth-week candle. Both are worked out from these same records ([[earnedDates]]), so taking back a candle lit the same day can take its medal away again.
