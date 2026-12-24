---
title: Days and dates
summary: Why a day is a piece of text like 2026-12-24, and how the app moves between days.
---
A day is a **day key**: text such as `2026-12-24`, made by [[dk]] from the phone's own clock. A day runs from midnight to midnight where the phone is.

## Why text?

- **It sorts.** Keys written year-month-day sort in date order as plain text, so `prayedKeys().sort()` puts the days in order, and `k <= '2026-12-24'` asks "on or before Christmas Eve?".
- **It's local.** [[dk]] reads the phone's local year, month and day. A JavaScript date turned into text the usual way (`toISOString`) is in UTC, and in Louisiana an evening prayer at 7 PM in December is already the next day in UTC.
- **It's a good name.** It's the key in `state.days`, in `state.andrew`, in `state.reflections`, and in each row's progress (`2026-12-17:cn`).

## Moving between days

[[addDays]] and [[daysBetween]] go through real dates, so month ends, year ends and daylight-saving days are handled for them. [[todayK]] is today.

## A new day while the app is open

[[app/1050-start-up.js]] checks once a minute, and whenever the app comes back to the screen, whether the day has changed. If it has, the home screen is redrawn: tomorrow's title, the wreath for the new week if it's Sunday, and an empty "Not yet prayed today".

## Streaks

[[streaks]] counts days in a row. The current streak counts back from **yesterday** if today isn't prayed yet, so it isn't broken until a whole day passes without prayer. It counts any day, so Christmas Day carries an Advent streak on.
