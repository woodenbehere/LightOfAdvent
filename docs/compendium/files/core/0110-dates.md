---
title: Dates and days
summary: Day keys like 2026-12-24, moving between days, and dates written for people.
---
How the app writes and compares days. The chapter [[days-and-dates|Days and dates]] explains why a day is a piece of text.

@@ ^
**`pad(n)`** writes a number with at least two digits: `7` becomes `07`.

@@ dk
**`dk(d)`** makes a **day key** from any date or time: `YYYY-MM-DD` in the phone's own time zone. It reads `getFullYear`, `getMonth` and `getDate`, which are local, rather than slicing `toISOString()`, which is UTC and would put prayers said on a December evening in America on the next day.

@@ fromDk
**`fromDk(k)`** goes the other way: a key back to a date, at local midnight.

@@ addDays
**`addDays(k, n)`** moves a key by `n` days (negative to go back). It goes through a `Date` and `setDate`, which handles month and year ends: `addDays('2026-11-30', 1)` is `2026-12-01`.

@@ todayK
**`todayK()`** is today's key. **`daysBetween(a, b)`** counts days from one key to another; it rounds because a day with a daylight-saving change is 23 or 25 hours long.

@@ fmtDate
Dates for people to read, in the phone's own language and style through `toLocaleDateString`: `fmtDate` ("Thu, Dec 24, 2026"), `fmtLong` ("Thursday, December 24"), `fmtShort` ("Dec 24"), `fmtTime` ("7:30 PM"), and `num` for numbers with thousands separators.
