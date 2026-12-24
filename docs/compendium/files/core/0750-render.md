---
title: Drawing the home screen
summary: render() redraws every card on the home screen.
---
@@ ^
**`render()`** redraws the whole home screen from [[state]]: the today card with its wreath, the intention, the gentle note, the stats, the calendar, the past Advents and the achievements. Anything that changes the history calls it afterwards. Drawing everything again is simple and fast enough for a page this size, and it means no card can show stale numbers. The chapter [[drawing-the-screen|Drawing the screen]] explains the pattern.
