---
title: The Advent calendar
summary: The First Sunday of Advent for any year, why Advent is 22 to 28 days long, and its landmarks.
shots: 390-light-1-home
---
The app keeps no list of dates. It works out Advent from the phone's clock, for any year, with one rule.

## The First Sunday of Advent

**Advent begins on the fourth Sunday before Christmas.** [[adventStart]] finds it in two steps:

1. Step back from Christmas Day to the last Sunday before it (the **Fourth Sunday of Advent**). Christmas's weekday says how far: from a Friday, 5 days. If Christmas is itself a Sunday, the step is a whole week (that's the `|| 7`), because the Fourth Sunday must come *before* Christmas.
2. Step back three more weeks.

So the First Sunday always falls between **November 27 and December 3**, and Advent lasts from **22 days** (Christmas on a Monday: the Fourth Sunday is Christmas Eve) to **28 days** (Christmas on a Sunday).

```try
id: advent-years
title: Advent for any year
kind: rules
show: adventStart
ideas: Add the years of your children's First Communions, or 2100 | Change `- 21` to `- 14` and see Advent shrink to three weeks | Delete the two bars and the 7 after `xmas.getDay()`, then look at 2033, when Christmas is a Sunday: Advent would begin on December 4, a week too late, with Christmas Day as its "Fourth Sunday"
---
const f = d => d.toDateString().slice(0, 10);
const rows = [2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033].map(y => {
  const s = adventStart(y), xmas = new Date(y, 11, 25);
  const days = Math.round((new Date(y, 11, 24) - s) / 86400000) + 1;
  return [y, f(s), xmas.toDateString().slice(0, 3), days];
});
table(rows, ['Year', 'First Sunday of Advent', 'Christmas is a', 'Days of Advent']);
```

## Landmarks of one Advent

Everything else follows from the First Sunday:

| Landmark | How it's found |
|---|---|
| The four Sundays | the First Sunday plus 0, 7, 14 and 21 days ([[sundayOf]]) |
| Gaudete Sunday | the Third Sunday, when the rose candle is lit |
| The Ember Days | the Wednesday, Friday and Saturday after Gaudete Sunday, which are also the traditional Ember Days after St. Lucy (December 13) |
| The O Antiphons | fixed dates: December 17 to 23 ([[oDay]]) |
| The St. Andrew Christmas Novena | fixed dates: November 30 (St. Andrew) to December 24 ([[andrewDay]]); in a year when Advent begins on December 1, 2 or 3, it starts before Advent |
| Christmas Eve | December 24; in some years also the Fourth Sunday |

```try
id: advent-landmarks
title: The landmarks of any Advent
kind: rules
show: adventStart, sundayOf
inputs: 2026 = 2026 | 2027 = 2027 | 2028 = 2028 | 2033 = 2033
ideas: Try a year when Christmas Eve is the Fourth Sunday (2028) | Find a year when the St. Andrew Novena starts before Advent: look for a First Sunday after November 30
---
const y = input, f = k => fromDk(k).toDateString().slice(0, 10);
const s = sundayOf(y, 1), g = sundayOf(y, 3);
table([
  ['First Sunday', f(s)],
  ['Second Sunday', f(sundayOf(y, 2))],
  ['Gaudete Sunday', f(g)],
  ['Ember Days', [3, 5, 6].map(n => f(addDays(g, n))).join(', ')],
  ['Fourth Sunday', f(sundayOf(y, 4))],
  ['O Antiphons', f(`${y}-12-17`) + ' to ' + f(`${y}-12-23`)],
  ['St. Andrew Novena', f(`${y}-11-30`) + ' to ' + f(`${y}-12-24`)],
  ['Days of Advent', adventDays(y).length],
], ['Advent ' + y, '']);
```

## What kind of day is it?

[[season]] answers that for any day: **in Advent** (with its week, weekday and how far into Advent), **Christmas Day**, or **neither** (with when the next Advent starts, and whether it's Christmastide). The home screen, the wreath, the prayers and the calendar all start from it. The next chapter, [[the-days-of-advent|The days of Advent]], shows what each day gets.
