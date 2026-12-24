---
title: Light, dark or automatic
summary: The Auto / Light / Dark button.
---
@@ ^
**`THEMES`** are the three settings, and **`theme`** the one chosen, remembered in storage. A new phone starts on **Auto**.

@@ applyTheme
**`applyTheme()`** sets `data-theme` on the page for Light or Dark, or removes it for Auto, and writes the button's label. The stylesheet does the rest: Auto follows the phone's own light or dark setting, and the other two override it ([[src/css/0010-theme-and-layout.css]]).

@@ "$('themeBtn').onclick = () => {"
Each tap goes round Auto → Light → Dark and remembers the choice.

@@ "applyTheme();"
Applied once at start-up, before the first drawing can flash in the wrong colours.
