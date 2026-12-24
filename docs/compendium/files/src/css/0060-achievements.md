---
title: Achievements and past Advents
summary: The grid of medals, the medal's gold disc and gray locked look, the achievement card, and the past Advents list.
shots: 390-light-7-achievement
---
@@ ^
**`.badges`** is the grid; each **`.badge`** a button with its medal, name and small line. A locked one's name is muted.

@@ ".medal .m-bg {"
The medal's parts: the gold disc (`.m-bg`), its ring, dark ink and lines (`.m-ink`, `.m-inks`), the numerals (`.m-txt`, in the medal's serif), and leaves. **Locked**, each turns gray. **`.m-lock`** is the small padlock. **`.m-rosei`** is unused here. The colours of the candles and flames are in [[src/css/0150-medals.css]].

@@ ".badge-big svg {"
The achievement card's big medal grows in with a slight turn (`medalin`).

@@ ".hist-list {"
The **past Advents** list: each item with its bar (filled in violet by [[src/css/0130-advent-calendar.css]]) and chip. **`.empty-hist`** is unused.
