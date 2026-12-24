---
title: Drawing the screen
summary: Each card is rewritten from the saved data whenever anything changes.
---
The home screen is drawn by [[render]], which calls one function per card. Each function builds its card's HTML as text from [[state]] and puts it on the page in one go.

```
render()
  drawToday()       the title, the wreath, the status and buttons
  drawIntent()      today's intention
  drawDailyNote()   a gentle note, if one is due
  drawStats()       six numbers
  drawCal()         the Advent calendar
  drawHist()        past Advents
  drawBadges()      the 26 medals
```

## Why redraw everything?

Whenever something changes (a day prayed, a candle lit, a reflection saved, a backup restored), the code changes `state`, saves, and calls `render()`. Nothing tries to update one number here and one dot there, so no card can be left showing something out of date. The page is small, so redrawing it all takes a moment too short to notice.

## Taps after a redraw

A card's insides are replaced on every redraw, so a button inside it loses anything attached to it. Two patterns deal with that:

- **Wire buttons as the card is drawn.** [[drawToday]] sets `onclick` on its buttons right after writing them.
- **Listen on the card itself.** The calendar, the achievements, the past Advents and both wreaths have one listener on the outer element, which stays, and it asks which part was tapped (`e.target.closest(...)`).

## The prayers sheet

The prayers sheet works the same way with [[drawPrayers]], but redrawing it would close every section and scroll to the top. So changing the language, the Bible or Family mode goes through [[redrawKeepingPlace]], which notes what was open and how far down you were, and puts both back.
