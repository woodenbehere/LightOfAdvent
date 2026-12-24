---
title: The words
summary: Where every text comes from, English and Latin side by side, three Bibles, and lines written for Family mode.
---
All the words are in the [[data]] folder, apart from the code that shows them.

## Every text is traditional and public domain

| Text | Source |
|---|---|
| Scripture, English | the Douay-Rheims (Challoner), or the World English Bible |
| Scripture, Latin | the Clementine Vulgate |
| The Sunday collects | the traditional Roman Missal: three "Stir up" (Excita) collects and, on Gaudete, "Incline Thine ear" (Aurem tuam) |
| The candle prayers | the versicle and response of each week from the Advent Mass and Office (Rorate caeli, Ex Sion, Excita Domine, Prope est Dominus) |
| The O Antiphons | the Magnificat antiphons of December 17 to 23, from the Roman Breviary |
| The Alma Redemptoris Mater | the Marian antiphon of Advent and Christmastide, with its two versicles and prayers |
| The Blessing of the Wreath | a traditional Latin blessing |
| The St. Andrew prayer | traditional (1897); English only |

The Latin prayers' English, and a few Latin lines (rubrics, and labels such as *Praeses*), were **written for the app**. The English was translated afresh rather than copied from a missal still under copyright; both should be read by someone who knows Latin.

## English and Latin

[[PRAYERS]] and [[PRAYERS_LA]] have the same keys and the same shape, so the prayers sheet picks one by the language switch and changes nothing else. The sheet's own words ("Next", "Finish today's prayers") come in pairs through [[T]].

## Three Bibles

[[scripture]] decides where the day's reading comes from: in Latin, always the Vulgate; in English, the **DR | WEB** switch chooses the Douay-Rheims ([[READINGS]]) or the World English Bible ([[READINGS_WEB]]). Each reading was taken from a public-domain file, never typed from memory. The WEB numbers verses the same way as the Douay for every reading here, and one reading uses half a verse in both (Numbers 24:17, "A star shall rise out of Jacob").

## Lines with speakers

Each prayer is a list of lines, each with who says it. One text serves both a person praying alone and a family taking turns: [[roleTag]] shows **V.** and **R.** alone, or **Leader**, **All** and **Reader** in Family mode.

```try
id: family-lines
title: One prayer, alone and as a family
kind: logic
show: roleTag, lines
pull: PRAYERS, PRAYERS_LA
inputs: Just me = 0 | Family = 1 | Familia (Latin) = 2
ideas: In roleTag, give the reader's lines to All: change `'read'` to `'all'` | Show V. and R. in Family mode too | Try `PRAYERS.blessing` or `PRAYERS.closing` instead
---
family = input > 0;
lang = input === 2 ? 'la' : 'en';
const P = lang === 'la' ? PRAYERS_LA : PRAYERS;
const html = lines(P.candle[3]) + lines(P.comeLord) + lines(P.hailMary);
const text = html.replace(/<\/p>/g, '\n').replace(/<span class="[^"]*">([^<]*)<\/span>/g, '[$1] ').replace(/<[^>]+>/g, '');
print(text);
```
