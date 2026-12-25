---
title: Reflections
summary: A notepad for each day, with a star on the calendar.
---
@@ ^
**`reflCtx`** is the day being written about and where to return afterwards; **`reflDelArmed`** is the first tap of a two-tap delete.

@@ reflGet
**`reflGet(c)`** finds the reflection for that day, if it has any text.

@@ openRefl
**`openRefl(c)`** opens the notepad: "Today's reflection" (or "Reflection for Dec 13"), a line with the day's title, today's intention and when it was last saved, and the text so far. Delete shows only when there's something to delete. The text box gets the focus a moment after opening, so the keyboard comes up.

@@ reflBack
**`reflBack()`** returns to the calendar pop-up if that's where the notepad was opened from.

@@ "$('reflCancel').onclick = () => {"
Cancel closes it without saving.

@@ "$('reflSave').onclick = () => {"
**Save reflection** keeps the text with the time it was saved (`updatedAt`) and the time it was first written (`createdAt`, kept from the first save, so editing an old reflection doesn't move the reflection medals' dates), or removes the reflection if the box was emptied, then redraws (the calendar star appears or goes) and checks the reflection achievements.

@@ "$('reflDelete').onclick = () => {"
**Delete reflection** needs two taps: the first changes it to "Tap again to delete this reflection", the second deletes.
