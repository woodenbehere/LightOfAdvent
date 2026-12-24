---
title: Gold sections, and opening the prayers
summary: Sections turn gold as they're prayed; opening a later section turns the earlier ones gold too.
---
@@ ^
**`secState`** remembers which sections are gold, per day of prayers, and on which day it was saved. It's loaded from storage here.

@@ secDone
**`secDone(k)`** gives the list of gold section numbers for day `k`, throwing everything away first if it was saved on an earlier day: gold, like the icon progress, is for today only.

@@ saveSec
**`saveSec()`** saves it.

@@ applySecDone
**`applySecDone()`** colours the sections: a section is gold when it's in the list, or when its row of icons is full. The stylesheet turns its title, number and words gold ([[src/css/0110-gold.css]]).

@@ "$('prayBody').addEventListener('click', e => {"
**Opening a section yourself turns every section before it gold.** Someone praying from the words without tapping the icons still sees how far they've got. It reacts only to opening (not closing), only to a top-level section, and not to the first.

@@ clearSecGold
**`clearSecGold(k)`** removes day `k`'s gold, for [[unmarkDay]].

@@ redrawKeepingPlace
**`redrawKeepingPlace()`** redraws the sheet without losing your place: it notes which sections are open and how far down you are, redraws, then puts both back. Changing the language, the Bible or Family mode, and unmarking, all use it.

@@ openPrayers
**`openPrayers(k)`** opens the sheet for day `k`: shows it, draws the prayers, starts at the top, then [[resumePlace]] takes you to where you left off.
