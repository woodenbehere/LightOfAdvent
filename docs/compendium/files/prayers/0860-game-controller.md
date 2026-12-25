---
title: Game controller
summary: Praying with a PlayStation or other controller: ✕ for the next prayer, ○ to go back, the right stick to scroll.
---
Added in versions 5 to 8. The chapter [[praying-one-at-a-time|Praying one prayer at a time]] has a table of the buttons.

@@ ^
All of it sits inside one function that runs at once, so its variables don't mix with the rest of the app. If the browser has no controller support (`navigator.getGamepads`), it stops there.

@@ "const NEXT"
The buttons, by their standard numbers: **✕ (0) and D-pad right (15)** go on, **○ (1) and D-pad left (14)** go back. `WIN` is a quarter-second window used below; `DEAD` and `MAXV` tune the right stick (ignore small drift; full tilt scrolls about 1,500 pixels a second).

@@ "// Some phones"
Some phones also turn controller buttons into key presses (Enter, arrows) or clicks. These two listeners make one button press count once: a key or click arriving within a quarter-second of a controller press is swallowed, and the poll loop ignores the controller just after a real key.

@@ "const typing"
**`typing()`** is true while a text box has the focus, so the buttons never act while you're writing an intention or reflection.

@@ "function act("
**`act(dir)`** finds what's on top in the middle of the screen. In the prayers sheet, it steps a prayer ([[padStep]]). On an achievement card, ✕ presses its button. Anywhere else, nothing happens. Until version 11 it also looked for two buttons that exist only in Rose Garden of Mary, where this code came from; now it looks only for the achievement card's `#badgeOk`.

@@ "function fire("
**`fire(dir)`** notes the time of the press, acts, and takes the focus off a button that was pressed, so the next ✕ doesn't press it again by keyboard.

@@ "const canScroll"
**`canScroll`** and **`scroller()`** find what the right stick should scroll: the box under the middle of the screen that's too long to fit, else the open sheet, else the page; nothing while the PIN screen is up.

@@ "function stick("
**`stick(y, dt)`** turns the stick's tilt into scrolling. Below the dead zone nothing moves. Beyond it the speed grows with the square of the tilt, so a slight tilt creeps and a full tilt flies. Fractions of a pixel are carried over to the next frame, so slow scrolling is still smooth.

@@ "function poll("
**`poll()`** runs every frame (about 60 times a second) while a controller is connected. It reads each controller's buttons, compares them with the last frame to catch new presses, and acts on ✕ or ○. Holding the D-pad up or down counts as tilting the stick. Then it scrolls, and asks for the next frame.

@@ "addEventListener('gamepadconnected'"
When a controller connects (browsers only notice one after its first button press), it says "Controller ready. Press ✕ for the next prayer" and starts polling. When it disconnects, its buttons are forgotten. If one is already connected when the app opens, polling starts at once.
