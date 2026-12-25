---
title: Past Advents
summary: Each Advent prayed, with a bar and its numbers, kept for comparison.
shots: 390-light-1-home
---
@@ ^
**`advChip(y)`** is the chip on the Advent the home screen is about: **Coming** before it starts, **This Advent** until the year ends, and **Last Advent** from January, when the Advent just ended is still the one shown ([[focusAdvent]]).

**`drawHist()`** lists the current Advent and every earlier one with a day prayed, newest first. Each has a bar for the share of its days prayed and a line such as "18 of 26 days · 4 of 4 Sundays · longest run 9 days · Christmas Day". A chip marks it **Every day** (gold) when every day was prayed, or else the chip from `advChip`. Advents have different lengths (22 to 28 days), so the bar compares fairly where a plain count wouldn't.

@@ "$('adventHist').addEventListener('click', e => {"
The **Calendar** link beside each one shows that Advent in the calendar and scrolls to it.
