---
title: The finish button
summary: The Amen button at the bottom: the day counts only when it's pressed.
shots: 390-light-3-prayers
---
@@ ^
**`doneBox()`** draws the box at the very bottom of the sheet:

| Day | Box |
|---|---|
| a preview | "Advent has not begun" (*Adventus nondum coepit*), with when days start counting |
| already counted | "Today's prayers are complete · Day 15 of Advent is counted. Thanks be to God." and **Unmark this day** |
| still to come | "Not yet" |
| otherwise | "Finish today's prayers", and the **Amen. Prayers finished** button |

The day counts only when Amen is pressed. Saying every prayer doesn't count it by itself, so a day prayed partly in the app and partly from a booklet still counts when you choose.

@@ bindDone
**`bindDone()`** wires the box's buttons.

**Amen. Prayers finished** counts the day ([[addDay]]: the time, the language, Family mode; it lights the week's candle and checks the achievements). Then every section turns gold and every row fills in gold, apart from the St. Andrew row, which is a real count of prayers said. The box changes to "complete".

@@ bindDone / const u =
**Unmark this day** asks first, then undoes the day completely ([[unmarkDay]]): no gold, no icons filled, nothing lit. The question, its buttons (*Revoca*, *Serva*) and "Day unmarked" are in Latin while the prayers are.
