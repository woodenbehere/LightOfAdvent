---
title: The PIN lock
summary: A 4-digit PIN to keep others using the phone out of your prayers; changing it, forgetting it, and clearing history.
shots: 390-light-0-pin
---
The PIN is a **privacy screen, not encryption**: the history is stored as plain text on the phone, and the PIN only stops someone opening the app. The chapter [[pin-backup-offline|The PIN, backups, installing and working offline]] has a live example showing why.

@@ ^
**`pinRec`** is the saved PIN: a random salt and a hash, never the digits themselves. It's loaded from storage here.

@@ h53
**`h53(str)`** is a fast 53-bit text hash (*cyrb53*): it mixes each character into two numbers and combines them. **`hashPin`** hashes the PIN with its salt and a fixed word, so two phones with the same PIN store different hashes.

@@ lockMode
The lock screen's state: what it's asking for (`enter`, `create`, `confirm`, `change`, `clear`), the digits so far, the first entry of a new PIN, and how many wrong tries.

@@ wrapEl
**`wrapEl`** is the whole page behind the lock screen; it's made *inert* while locked, so nothing behind can be tapped or reached by keyboard.

@@ setLockText
**`setLockText`** sets the lock screen's title and message (in rose for a warning).

@@ drawDots
**`drawDots()`** fills one dot per digit typed.

@@ lock
**`lock(mode)`** shows the lock screen, closes every pop-up and blurs the page behind (the `locked` class). Each mode has its own title: "Enter your PIN", "Enter your current PIN", "Create a 4-digit PIN", or, for clearing history, a warning that everything will be deleted. **Cancel** shows only where backing out makes sense, and **Forgot PIN?** only when entering it.

@@ unlock
**`unlock()`** hides it and frees the page.

@@ bad
**`bad(msg)`** shakes the dots, clears them and shows the message. Restarting the shake animation needs the class taken off and the element measured (`void d.offsetWidth`) before putting it back.

@@ clearAll
**`clearAll()`** empties the history: a blank state, no gold, no icons said today (`hmState`, saved at once so it stays empty after a reload), everything redrawn.

@@ submitPin
**`submitPin()`** acts on four digits, depending on the mode:

| Mode | Right PIN | Wrong PIN |
|---|---|---|
| `enter` | unlocks | "Incorrect PIN" (after three, "Take your time.") |
| `change` | asks for the new one | the same |
| `clear` | deletes the history, "History cleared" | "Incorrect PIN. Nothing was deleted." |
| `create` → `confirm` | the second entry must match, then it's saved with a new salt | "Those didn't match. Choose a PIN again." |

@@ press
**`press(k)`** adds a digit or deletes one. At the fourth digit it waits 140 ms before checking, so the fourth dot is seen filling.

@@ "$('keypad').addEventListener('click', e => {"
The on-screen keypad.

@@ "document.addEventListener("
The keyboard too: digits and Backspace, while the lock screen shows.

@@ "$('lockCancel').onclick = () => unlock();"
Cancel.

@@ "$('lockNowBtn').onclick = () => {"
The padlock in the header locks the app at once (or, with no PIN yet in the blank copy, offers to set one).

@@ "$('clearHistBtn').onclick = () => {"
**Clear history**: if there's nothing to clear it says so; otherwise it needs the PIN (or, with no PIN, a confirmation) before deleting.

@@ "$('changePinBtn').onclick"
**Change PIN** (or **Set a PIN**).

@@ "$('forgotBtn').onclick = () => {"
**Forgot PIN?** explains that a PIN can't be recovered, and offers **Erase and start over**: the PIN, the history, the gold sections and today's icon progress are removed and a new PIN is created. A backup can then be restored.

@@ resetFoot
**`resetFoot()`** puts the **Forgot PIN?** link back after **Keep trying**, and **`bindForgot`** re-attaches its action to the new link.
