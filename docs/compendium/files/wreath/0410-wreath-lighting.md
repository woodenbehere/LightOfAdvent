---
title: Lighting the wreath
summary: Which candles burn on any day, the whole wreath as SVG, its caption, and lighting or taking back a candle.
shots: 390-light-2-wreath
---
The rules of the wreath. The chapter [[lighting-the-candles|Lighting the candles]] puts them in a table you can change.

@@ ^
**`wreathState(k)`** says which candles burn on day `k`:

- **In Advent**, in week `N`, the candles of the earlier weeks always burn (they were lit on their Sundays and stay lit). This week's candle burns once it has been lit on or before `k`. That record is `state.lit['2026-w2']`, the time it was lit. `next` is the candle waiting to be lit, but only on today.
- **On Christmas Day** all four burn, and the white Christ candle once it's lit (`'2026-c'`).
- **In Christmastide** (to January 6) everything is shown burning; at other times nothing.

Because a week's candle is one record, lighting it on Sunday keeps it lit all week, and a day is drawn as it was on that day.

@@ lightingId
**`lightingId`** marks the candle being lit right now, so the next drawing gives it the grow-in animation; **`wreathN`** counts drawings, so each has its own gradient id (ids must be unique on a page; with the today card and the prayers sheet both showing a wreath, two drawings with the same id would clash).

@@ wreathSvg
**`wreathSvg(k)`** puts the wreath together for day `k`: the back of the ring, the candles, the front of the ring. The candles are drawn **back to front** (sorted by their height on the page), with the tall white Christ candle slipped in at the moment the drawing reaches the front half, so it stands in the middle: in front of the back candles and behind the front ones. Labels are in Latin when the prayers are.

@@ wreathCaption
**`wreathCaption(k)`** is the line under the wreath on the today card: "Tap the rose candle to light it", "Three candles burning · tap the newest to take it back", or at Christmas, "Tap the white Christ candle to light it".

@@ onCandle
**`onCandle(c, k)`** handles a tap on candle `c`:

| Tapped | What happens |
|---|---|
| any candle, on a day that isn't today | "Candles can be lit only for today" |
| an earlier week's candle | it says since which Sunday it has burned |
| a later week's candle | it says on which Sunday it will be lit, with the date |
| this week's candle, unlit | lights it: records the time, draws the flame growing in, "Come, Lord Jesus", checks the achievements (First Candle, All Four Lit) |
| this week's candle, lit | takes it back (removes the record) |
| the Christ candle, in Advent | "The white Christ candle is lit at Christmas" |
| the Christ candle, on Christmas Day | lights it or takes it back: "Christ is born! Glory to God in the highest." |

Outside the season it just says when Advent begins. Taking back a candle removes the week's one record, even if it was lit on an earlier day (see [Optimizations & corrections](#/issues)).

@@ redrawWreaths
**`redrawWreaths()`** redraws both wreaths after a tap: the one on the today card with its caption, and the one in the prayers sheet if it's open.

@@ wreathEvents
**`wreathEvents(el, getK)`** listens for taps on candles inside `el`, and for Enter or Space on a candle chosen with a keyboard. `getK` says which day that wreath is showing. It's set up once for the today card ([[home/0500-today-card.js]]) and once for the prayers sheet ([[prayers/0870-step-and-family.js]]), and works for any wreath drawn into them later.
