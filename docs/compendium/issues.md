Found by hand while writing this book (version 9). Each says where to look and what could be done. None has been fixed yet.

## [high] [Data safety] Restoring a backup replaces everything without asking
Choosing a file under **Restore a backup** replaces the whole history on the phone at once ([[app/1010-backup.js]]). Picking the wrong file, such as an old backup, loses everything prayed since, with no warning and no undo.

**Fix:** before replacing, ask, saying how many days, reflections and journal entries are in the backup and on the phone (Rose Garden of Mary does this since version 40). Skip the question when the phone has no history yet.

## [medium] [Behaviour] Taking back this week's candle also un-lights earlier days of the week
A week's candle is one record (`state.lit['2026-w3']`). Lit on Sunday, then taken back by a tap on Wednesday, the record is deleted, so Sunday to Tuesday now show that candle dark when opened from the calendar, and **First Candle** or **All Four Lit** can move to a later date or disappear ([[onCandle]], [[wreathState]]).

**Fix:** only take back a candle lit today; for one lit on an earlier day, say "Lit on Sunday" and leave it. Or keep a record per day.

## [medium] [Texts] Latin and English written for the app need a reader who knows Latin
The English of the collects, the O Antiphons, the Alma Redemptoris Mater and the wreath blessing is a fresh translation written for the app. Some Latin was also written for it: the rubrics in [[PRAYERS_LA]] (`candleRubric`, the notes in `blessing`, `andrewRubric`), the Family-mode labels *Praeses*, *Omnes*, *Lector* ([[roleTag]]), and the sheet's Latin interface words (*Proxime*, *trahe*, *Orantes*, *Preces hodiernas perfice*…, in [[T]] calls).

**Fix:** have them read by someone who knows ecclesiastical Latin, and correct any wording in the [[data]] folder and the `T(...)` pairs.

## [medium] [Data] Clearing history, or erasing after a forgotten PIN, leaves today's prayer progress
[[clearAll]] empties the history and the gold sections but not today's icon progress (`lightofadvent-data-rows`), and **Erase and start over** removes the data, PIN and gold but not that key. After clearing, today's icons still show as said.

**Fix:** reset `hmState` (and save it) in `clearAll`, and remove `LS_KEY + '-rows'` in the forgotten-PIN erase.

## [low] [Prayer] The Christ candle can't be lit on Christmas Eve
Many families light the white candle on Christmas Eve, at the vigil or after Mass. The app allows it only on December 25 ([[onCandle]]).

**Fix:** allow the Christ candle from the evening of December 24 (say, after 4 PM), keeping it in the `-c` record for that year.

## [low] [Language] Some messages stay in English when the prayers are in Latin
Most of the prayers sheet follows the language switch, but the candle messages ("The rose candle is lit. Come, Lord Jesus.", "has burned since the Second Sunday", "All four candles burn at Christmas"), "Verses from the World English Bible", the unmark confirmations and "Day unmarked" are English only ([[onCandle]], [[bindDone]], [[prayers/0900-resume-and-header.js]]). The home screen is English throughout, which is fine.

**Fix:** wrap the sheet's messages in `T(...)` with a Latin pair.

## [low] [Tidiness] Styles nothing uses, inherited from sibling apps
Rules for classes Light of Advent never draws: `.modes` ([[src/css/0020-mode-switch.css]]), `.count-text`, `.cal-d.p2`, `.r-list`, `.nov-info`, `.petal-fall`, `.prayer ol`, `.prayer h4`, `.myst`, `.verses`, `.pick-chips`, `.empty-hist`, `.m-rosei`, `.prayer p.lines` and `.intent-insert` ([[src/css/0100-prayer-lines.css]]), `.cal-d.pad`, and the old St. Andrew counter `.count15` ([[src/css/0140-prayers.css]]).

**Fix:** delete them (keeping `@keyframes fall`, which the sparks use) and check the smoke screenshots look the same.

## [low] [Tidiness] Leftovers from Rose Garden of Mary in the script
The game controller looks for `#achNewDone` and `#celebDone`, buttons that exist only in Rose Garden ([[prayers/0860-game-controller.js]]); [[resumePlace]] looks for a list item (`closest('li')`) that this sheet never has; and [[core/0100-setup.js]] still starts with the single-file era's "end of editable section" comment.

**Fix:** remove the three.

## [low] [Labels] "Advents prayed" and "Two Advents" count differently
The **Advents prayed** number counts any Advent with one day prayed ([[drawStats]]), while the **Two/Three/Five Advents** medals need at least 7 days in each ([[ADVENT_PRAYED_MIN]]). A person with "2 Advents prayed" may not have **Two Advents**. In January, the past Advents list also labels the Advent just ended "This Advent" ([[drawHist]]).

**Fix:** label the number "Advents with prayer", or count only Advents of 7 days or more; in January, show no chip (or "Last Advent").

## [low] [Achievements] Editing an old reflection moves the reflection medals' dates
**First Reflection** and **10 Reflections** are dated by when reflections were *last saved* ([[earnedDates]]), so editing an early reflection can change the date shown, or which reflection counts as the first.

**Fix:** keep a `createdAt` on each reflection (when first saved) and date the medals by it.

## [low] [Phones] The St. Andrew row's crosses are small on a folded phone
Fifteen crosses share the width ([[hmRow]], `.many`): about 19 px each at 344 px wide, below the usual 40 px for a comfortable tap. Swiping the box works well; tapping a cross is fiddly.

**Fix:** wrap the row onto two lines (8 and 7) on narrow screens, keeping each cross 36 px or more.
