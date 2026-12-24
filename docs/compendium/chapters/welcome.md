---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-light-1-home
---
This compendium is a companion to **Light of Advent**. It holds every line of the app's code and explains what it does, from working out the First Sunday of Advent for any year to the flicker of a candle flame.

It's built from the app's own source files each time the app is released, so the code you read here is the code running on your phone. When a file changes, any explanation written for the old version is flagged **needs review** until it has been re-read and updated.

## How the book is organised

The book follows the app, not the folders on disk, though the two mostly line up:

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out, how it's built, and a short primer on the JavaScript it uses. |
| 🧱 **Foundations** | The saved data, how a "day" is counted, and how the home screen is drawn. |
| 🗓️ **The Advent calendar** | Finding the First Sunday of Advent for any year, and what each day of Advent is: its title, its reading, its O Antiphon. |
| 🕯️ **Lighting the wreath** | Drawing the wreath leaf by leaf, and which candles burn on which day. |
| 🙏 **The prayers** | The words in English and Latin, the three Bibles, the prayers sheet, and praying one prayer at a time by tap, swipe or game controller. |
| 🏅 **Tracking** | The today card, streaks, the Advent calendar, past Advents, and the 26 achievements. |
| 🔒 **Around the app** | Pop-ups, reflections, the intentions journal, backups, the PIN, installing and working offline. |
| 🎨 **The look** | The colours in light and dark, the layout folded and unfolded, and every stylesheet. |

Each part opens with **chapters** that explain how that area works overall, followed by its **folders**. Each folder lists its files in the order they run, and every file has its own page.

## Reading a file

A file's page shows the code on the left (or on top, on a phone) and the explanation beside it. Each explanation block covers the lines from where it starts to where the next one begins; tap a block to jump to its lines. Names in the code are links: tap `adventStart` anywhere to see where it's defined and who uses it. The ☰ button above the code lists the file's functions.

Screenshots taken by the smoke test sit beside the code that draws them.

## Live examples

Some chapters have **live examples**: a piece of the app's real code in an editor, with what it does shown underneath. Change a number, a colour or a rule, and the result updates as you type.

- **The top part** is the app's own code, copied from its file on every release. **Below `Try it`** is a little code that uses it and shows the result: a drawing, a table or text. You can change either part.
- **Your edits are kept** on this device until you press **Reset**. The **Live examples** page in the appendices lists them all and marks the ones you've changed.
- **Mistakes are safe.** Each run happens in a sealed-off worker that can't touch the app, this page or your saved prayers, and is stopped after a few seconds. A mistake shows its message and the line it's on.
- **Things to try** under each example suggests edits worth making.

Here is one to start with: the icons of the prayers sheet, one per prayer, as they look once said.

```try
id: first-edit
title: Your first edit: the prayer icons
kind: art
show: PR_ICON, roseIcon
ideas: Make the candle taller: in `cn`, change `height="28"` to `height="34"` | Give St. Andrew's cross thinner arms: change each `5,0` and `0,5` in `sa` to `3,0` and `0,3` | Change the O Antiphon's star to a bigger one: in `oa`, change `scale(.95)` to `scale(1.4)`
---
const names = { sc: 'Sign of the Cross', bl: 'Blessing', pb: 'Scripture', cn: 'Candles', ex: 'Collect', oa: 'O Antiphon', of: 'Our Father', hm: 'Hail Mary', gb: 'Glory Be', hq: 'Alma', sa: 'St. Andrew' };
for (const [k, n] of Object.entries(names)) svg(`<svg viewBox="-26 -26 52 52" width="64">${k === 'hm' ? roseIcon() : PR_ICON[k]}</svg>`, { caption: n });
```

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value the app defines, A to Z.
- **What's explained so far** shows how much of each file has an explanation, and which ones need review.
- **Optimizations & corrections** lists problems and ideas found while writing this book, for a later release.
