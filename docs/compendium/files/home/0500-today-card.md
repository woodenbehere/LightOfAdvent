---
title: The today card
summary: The day's title, the wreath, whether today is prayed, and the buttons to pray, mark or unmark.
shots: 390-light-1-home
---
The first card on the home screen, with the wreath as its centrepiece.

@@ ^
**`drawToday()`** fills the card from today's [[season]]:

| Today is | Title | Line under it | Buttons |
|---|---|---|---|
| in Advent | [[dayTitle]], e.g. "Third Sunday of Advent (Gaudete)" | "Day 15 of 26 · 11 days until Christmas" | Pray today's prayers · Mark today prayed (or Unmark today) |
| Christmas Day | "The Nativity of the Lord" | "Christ is born! Light the white Christ candle." | the same |
| outside Advent | "Advent begins Sunday, November 28" | how many days to go, or "Merry Christmas" in Christmastide | Preview the prayers |

On Gaudete Sunday the title turns rose (the `gaudete` class), like the rose candle and the priest's rose vestments that day.

@@ drawToday / const inSeason
Then the **status line**: a gold check with "Prayed today at 7:30 PM · as a family" (or "Marked prayed" for a day marked from a booklet), or a gray "Not yet prayed today". The **Mark today prayed** button opens [[openMark]]; once today is counted it becomes **Unmark today**, which asks first ([[confirmBox]]) because unmarking also puts out today's candle and clears today's gold ([[unmarkDay]]). The links under it write or show today's reflection and open today in the calendar pop-up.

@@ drawToday / c.innerHTML
The card is written as one piece of HTML: the label with today's date, the title, the line under it, the wreath ([[wreathSvg]]) with its caption, then the status and buttons. Every redraw rewrites it, so the buttons are wired again each time.

@@ checkSvg
**`checkSvg()`** is the gold check mark beside "Prayed today".

@@ "wreathEvents($('todayCard'), () => todayK());"
Taps on the card's wreath light candles for today. This is set up once on the card itself, so it keeps working after every redraw replaces the wreath inside it.
