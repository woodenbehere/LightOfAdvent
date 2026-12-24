---
title: The wreath
summary: The wreath's box and glow, candles you can tap, the flame's flicker and light-up, and the today card's Advent touches.
shots: 390-light-2-wreath, 390-dark-1-home
---
@@ ^
The **"The Advent Wreath"** eyebrow in rose. **`.wreath-box`** puts a soft warm light behind the wreath (`--wreath-bg`, a glow in dark mode). **`.wreath`** fills the card's width but never more than 46% of the screen's height, so on a short screen the buttons stay in view.

@@ ".wreath .cand {"
Candles can be tapped; a candle chosen with a keyboard gets a dashed violet outline around its tap area (`.hit`, otherwise invisible).

@@ ".wreath .fl {"
The flame **flickers**: every 3.2 seconds it stretches, squashes and sways a degree or so, pivoting at its base. The glow breathes with it.

@@ ".wreath .lighting .fl,"
A candle being lit: its flame and glow **grow in** from nothing in 0.9 s, overshooting a touch (`lightup`).

@@ ".wreath .next .wick {"
The candle waiting to be lit: a gold wick and a pulsing dashed gold ring (`nbpulse`).

@@ "@keyframes flicker {"
The animations themselves.

@@ ".wreath-cap {"
The caption under the wreath. The day's title is violet, and rose on Gaudete Sunday. On a narrow phone the header wraps and the title shrinks. Numbers in the medals, calendar and stats use lining figures, because the serif's old-style "1" looks like an "I".

@@ ".today-status {"
The status line with its check, gold once prayed; the stats in three columns.
