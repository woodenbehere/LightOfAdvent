---
title: The intentions journal
summary: A list of intentions to bring to the wreath, one each day.
shots: 390-light-6-journal
---
Opened from the journal button in the header, or **From your journal** on the intention card.

@@ ^
**`journal()`** gives the list, making it if an older history has none.

@@ jEdit
**`jEdit`** is the entry being edited, **`jDel`** the one waiting for a delete to be confirmed.

@@ drawJournal
**`drawJournal()`** lists the entries in two groups, newest first: **Waiting to be prayed**, and **Brought to the wreath** (those already chosen as an intention). Each shows when it was added, when it was brought to the wreath, and "Today's intention" if it's today's. Its links are **Pray for this today** (or **again**), **Edit** and **Delete**. Editing turns the entry into a text box with Save and Cancel; deleting asks "Delete this entry?" in place, with Keep it and Delete.

@@ "$('journalBtn').onclick = () => {"
The header button opens it.

@@ "$('journalClose').onclick = () => hide('journalOverlay');"
The × closes it.

@@ "$('journalAdd').onclick = () => {"
**Add to journal** adds what's typed (nothing if the box is empty), with an id and the time.

@@ "$('journalList').addEventListener('click', e => {"
One listener handles every entry's links by their `data-act`:

- **today**: makes the entry today's intention, notes when, and closes the journal.
- **edit**, **save**, **cancel**: edit in place.
- **del**, then **confirm**: delete after asking.
