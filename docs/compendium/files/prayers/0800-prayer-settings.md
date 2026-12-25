---
title: Prayer sheet settings
summary: Which day, the language, Family mode and the Bible; and turning a prayer's lines into text.
shots: 390-light-3-prayers
---
The settings the prayers sheet remembers between visits, and the two small functions that write a prayer out.

@@ ^
**`prayCtx`** is the day the sheet is showing: today, or a day opened from the calendar.

@@ lang
**`lang`** is `en` or `la`, set by the English | Latin switch and remembered in storage. Reading storage is wrapped in `try`, because some browsers refuse storage in private windows; the app then just starts in English.

@@ family
**`family`** is Family mode: `true` puts Leader, All or Reader before each line.

@@ T
**`T(en, la)`** picks the English or the Latin of a piece of the sheet's own wording ("Next" / "Sequitur"), so each phrase is written once with both languages side by side.

@@ bible
**`bible`** is `dr` (Douay-Rheims) or `web` (World English Bible), from the DR | WEB switch.

@@ applyBible
**`applyBible()`** shows the switch with the right side pressed, and hides it in Latin, where the Vulgate is always used and the choice means nothing.

@@ scripture
**`scripture(key)`** gives the day's reading as the sheet shows it: the reference, the text, and which Bible it's from.

| Setting | Reading from |
|---|---|
| Latin | the Vulgate, with the Latin reference (Lc 21:25-28) |
| English, WEB | [[READINGS_WEB]]; if a reading were missing there, the Douay-Rheims with "(DR)" after its reference |
| English, DR | [[READINGS]] |

@@ roleTag
**`roleTag(who)`** writes the label before a line (see [[PRAYERS]] for the speakers). In Family mode: **Leader** for the leader and versicles, **All** for everyone and responses (in rose), **Reader** for Scripture, in the sheet's language. Otherwise only versicles and responses get a label, **V.** and **R.**, the way they're printed in a missal.

@@ lines
**`lines(arr)`** writes a whole prayer: each line a paragraph with its label, and a rubric as a small gray note.
