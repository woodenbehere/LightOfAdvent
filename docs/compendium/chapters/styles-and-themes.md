---
title: Colours, light and dark, and the layout
summary: The Advent palette in light and dark, the fonts, and the layout folded and unfolded.
shots: 390-light-1-home, 390-dark-1-home, 884-light-1-home
---
## The palette

Every colour is a named variable at the top of [[src/css/0010-theme-and-layout.css]], so it's changed in one place:

| Name | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | warm parchment | deep violet night | the page |
| `--violet` | Advent violet | soft lilac | titles, buttons, prayed days |
| `--rose` | Gaudete rose | lighter rose | Gaudete, said prayers, All |
| `--gold` | gold | warmer gold | finished parts, medals |
| `--glow` | candlelight | stronger candlelight | the glow round flames and said icons |

```try
id: palette
title: The Advent palette
kind: art
ideas: Try a deeper violet for light mode: change `#5b2d86` to `#4a2370` | Try a softer rose for dark mode
---
const light = { bg: '#f6f1ea', paper: '#fffdf9', ink: '#231f2e', violet: '#5b2d86', rose: '#b94f78', gold: '#c9a24a', green: '#2f5c40' };
const dark = { bg: '#130f1d', paper: '#1d1729', ink: '#ece8f2', violet: '#c3a3ea', rose: '#e47fa2', gold: '#d7b462', green: '#7fb08c' };
const row = (p, y) => Object.entries(p).map(([n, c], i) => `<rect x="${i * 64}" y="${y}" width="58" height="40" rx="8" fill="${c}" stroke="#8886"/><text x="${i * 64 + 29}" y="${y + 56}" font-size="11" text-anchor="middle" fill="#888">${n}</text>`).join('');
svg(`<svg viewBox="0 0 448 140" width="448">${row(light, 0)}${row(dark, 74)}</svg>`, { caption: 'Light (top) and dark (bottom)' });
```

## Light, dark and Auto

On **Auto**, the app follows the phone's own setting (`prefers-color-scheme`). **Light** or **Dark** sets `data-theme` on the page, which the stylesheet uses to override it ([[applyTheme]]). The wreath's candles keep their own colours in both; only the light behind the wreath changes, from a warm haze to a candle glow.

!shot 390-dark-1-home | The home screen in dark mode

## Fonts

**Cormorant Garamond** for headings, **EB Garamond** for the prayers, and **Jost** for buttons and small print, from Google Fonts. Numbers use lining figures, because the serif's old-style "1" looks like a Roman "I".

## Folded and unfolded

On a phone the cards stack in one column. From **640 px** wide, an unfolded Samsung or a tablet, they become two columns: today, the intention and the numbers on the left; the calendar, past Advents and medals on the right.

!shot 884-light-1-home | Unfolded: two columns

The prayers sheet's header becomes two rows on a phone ([[src/css/0074-bible-and-phone-header.css]]).

## Less motion

Anyone whose phone is set to **reduce motion** gets no animation at all: still flames, no popping icons, no falling sparks ([[src/css/0160-celebration.css]]).
