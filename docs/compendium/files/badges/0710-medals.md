---
title: Medals
summary: Each achievement's medal drawn in SVG, the grid of medals, and the achievement card.
shots: 390-light-7-achievement
---
Every medal is a gold disc with a ring and a small drawing in the style of the wreath: candles, flames, sprigs of evergreen and stars. A medal not yet earned is drawn in gray with a small lock.

@@ ^
Small drawing helpers, all centred on 0,0 in a medal 72 units across: **`txt`** writes a numeral or number in the medal's serif; **`starP`** places a star ([[STAR_PTS]]) at a size; **`mFlame`** a flame; **`mCandle`** a candle, with a flame on top if lit.

@@ mSprig
**`mSprig(y, w, n)`** lays `n` little leaves in a row along the bottom of a medal, alternating two greens and turned at random, but with a fixed seed ([[rng]]), so each medal is the same on every phone.

@@ mRing
**`mRing(R, n)`** lays `n` leaves round a circle: a tiny wreath, for the All Four Lit and Advents-in-a-row medals.

@@ FOUR
**`FOUR`** is the order of the candle colours, violet, violet, rose, violet, as on the wreath.

@@ MEDAL_ICON
**`MEDAL_ICON`** holds one drawing per kind of medal; `b` is the achievement, for its label:

| Medal | Drawing |
|---|---|
| First Candle | one lit violet candle on a sprig |
| Sundays I, II, IV | a lit violet candle and the Roman numeral |
| Gaudete Sunday | a lit rose candle between two stars |
| Every Sunday | four lit candles, violet, violet, rose, violet |
| All Four Lit | a little wreath seen from above, four flames and a gold star |
| A Full Week | seven dots under a 7 |
| Whole Advent | the four candles with the white Christ candle in the middle |
| The O Antiphons | a large O ringed by seven dots |
| Ember Days | three flames over a bed of embers |
| Christmas Eve | a large star over a sprig |
| Christ Is Born | the white candle lit, with a star |
| Days in a row | a flame and the number |
| Family | three figures, with a flame or the number 7 |
| St. Andrew | St. Andrew's X-shaped cross, with 15 or a star |
| Veni, Domine | the word VENI |
| Reflections | a quill and a star; a star and 10 |
| Advents in a row | a ring of leaves and the number |

@@ medalSvg
**`medalSvg(b, on)`** puts a medal together: the disc, the ring, the drawing, and, when it isn't earned, the class `locked` (the stylesheet turns it gray) and a small padlock in a circle at the lower right.

@@ drawBadges
**`drawBadges()`** fills the grid under "Achievements" with "8 of 26 earned". Each medal is a button with its name and, under it, "Earned Dec 13" (with the year if it wasn't this year) or, when locked, the hint for how to earn it.

@@ "$('badges').addEventListener('click', e => {"
Tapping a medal shows its card.

@@ badgeQueue
**`badgeQueue`** holds the cards waiting to be shown. **`showBadges(list, fresh)`** queues one or more achievements and shows the first; several earned at once are shown one after another.

@@ nextBadge
**`nextBadge()`** shows the next card: "Achievement unlocked" for a new one (with the celebration and a **Thanks be to God** button), or "Achievement" or "Not yet earned" when a medal was tapped (with **Close**). Then the big medal, its name, and its hint with the date earned.

@@ "$('badgeOk').onclick = () => nextBadge();"
The button moves on to the next card, closing after the last.
