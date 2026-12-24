---
title: The page
summary: The page the app is built into: its head, the home screen's cards, the lock screen and every pop-up.
shots: 390-light-1-home
---
The build ([[tools/build.mjs]]) fills in three placeholders: `/*@@CSS@@*/` with every stylesheet, `/*@@JS@@*/` with every script, and `@@VERSION@@` with the version from [[sw.js]]. Everything else on the page is here. The cards and pop-ups start empty or hidden; the script fills them.

@@ ^
The **head**: phone-friendly sizing (`viewport-fit=cover` lets it reach into the notch, kept clear by the safe-area padding), the manifest and icons for installing, the theme colour (Advent violet, `#3d1c5c`) for the phone's bar, and the name under the home-screen icon on an iPhone.

@@ "<style>*{box-sizing"
A few rules that must apply before anything else: tidy box sizing, no page margin, `[hidden]` always hiding, and room for the phone's notch and home bar.

@@ "<link rel="preconnect""
The fonts, from Google Fonts: **Cormorant Garamond** for headings, **EB Garamond** for the prayers, and **Jost** for buttons and small print. Offline, or if they can't load, the stylesheet falls back to the phone's own serif and sans-serif.

@@ "<body class="locked">"
The page starts **locked** (blurred) until the script decides whether to ask for a PIN, so the history never flashes on screen first.

@@ "<header>"
The header: "The Advent Wreath" over **Light of Advent**, and four round buttons: **Install** (hidden until it's useful), lock, the intentions journal and the theme.

@@ "<div class="main">"
The home screen's cards, in two columns that become one on a phone: today (with the wreath), the intention, the gentle note and this Advent's numbers on the left; the calendar, past Advents and achievements on the right.

@@ "<div class="sync">"
Under the cards: "Your history is saved on this phone." and the links to save and restore a backup, change the PIN and clear history, with a hidden file picker for restoring.

@@ "<footer class="site-foot">"
The footer: "Jacoby / Parden Web Apps 2026", the version, **Donate** (Venmo) and an envelope to email jdparden@gmail.com.

@@ "<div class="lock" id="lockScreen""
The **lock screen**: a small crown-of-light icon, the title and message, four dots, the number keypad, and **Forgot PIN?** The note "This preview can't run the Advent wreath…" is for an iPhone previewing the file where scripts can't run; the script hides it as soon as it starts.

@@ "<div class="overlay" id="prayOverlay" hidden>"
The **prayers sheet**: the header with the title, English | Latin, DR | WEB, a / A and ×, and an empty body that [[drawPrayers]] fills.

@@ "<div class="overlay" id="markOverlay" hidden>"
**Mark a day prayed**, with its two boxes (as a family, in Latin).

@@ "<div class="overlay" id="confirmOverlay" hidden>"
The **confirm box**, filled by [[confirmBox]].

@@ "<div class="overlay" id="calDayOverlay" hidden>"
The **calendar day** pop-up: the date, how it was prayed, the reflection and three buttons.

@@ "<div class="overlay" id="installOverlay" hidden>"
The **install guide**, its steps filled in for the phone.

@@ "<div class="overlay" id="journalOverlay" hidden>"
The **intentions journal**: a box to add an entry, and the list.

@@ "<div class="overlay" id="reflOverlay" hidden>"
The **reflection notepad**.

@@ "<div class="overlay" id="badgeOverlay" hidden"
The **achievement card**, centred and above the other pop-ups.

@@ "<script>"
Where the build puts the whole script.
