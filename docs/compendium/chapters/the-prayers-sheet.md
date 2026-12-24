---
title: The prayers sheet
summary: Which sections a day gets, what's at the top of the sheet, and finishing the day.
shots: 390-light-3-prayers, 390-light-4-latin
---
!shot 390-light-3-prayers | The prayers sheet in the middle of the prayers: finished sections in gold, the next prayer in its box

## Top to bottom

[[drawPrayers]] writes the whole sheet for one day:

1. **The header** (it stays at the top while you scroll): the title, English | Latin, DR | WEB, a / A and ×.
2. **Praying for**: today's intention.
3. **The day box**: the day's title and "Week 3 · Day 15 of 26 · Rejoice, the Lord is near".
4. **Just me | Family**.
5. **The sections**, numbered, each with a row of icons and the next-prayer box under the row you're on.
6. **The finish box**: the **Amen** button.

## Which sections a day gets

Most sections are there every day; three come and go:

```try
id: sections-by-day
title: The sections of each day
kind: rules
show: oDay, andrewDay
pull: READINGS
inputs: Advent 2026 = 2026 | Advent 2027 = 2027
ideas: Start the St. Andrew Novena on December 1 instead: change `getDate() === 30` | Give every day the O Antiphon of the 23rd: make oDay return 23
---
const y = input, start = adventDays(y)[0];
const rows = adventDays(y).concat(`${y}-12-25`).map(k => {
  const extra = [];
  if (k === start) extra.push('Blessing of the Wreath');
  if (oDay(k)) extra.push('O Antiphon');
  if (andrewDay(k)) extra.push('St. Andrew ×15');
  const n = 8 + extra.length;
  return [fromDk(k).toDateString().slice(0, 10), READINGS[readingKey(k)].ref, extra.join(', ') || '—', n];
});
table(rows, ['Day', 'Scripture', 'Extra sections', 'Sections']);
```

The eight every day are the Sign of the Cross, Scripture, Lighting the Candles, the Collect, the Our Father, the Hail Mary, the Glory Be and the Closing Prayer. On **Christmas Day** the same sections carry the Christmas texts: Luke 2, lighting the Christ candle with "The Word was made flesh, alleluia", the Midnight Mass collect, and the Alma Redemptoris Mater's Christmas versicle and prayer.

## Gold

A section turns **gold** when its row of icons is full. Opening a later section yourself also turns every earlier section gold, for someone reading the words straight through without tapping ([[prayers/0890-gold-sections.js]]). Gold is kept for today only.

## Finishing

The day counts only when **Amen. Prayers finished** is pressed ([[bindDone]]). That records the day with the language and Family mode, lights the week's candle, fills every row in gold and checks the achievements. Saying every prayer doesn't count the day on its own; the choice stays with the person.

## A preview out of season

Outside Advent, **Preview the prayers** opens the coming First Sunday's prayers ([[prayDay]]) with a note at the top. Nothing in a preview is counted.

!shot 390-light-4-latin | The same day in Latin: the Vulgate, the Missal's Latin, and the DR | WEB switch hidden
