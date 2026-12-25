---
title: Icon rows and the next-prayer box
summary: The sheet's fixed height, the rows of icons in three states, and the box you swipe.
shots: 390-light-3-prayers, 390-dark-3-prayers
---
@@ ^
The prayers sheet keeps a **fixed height (92%)**. Otherwise it would shrink as sections close and the "pick up where you left off" position would end up off near the bottom. The sticky header casts its background 18 px out to each side, so a gold section number scrolling under it can't peek out in the margins.

@@ ".hm-row {"
A row of icons. Each icon (`.hm-rose`) is a square button up to 40 px; in a normal row they keep that size, and in the St. Andrew row (`.many`) they share the width. Fifteen in one line would be about 19 px each on a folded phone, too small to tap, so on screens up to 640 px wide the row wraps into two lines of 8 and 7, each cross an eighth of the width (minus the gaps): about 36 px at 344 px wide. Wider screens keep one line.

@@ ".hm-rose svg {"
Each icon has three states:

| State | Outer shapes | Inner shapes |
|---|---|---|
| not said | an outline in muted gray | an outline |
| said (`.on`) | filled rose | light rose; with a soft candle glow |
| row finished (`.gold`) | filled gold, rose outline | pale gold |

The fill fades in (0.35 s). A newly said icon pops in with a small turn (`hmpop`).

@@ ".next-prayer {"
The **next-prayer box**: a soft violet panel holding the prayer's words. `touch-action: pan-y` lets the page scroll up and down while sideways swipes go to the app, and the text can't be selected by a swipe. The label "NEXT · OUR FATHER" is small violet capitals, with "‹ swipe ›" floated to the right.
