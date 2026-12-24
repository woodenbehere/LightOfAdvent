---
title: Praying one prayer at a time
summary: Icons that fill in as each prayer is said, the next-prayer box, swipes, a game controller, and picking up where you left off.
shots: 390-light-3-prayers, 390-dark-3-prayers
---
The prayers sheet works the way Rose Garden of Mary's does, with the same icons for the same prayers.

## A row of icons per section

Every prayer has an icon ([[PR_ICON]]): a cross for the Sign of the Cross, an open book for Scripture, a candle, a church window for the collect, an O with a star for the O Antiphon, praying hands for the Our Father, a rose for the Hail Mary, a crown for the Alma Redemptoris Mater, and St. Andrew's cross, fifteen times.

| Icon | Means |
|---|---|
| outline | not said yet |
| rose | said |
| gold | the whole row is said |

**Tap** an icon to say the next prayer; tap the newest one again to take it back ([[setBeads]]).

## The next-prayer box

The words of the prayer to say next sit in a box under its row: "NEXT · OUR FATHER", then the Our Father ([[updateNext]]). **Swipe it left** when it's said, **right** to go back one ([[prayers/0850-swipe.js]]). When a section's row is finished, it turns gold and closes, and the next section opens just under the header ([[alignNext]]), so the prayer you're on is always at the top and there's only one long section open.

## A game controller

For praying with a PlayStation (or any standard) controller over Bluetooth ([[prayers/0860-game-controller.js]]):

| Button | Does |
|---|---|
| ✕ or D-pad → | the next prayer; once all are said, **Amen**; on an achievement card, close it |
| ○ or D-pad ← | back one prayer |
| right stick, or D-pad ↑ ↓ | scroll |

Browsers notice a controller only after its first button press; the app then says "Controller ready".

## Picking up where you left off

Close the prayers halfway (with the ×, by switching apps, or by closing the app completely) and they open again at the next prayer: its section open, its top 4 pixels under the header ([[resumePlace]]). Progress is saved on every tap and swipe ([[hmSave]]), for today only.

| The day | Opens at |
|---|---|
| not started | the top, all sections closed |
| in progress | the next prayer |
| every prayer said, not finished | the Amen button |
| finished | the top |

## Room at the bottom

To put the last sections under the header, the page needs enough below them to scroll that far. [[alignTop]] grows an empty spacer at the end by exactly the missing amount, re-measuring up to three times because the spacer itself changes the page's height. The sheet keeps a fixed height (92% of the screen), so closing sections doesn't shrink it and spoil the sum.

```try
id: spacer
title: How much room the last sections need
kind: logic
inputs: iPhone = 700 | Folded = 620 | Unfolded = 900
ideas: Make the header taller (a second row on a phone): change `head = 96` to `head = 140` | Remove the loop and use one pass: does the answer change? (Here it doesn't, because the sheet's height is fixed. On a sheet that shrank, it would.)
---
// A model of alignTop's sum: a sheet of fixed height, sections of these heights, and the next prayer in section `target`.
const sheet = input, head = 96, sections = [64, 64, 210, 360, 180, 64, 64, 64, 300], doneBox = 150;
const rows = [];
for (let target = 0; target < sections.length; target++) {
  const top = sections.slice(0, target).reduce((a, b) => a + b, 0) - 4;   // scroll so it's 4 px under the header
  let spacer = 0;
  for (let n = 0; n < 3; n++) {
    const height = head + sections.reduce((a, b) => a + b, 0) + doneBox + spacer;
    const room = height - spacer - sheet;      // how far the page can scroll without the spacer
    spacer = Math.max(0, top - room);
  }
  rows.push([`Section ${target + 1}`, Math.max(0, top), spacer]);
}
table(rows, ['Next prayer in', 'Scroll to (px)', 'Spacer needed (px)']);
```
