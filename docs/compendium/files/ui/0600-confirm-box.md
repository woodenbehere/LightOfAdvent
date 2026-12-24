---
title: The confirm box
summary: One "Are you sure?" dialog, reused for every unmark and for clearing history.
---
Anything that can't be undone asks first, through this one dialog.

@@ ^
**`confirmCb`** and **`confirmCancelCb`** hold what to do on each answer.

@@ confirmBox
**`confirmBox(title, text, yes, cb, cancelCb)`** fills in the title, the explanation and the wording of the yes button ("Unmark", "Clear history"), remembers the two actions and opens the dialog. The no button always says **Keep it**.

@@ "$('confirmNo').onclick = () => {"
**Keep it** closes the dialog and runs the cancel action if there is one; the calendar uses that to reopen its day pop-up.

@@ "$('confirmYes').onclick = () => {"
The yes button closes the dialog and runs the action. Both buttons clear the stored actions first, so a second tap can't run one twice.
