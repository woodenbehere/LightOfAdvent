---
title: Prayer text size and English | Latin
summary: How the a / A size reaches every line, and the English | Latin switch.
---
@@ ^
Every size in the prayers sheet is multiplied by **`--ps`**, which [[applyFs]] sets from 0.85 to 1.75: the prayer text, rubrics, section titles and the intention. So one setting scales everything together. (`.myst` and `.verses` are from Rose Garden of Mary and unused here.)

@@ ".lang-btn {"
**`.lang-btn`**: the **English | Latin** pill. Which side is highlighted depends only on the button's `data-lang`, so the script just sets that.
