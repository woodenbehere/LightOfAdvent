---
title: Lighting the wreath
summary: Which candles burn on any day, the whole wreath as SVG, its caption, and lighting or taking back a candle.
shots: 390-light-2-wreath
---
The rules of the wreath. The chapter [[lighting-the-candles|Lighting the candles]] puts them in a table you can change.

@@ ^
**`wreathState(k)`** says which candles burn on day `k`:

- **In Advent**, in week `N`, the candles of the earlier weeks always burn (they were lit on their Sundays and stay lit). This week's candle burns once it has been lit on or before `k`. That record is `state.lit['2026-w2']`, the time it was lit. `next` is the candle waiting to be lit, but only on today. On Christmas Eve the white Christ candle burns too if it was lit that evening, and `christNext` makes it glow once the fourth candle burns.
- **On Christmas Day** all four burn, and the white Christ candle once it's lit (`'2026-c'`, the same record whether it was lit on the Eve or the Day).
- **In Christmastide** (to January 6) everything is shown burning; at other times nothing.

`litToday` says whether the newest candle was lit today: only then can it be taken back. Because a week's candle is one record, lighting it on Sunday keeps it lit all week, and a day is drawn as it was on that day.

@@ CHRIST_EVE_HOUR
**`christEve(k)`** is true on December 24 from 4 PM (`CHRIST_EVE_HOUR`, 16 on the 24-hour clock), and only for today: many families light the Christ candle at the vigil, or after Christmas Eve Mass.

@@ litOn
**`litOn(iso)`** names the day an earlier candle was lit ("yesterday", "Sunday", or in Latin *heri*, *Dominica*), for the message that it stays lit. The Latin weekday names ([[WD_LA]]) are already in the ablative, the form Latin uses for "on Sunday".

@@ ORD_LA
**`ORD_LA`** is the Latin of [[ORD]] (*prima, secunda, tertia, quarta*, agreeing with *Dominica*), and **`cap`** starts a sentence with a capital: "Candela rosea…".

@@ lightingId
**`lightingId`** marks the candle being lit right now, so the next drawing gives it the grow-in animation; **`wreathN`** counts drawings, so each has its own gradient id (ids must be unique on a page; with the today card and the prayers sheet both showing a wreath, two drawings with the same id would clash).

@@ wreathSvg
**`wreathSvg(k)`** puts the wreath together for day `k`: the back of the ring, the candles, the front of the ring. The candles are drawn **back to front** (sorted by their height on the page), with the tall white Christ candle slipped in at the moment the drawing reaches the front half, so it stands in the middle: in front of the back candles and behind the front ones. Labels are in Latin when the prayers are.

@@ wreathCaption
**`wreathCaption(k)`** is the line under the wreath on the today card: "Tap the rose candle to light it", then "Three candles burning · tap the newest to take it back" on the day it was lit, and just "Three candles burning" on the days after, when it can no longer be taken back. On Christmas Eve evening it invites the Christ candle, then says "All five candles burning". At Christmas: "Tap the white Christ candle to light it".

@@ onCandle
**`onCandle(c, k)`** handles a tap on candle `c`:

| Tapped | What happens |
|---|---|
| any candle, on a day that isn't today | "Candles can be lit only for today" |
| an earlier week's candle | it says since which Sunday it has burned |
| a later week's candle | it says on which Sunday it will be lit, with the date |
| this week's candle, unlit | lights it: records the time, draws the flame growing in, "Come, Lord Jesus", checks the achievements (First Candle, All Four Lit) |
| this week's candle, lit today | takes it back (removes the record) |
| this week's candle, lit on an earlier day | leaves it: "The rose candle was lit on Sunday and stays lit this week" |
| the Christ candle, in Advent | "The white Christ candle is lit at Christmas" (on December 24 before 4 PM: "…from 4 PM on Christmas Eve") |
| the Christ candle, Christmas Eve from 4 PM, or Christmas Day | lights it ("Christ is born! Glory to God in the highest."), once the fourth violet candle burns; takes it back only on the day it was lit |

Outside the season it just says when Advent begins. Every message has a Latin pair in [[T]], used while the prayers are in Latin.

Why only today's candle can be taken back: a week's candle is one record. Deleting a record made on Sunday would make Sunday to Tuesday show that candle dark in the calendar, and could move or remove **First Candle** and **All Four Lit**. A candle lit by mistake is taken back the same day; after that it stays, as a real candle would.

@@ redrawWreaths
**`redrawWreaths()`** redraws both wreaths after a tap: the one on the today card with its caption, and the one in the prayers sheet if it's open.

@@ wreathEvents
**`wreathEvents(el, getK)`** listens for taps on candles inside `el`, and for Enter or Space on a candle chosen with a keyboard. `getK` says which day that wreath is showing. It's set up once for the today card ([[home/0500-today-card.js]]) and once for the prayers sheet ([[prayers/0870-step-and-family.js]]), and works for any wreath drawn into them later.
