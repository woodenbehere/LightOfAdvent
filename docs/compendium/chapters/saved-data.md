---
title: The saved data
summary: What the app keeps on the phone, under which names, and what's kept only for today.
---
Everything is stored on the phone, in the browser's storage for this page. Nothing is sent anywhere.

## The history: one object

[[state]] holds the whole history, saved as text under `lightofadvent-data` by [[save]] after every change. [[src/types/app.d.ts]] describes every field.

| Part | Holds | Example |
|---|---|---|
| `days` | each day prayed, by day key | `'2026-12-13': { at, src: 'app', lang: 'en', fam: true }` |
| `lit` | each candle lit, by Advent and week | `'2026-w3': '2026-12-13T19:02:…'`; `'2026-c'` is the Christ candle |
| `andrew` | how many times the St. Andrew prayer was said each day | `'2026-12-13': 15` |
| `reflections` | a reflection per day | `{ text, updatedAt }` |
| `intention` | today's intention | text |
| `journal` | the intentions journal | `[{ id, text, createdAt, usedAt }]` |
| `badges` | achievements earned, with when | `{ sun3: '2026-12-13T…' }` |

Achievements are **worked out** from the rest ([[earnedDates]]), never ticked off by hand, so they can't disagree with the history.

## Settings and today's progress

Kept separately, under `lightofadvent-data` plus a suffix:

| Name | Holds | Kept |
|---|---|---|
| `-lang` | English or Latin | always |
| `-fam` | Family mode | always |
| `-bible` | DR or WEB | always |
| `-fs` | text size | always |
| `-rows` | how many prayers of each row are said | **today only** |
| `-sec` | which sections are gold | **today only** |

Plus `lightofadvent-theme` and `lightofadvent-pin` (a salt and a hash, never the digits).

Today's progress is thrown away the first time it's read on a new day ([[hmCounts]], [[secDone]]), so the prayers start fresh each morning. The St. Andrew count is the exception: it's part of the history, because it counts toward achievements.

## When storage fails

Every read and write is wrapped in `try`. If the browser refuses storage (a private window, a full phone), the app carries on, starting blank or simply not keeping the change. At start-up it also asks the browser to treat its storage as **persistent**, so the phone doesn't clear it when space runs low.

## Backups

The history can be saved to a file and restored, on this phone or another ([[app/1010-backup.js]]). The chapter [[pin-backup-offline|The PIN, backups, installing and working offline]] has more.
