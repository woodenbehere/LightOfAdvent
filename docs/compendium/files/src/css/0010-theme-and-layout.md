---
title: Colours, fonts and the layout
summary: Every colour in light and dark, the fonts, the one- or two-column layout, and the header.
shots: 390-light-1-home, 390-dark-1-home, 884-light-1-home
---
The chapter [[styles-and-themes|Colours, light and dark, and the layout]] shows the palettes.

@@ ^
**`:root`** holds the light colours as variables, each with a comment where it isn't obvious: warm parchment (`--bg`), Advent violet (`--violet`), Gaudete rose (`--rose`, deep enough for text), evergreen, gold (with a deeper `--gold-text` so gold words stay readable on light paper), candlelight glow, the soft wreath-light behind the wreath (`--wreath-bg`), and the three fonts. Everything else in the app uses these names, so a colour changes in one place.

@@ "@media (prefers-color-scheme: dark) {"
The **dark** colours: a deep violet night (`#130f1d`), lighter violet and rose so they show on it, warmer gold, and a stronger candle glow. They apply when the phone is in dark mode and the theme button is on Auto (`:not([data-theme='light'])`).

@@ ":root[data-theme='dark'] {"
The same dark colours again, for the theme button's **Dark**, whatever the phone's setting.

@@ "body {"
The page: background, text colour and the prayers' serif.

@@ ".wrap {"
**`.wrap`** centres the page with a maximum width. **`.main`** stacks the cards in one column; from **640 px** wide (an unfolded Samsung, a tablet) it becomes two columns side by side.

@@ "button {"
Buttons use the page's fonts and colours; **`:focus-visible`** draws a violet outline only when a keyboard is used, not on every tap.

@@ "header {"
The header: the small rose "The Advent Wreath" (`.eyebrow`), the title in Cormorant Garamond, and the round header buttons (theme, install, lock, journal).
