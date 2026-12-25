---
title: The next-prayer box and tapping icons
summary: The box showing the next prayer's words, and what a tap or swipe changes.
shots: 390-light-3-prayers
---
@@ ^
**`updateNext()`** puts the **next-prayer box** under the first row on the page that isn't finished, and empties every other slot. The box shows "Next · Our Father" (*Sequitur*, "there follows", in Latin, the word missals use before the next prayer; with "6 of 15" in the St. Andrew row), a "‹ swipe ›" hint, and the prayer's own words. There's no box once the day is finished, or in a preview.

This is where the words of the prayers are shown: the sections hold the icons, and the box holds the one prayer being said.

@@ "$('prayBody').addEventListener('click', e => {"
A tap on an icon: tapping the **newest** said icon takes it back; tapping any other icon adds the next one. So tapping ahead doesn't skip prayers, and a mistaken tap is undone by tapping again.

@@ setBeads
**`setBeads(row, nc)`** sets a row's count to `nc` and deals with what follows:

1. In a preview, it just says Advent hasn't begun (*Adventus nondum coepit*); a day still to come can't be prayed.
2. It saves the new count: the St. Andrew count into the history (with the moment it reached 15), any other row into today's progress.
3. It redraws the row, the gold sections and the next-prayer box.
4. A row just finished gets a ripple of little pops across its icons. If it's the St. Andrew row, "Fifteen times prayed. Thanks be to God." and the achievements are checked; if it was the last row, "All the prayers are said. Tap Amen below to finish."
5. It moves the page to keep the next prayer in view ([[alignNext]]).

@@ rowKeys
**`rowKeys()`** lists the rows on the page.

@@ allSaid
**`allSaid()`** is true when every row is full.

@@ anySaid
**`anySaid()`** is true when at least one prayer is said; [[resumePlace]] uses it to tell "not started" from "in progress".
