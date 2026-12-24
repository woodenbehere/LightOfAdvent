---
title: Pop-ups, toasts and the celebration
summary: Showing and hiding pop-ups, the short messages at the bottom, and the sparks for a new achievement.
---
@@ ^
**`show(id)`** and **`hide(id)`** open and close a pop-up by its `hidden` attribute.

@@ "document.querySelectorAll('.overlay').forEach(o =>"
A tap on the dimmed background around any pop-up closes it, while a tap inside doesn't (the target must be the overlay itself). Closing the achievement card this way also drops any achievements still waiting to be shown.

@@ "document.addEventListener('keydown', e => {"
**Escape** closes every pop-up, for anyone using a keyboard.

@@ toastT
**`toast(msg)`** shows a short message at the bottom of the screen for 3.2 seconds, such as "The rose candle is lit. Come, Lord Jesus." The message element is made on first use and reused; a new message replaces the one showing and restarts the timer. It's marked `role="status"` so screen readers announce it.

@@ celebrate
**`celebrate()`** marks a new achievement with 40 sparks of candlelight falling down the screen: soft round dots, mostly gold with some violet and rose, each a random size (5 to 11 px), sway, speed (3 to 6 seconds) and delay, removed after 8 seconds. It does nothing for anyone who has asked their phone to reduce motion.
