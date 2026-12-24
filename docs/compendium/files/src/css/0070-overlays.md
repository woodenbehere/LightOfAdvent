---
title: Pop-ups and the prayers sheet
summary: Pop-ups at the bottom of the screen, the sheet's sticky header, sections that open and close, and the finish box.
shots: 390-light-3-prayers
---
@@ ^
**`.overlay`** dims the screen behind a pop-up. **`.sheet`** is the pop-up itself: a panel along the bottom of the screen with rounded top corners, up to 720 px wide (centred on a wide screen) and 92% of the height, scrolling inside. Scrolling to its end doesn't drag the page behind it (`overscroll-behavior: contain`). **`.sheet-head`** stays stuck to its top while it scrolls (`position: sticky`) so the title and switches are always in reach; **`.close`** is the round ×.

@@ ".pray-intent {"
The intention at the top of the prayers.

@@ "details {"
The sections: each a `details` with a line between them. The **summary** row has its number in a circle (`.n`) and a + that turns into a − when open (`summary::after`); the browser's own triangle is hidden.

@@ ".prayer {"
The prayer text: the serif at the chosen size, rubrics small and gray (`.rub`). `ol` and `h4` styles are from apps that use them.

@@ ".dialog {"
Small dialogs (confirm, mark, reflection): their buttons in a row, the calendar pop-up's date, tick boxes (`.check`). **`.r-list`** is unused here.

@@ ".done-box {"
The **finish box**: a gold panel with its title and the Amen button.

@@ ".nov-info {"
**`.nov-info`** and **`.petal-fall`** are from the novena and Rose Garden apps and unused; **`@keyframes fall`** is used by the candlelight sparks.

@@ ".toast {"
The **toast**: a dark pill near the bottom, clear of the home bar. **`.head-left`** and **`.head-right`** arrange the sheet's header.
