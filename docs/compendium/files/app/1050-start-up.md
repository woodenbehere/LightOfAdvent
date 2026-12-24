---
title: Start-up
summary: Relocking after two minutes away, noticing a new day, and starting the app.
---
The last file, so everything it uses is defined above it.

@@ ^
**`hiddenAt`** is when the app went into the background; **`shownDay`** is the day the screen was drawn for.

@@ "document.addEventListener('visibilitychange', () => {"
When the app comes back to the screen: if a new day has begun while it was away (prayers in the evening, opened again next morning), everything is redrawn for the new day. If it was away **more than two minutes** and has a PIN, it locks again.

@@ "setInterval(() => {"
Once a minute, the same new-day check, for an app left open on the screen past midnight.

@@ "$('appVersion').textContent"
The footer's version.

@@ "if (!state.litV2) {"
A one-time catch-up from version 2: days prayed before praying lit the week's candle get their candles lit now ([[lightFor]]). The flag `litV2` makes sure it runs once.

@@ "evalBadges(false);"
The achievements are recalculated quietly, then the home screen is drawn.

@@ "if (pinRec || REQUIRE_PIN) lock();"
With a PIN, or in the normal copy, the lock screen comes up (to enter or create a PIN); the blank copy with no PIN opens straight away.

@@ "$('noJsNote').hidden = true;"
The lock screen has a note for when scripts can't run (an iPhone previewing the file in Files or Mail). Getting this far means they can, so it's hidden.

@@ "if ('serviceWorker' in navigator"
On the web (https or localhost), the service worker ([[sw.js]]) is registered once the page has loaded, so the app works offline.

@@ "navigator.storage &&"
It asks the browser to keep the app's storage even when the phone runs short of space.
