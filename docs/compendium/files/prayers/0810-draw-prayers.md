---
title: Drawing the day's prayers
summary: Which prayers a day gets, in what order, each section with its row of icons.
shots: 390-light-3-prayers, 390-light-4-latin
---
The chapter [[the-prayers-sheet|The prayers sheet]] walks through it with screenshots.

@@ ^
**`prayDay()`** says whose prayers to show. In Advent or on Christmas Day it's the day asked for. Outside the season it's the coming First Sunday, as a **preview**: the prayers can be read ahead of time, but nothing is counted.

@@ drawPrayers
**`drawPrayers()`** writes the whole sheet. First the header and the top of the sheet:

- the title, "Advent Prayers" or "Christmas Prayers";
- the language switch and the DR | WEB switch set to match (in Latin, the switch's spoken label stays English, "Show prayers in English", as the way back for someone who doesn't read Latin);
- the intention under "Praying for", if there is one;
- in a preview, a note saying whose prayers these are (*Prospectus* in Latin);
- the **day box**: the day's title, then "Week 3 · Day 15 of 26 · Rejoice, the Lord is near" (rose on Gaudete Sunday), with the date if it isn't today;
- the **Just me | Family** switch.

@@ drawPrayers / const sec =
**`sec(...)`** writes one numbered section that opens and closes (a `details` element), with its title and a small line under it, such as the reading's reference or "15 times a day".

@@ drawPrayers / const wk =
Then the sections, in this order, each a list of prayers. A prayer is `[icon, name, text]`; the icon is drawn in its row ([[PR_ICON]]):

| # | Section | When | Prayers (icon) |
|---|---|---|---|
| 1 | Sign of the Cross | always | 1 (cross) |
| | Blessing of the Wreath | the First Sunday only | 1 (wreath with a drop of holy water) |
| | Scripture | always; the reference under the title | 1 (open book) |
| | Lighting the Candles | always; the wreath above the row | 1 (candle): the week's versicle, then "Come, Lord Jesus" |
| | Collect of the Sunday | always | 1 (church window): the collect and Amen |
| | O Antiphon | December 17 to 23 | 1 (O with a star) |
| | Our Father, Hail Mary, Glory Be | always, one section each | 1 each (praying hands, rose, cross) |
| | Closing Prayer | always | 2: the Alma Redemptoris Mater with its prayer (crown), then the blessing and Sign of the Cross (cross) |
| | St. Andrew Christmas Novena | November 30 to December 24 | 15 (St. Andrew's cross) |

`wk` is the week, or 5 on Christmas Day, which picks the Christmas candle prayer, collect and closing versicle. The numbers follow on, so a day without a blessing or an O Antiphon has fewer sections.

@@ drawPrayers / ROWS = {}
Each section's prayers go into [[ROWS]] under a key such as `2026-12-17:cn` (the day and the section), and the section is written with its row of icons ([[hmRow]]) and an empty slot for the next-prayer box. Last come the finish box ([[doneBox]]) and an empty spacer, which [[alignTop]] can grow so the last sections can still be scrolled up under the header.

@@ drawPrayers / $('prayBody').innerHTML
Finally the sheet is put on the page, the gold sections are coloured ([[applySecDone]]), the next-prayer box is filled ([[updateNext]]) and the finish buttons are wired ([[bindDone]]).
