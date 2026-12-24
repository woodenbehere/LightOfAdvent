---
title: The English prayers
summary: Every prayer the app shows in English, written as lines with a speaker, ready for Family mode.
---
The first file the app runs, and the one to open to change any wording. Its comment at the top is the **EDIT PRAYERS HERE** note: every text is traditional and public domain. The English of the Latin prayers (the collects, the O Antiphons, the Alma Redemptoris Mater and the wreath blessing) is a fresh literal translation written for the app, so it isn't copied from a copyrighted missal.

@@ ^
**`PRAYERS`** holds them all, by name. Most prayers are a **list of lines**, and each line is `[who, text]`:

| who | Family mode shows | Otherwise |
|---|---|---|
| `all` | **All** | nothing |
| `lead` | **Leader** | nothing |
| `read` | **Reader** | nothing |
| `v` | **Leader** | **V.** (versicle) |
| `r` | **All** | **R.** (response) |
| `rub` | a small gray note (a rubric) | the same |

[[roleTag]] turns `who` into that label, and [[lines]] turns a list into paragraphs. Writing the speaker beside each line is what lets one text serve both one person praying alone and a family taking turns.

The parts, in the order the prayers sheet uses them:

- **`signOfCross`**, then **`blessing`**: the traditional Latin blessing of the wreath (Adiutorium nostrum, then the prayer "O God, by whose word all things are made holy"), with rubrics saying it belongs to the First Sunday and that the wreath may be sprinkled with holy water.
- **`candleRubric`** and **`candle`**, numbered 1 to 4 for the weeks and **5 for Christmas**. The rubric says which candles to light; the candle prayer is the versicle and response of that week from the Advent Mass and Office (Rorate caeli in week 1, Excita Domine in week 3, Verbum caro factum est at Christmas).
- **`comeLord`**: "Come, Lord Jesus" (Apocalypse 22:20), said by all after the candle prayer in Advent.
- **`collect`**: the collect of each Sunday from the traditional Roman Missal, prayed all that week, and number 5 for Christmas (the Midnight Mass collect). Weeks 1, 2 and 4 are the "Stir up" (Excita) collects; week 3's is "Incline Thine ear" (Aurem tuam). The **`amen`** is kept apart so Family mode can give it to All.
- **`oAntiphon`**: the seven O Antiphons by date, 17 to 23, each a pair of `[short name, text]`. The short name ("O Wisdom") goes in the day's title and the next-prayer box.
- **`ourFather`**, **`hailMary`**, **`gloryBe`**, split in the traditional place for two voices: the leader says the first half, all answer with the second.
- **`closing`**: the Alma Redemptoris Mater with its Advent versicle and prayer, the "May the divine assistance" blessing and the Sign of the Cross. **`closingChristmas`** is the same antiphon with the versicle and prayer used from Christmas on. [[drawPrayers]] shows the first five lines as one prayer and the rest as a second.
- **`andrew`** and **`andrewRubric`**: the St. Andrew Christmas Novena prayer (said 15 times a day from November 30 to Christmas) and its instructions.
