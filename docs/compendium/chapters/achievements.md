---
title: Achievements
summary: The 26 achievements, how each is earned, and the medals drawn for them.
shots: 390-light-7-achievement, 390-light-1-home
---
Every achievement is worked out from the history ([[earnedDates]]), never ticked off as it happens. So unmarking a day, taking back a candle or restoring a backup always leaves the right medals, with the right dates.

| Achievement | Earned by |
|---|---|
| First Candle | lighting a candle (or praying, which lights it) |
| First, Second, Fourth Sunday; Gaudete Sunday | praying on that Sunday of Advent |
| Every Sunday | all four Sundays of one Advent |
| All Four Lit | lighting the fourth week's candle |
| A Full Week | every day of one week, Sunday to Saturday |
| Whole Advent | every day from the First Sunday to Christmas Eve |
| The O Antiphons | every day from December 17 to 23 |
| Ember Days | the Wednesday, Friday and Saturday after Gaudete Sunday |
| Christmas Eve; Christ Is Born | praying on December 24; on Christmas Day |
| 3, 7, 14 Days in a Row | a streak of that length |
| Family at the Wreath; Family Week | praying as a family once; on 7 days |
| Fifteen Hails; St. Andrew Novena | the St. Andrew prayer 15 times in a day; every day from November 30 to Christmas Eve |
| Veni, Domine | praying in Latin |
| First Reflection; 10 Reflections | writing them |
| Two, Three, Five Advents | at least 7 days prayed in each of that many Advents in a row |

A new achievement is announced with its card and a fall of candlelight sparks ([[celebrate]]); tapping any medal shows its card, earned or not.

## The medals

Each medal is a gold disc with a drawing in the wreath's style: candles, flames, sprigs of evergreen and stars ([[MEDAL_ICON]]). A medal not yet earned turns gray with a small padlock.

```try
id: medals
title: All 26 medals
kind: art
show: MEDAL_ICON
pull: BADGES, medalSvg
inputs: Earned = 1 | Locked = 0
ideas: Give the First Candle a taller candle: in `candle1`, change `22` to `26` | Put five candles on Whole Advent: add another `mCandle` | Make the Gaudete stars bigger: change both `0.55` to `0.8`
---
for (const b of BADGES) svg(medalSvg(b, !!input).replace('<svg ', '<svg width="72" '), { caption: b.name });
```
