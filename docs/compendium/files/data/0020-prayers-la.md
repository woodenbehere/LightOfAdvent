---
title: The Latin prayers
summary: The same prayers in Latin, key for key, used when the English | Latin switch is on Latin.
---
**`PRAYERS_LA`** has exactly the same keys and the same line structure as [[PRAYERS]], so [[drawPrayers]] can pick one or the other with `lang === 'la' ? PRAYERS_LA : PRAYERS` and change nothing else.

@@ ^
The prayers themselves are the Church's own Latin: the Signum Crucis, the Pater Noster, Ave Maria and Gloria Patri, the Sunday collects of the Missal, the O Antiphons of the Breviary and the Alma Redemptoris Mater with its two sets of versicle and prayer (Advent, and from Christmas on).

A few lines were **written for the app** and should be read by someone who knows Latin:

- the rubrics: **`candleRubric`** ("Accende primam candelam violaceam"), the two notes in **`blessing`**, and **`andrewRubric`**;
- the Family-mode labels in [[roleTag]] (*Praeses*, *Omnes*, *Lector*) and the Latin interface words scattered through the prayers sheet ([[T]] holds each pair).

The St. Andrew prayer has no traditional Latin text, so **`andrew`** stays in English here, and `andrewRubric` says so ("Anglice tantum").
