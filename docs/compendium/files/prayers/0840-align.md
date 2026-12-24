---
title: Keeping the next prayer under the header
summary: Scrolling the sheet so the prayer being said sits just below the header, and room at the end for the last ones.
---
@@ ^
**`viaSwipe`** is true while a swipe or a controller button is being handled. A swipe always keeps your place at the top; a tap is gentler (see below).

@@ alignTop
**`alignTop(t)`** works out the scroll position that puts element `t` **4 pixels under the sheet's sticky header**: where `t` is now, plus how far the sheet is already scrolled, minus the header's height and 4.

Near the end of the sheet there may not be enough page below to scroll that far. So it grows the empty spacer at the bottom ([[drawPrayers]] puts it there) by exactly the shortfall. Growing the spacer changes the page's height, which changes the shortfall, so it works it out up to three times until it settles. It returns the position; the caller does the scrolling.

@@ alignNext
**`alignNext(fromKey, finished, wasSec)`** runs after each tap or swipe:

| What happened | The page |
|---|---|
| every prayer is said | after a short pause (450 ms, to see the row turn gold) the last section closes and the page glides to the finish box |
| the next prayer is in another section, or its section is closed | the old section closes, the new one opens, the page glides it under the header (after the pause if a row was just finished) |
| the next prayer moved to another row in the same section | the page glides to it |
| a swipe in the same row | the page keeps the section at the top |
| a tap in the same row | the page moves only if the box has gone out of view, so it doesn't jump under your finger |

Closing finished sections keeps the sheet short, so there's always only one long section open.
