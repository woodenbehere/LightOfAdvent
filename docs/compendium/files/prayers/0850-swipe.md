---
title: Swiping the next-prayer box
summary: Swipe left for the next prayer, right to go back one.
---
@@ ^
**`swipe`** is the swipe in progress: the box, where the finger started, how far it has moved, and whether it's a sideways swipe at all.

@@ "'touchstart',"
A swipe starts when one finger touches the next-prayer box. The listeners are *passive*, so the page keeps scrolling smoothly while they watch.

@@ "'touchmove',"
Once the finger has moved 8 pixels, the swipe decides whether it's **sideways** (more across than down) or a scroll. Only a sideways swipe moves the box: it follows the finger at half the distance and fades a little, so it feels attached without flying off. The box's CSS (`touch-action: pan-y`) leaves up-and-down to the browser, so scrolling past the box still works.

@@ endSwipe
**`endSwipe()`**: when the finger lifts, the box springs back. A sideways swipe of at least 50 pixels steps one prayer: **left goes forward** (the prayer is said), **right goes back** ([[stepBead]]).

@@ "$('prayBody').addEventListener('touchend', endSwipe);"
Lifting the finger ends the swipe.

@@ "$('prayBody').addEventListener('touchcancel', () => {"
If the phone cancels the touch (a call comes in, say), the box goes back without stepping.

@@ padStep
**`padStep(dir)`** is the game controller's step. It's the same as a swipe, except that once every prayer is said, the next press presses the **Amen** (finish) button, so a whole day can be prayed with ✕ alone.
