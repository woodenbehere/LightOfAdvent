Found by hand while writing this book. Ten problems found in version 9 were fixed in version 11 (see the CHANGELOG); one item stays open because it needs a person.

## [medium] [Texts] Latin and English written for the app need a reader who knows Latin
The English of the collects, the O Antiphons, the Alma Redemptoris Mater and the wreath blessing is a fresh literal translation written for the app. Some Latin was also written for it: the rubrics in [[PRAYERS_LA]] (`candleRubric`, the notes in `blessing`, `andrewRubric`), the Family-mode labels *Praeses*, *Omnes*, *Lector* ([[roleTag]]), and the sheet's Latin messages in [[T]] calls (*Sequitur*, *trahe*, *Orantes*, *Preces hodiernas perfice*, the candle messages such as *Candela rosea Dominica accensa est et hac hebdomada ardet*…).

In version 11 Claude read them all again against the Latin: the translations follow the Latin closely, and three words were changed (*Proxime* → *Sequitur* for "Next", *Praevisio* → *Prospectus* for "A preview", *incepit* → *coepit*). *Solus* ("Just me") is masculine; a woman praying alone would say *Sola*. A reader of ecclesiastical Latin should still check them; this can't be settled by a program.

**Fix:** have them read by someone who knows ecclesiastical Latin, and correct any wording in the [[data]] folder and the `T(...)` pairs.
