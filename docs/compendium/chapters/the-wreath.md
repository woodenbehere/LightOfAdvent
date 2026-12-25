---
title: The wreath
summary: How the wreath is drawn: an evergreen ellipse of 280 leaves, candles placed so none hides another, and a flame that flickers.
shots: 390-light-2-wreath, 390-dark-1-home
---
The wreath is drawn entirely in **SVG**: shapes written as text, which the phone draws sharp at any size. There's no picture file; the same code draws it on the today card and in the prayers sheet, at any width, in light and dark.

!shot 390-light-2-wreath | The wreath on Christmas Eve evening: all four candles, and the white Christ candle lit for the vigil

## Seen from a little above

The ring is an **ellipse** (118 wide by 36 tall in a 320 × 232 drawing), which is what a circle looks like from a little above. That one choice gives the wreath its depth, and it makes the drawing order matter: things nearer the bottom of the ellipse are nearer to you.

| Step | Code |
|---|---|
| 280 leaves in two layers round the ellipse, splayed outward, with a little random size and turn, and 14 berries | [[ringParts]], [[leafP]] |
| a fixed random seed, so the scatter is the same every time | [[rng]] |
| leaves sorted into the **back** half and the **front** half | [[ringParts]] |
| the back half, then the candles from back to front, then the front half | [[wreathSvg]] |

Drawing the front leaves last means they cover the candles' feet: the candles stand *in* the evergreen.

```try
id: wreath-ring
title: The evergreen ring, back and front
kind: art
show: ringParts, leafP, rng
ideas: Thin the wreath: change `n = 70` to `n = 30` | A different scatter: change `rng(7)` to `rng(8)` (note that `ringCache` keeps the first ring, so the example clears it) | Make the leaves lie flat along the ring: change `side * 35` to `side * 5`
---
ringCache = null;
const p = ringParts();
const box = inner => `<svg viewBox="0 100 320 132" width="320">${inner}</svg>`;
svg(box(p.back), { caption: 'The back half: drawn first' });
svg(box(p.front), { caption: 'The front half: drawn last, over the candles\u2019 feet' });
svg(box(p.back + p.front), { caption: 'The whole ring' });
```

## Four candles, none hidden

The candles stand round the ellipse at 196°, 284°, 16° and 104° ([[W]]), going round in the order they're lit: back left, back right, front right (the rose candle), front left. Even angles (say 45°, 135°…) would put a back candle and a front candle at the same left-right place, and the front one would hide the other.

The white **Christ candle** stands in the middle, taller. [[wreathSvg]] draws the candles from the back, and slips the Christ candle in the moment it reaches the front half, so it's in front of the two back candles and behind the two front ones.

```try
id: wreath-weeks
title: The wreath, week by week
kind: art
show: wreathSvg
pull: W, CCOL, CWHITE, CANDLE, CANDLE_LA, ringParts, candleSvg, flameSvg, wreathState
inputs: Week 1 = 1 | Week 2 = 2 | Gaudete = 3 | Week 4 = 4 | Christmas = 5
ideas: Spread the candles evenly: in `W` change the angles to `[225, 315, 45, 135]` and see a front candle hide a back one | Make the Christ candle the same height as the others: change `104` to `82` | Give the rose candle to week 2: in `CCOL` swap the second and third colours
---
const sundays = ['2026-11-29', '2026-12-06', '2026-12-13', '2026-12-20', '2026-12-25'];
state = blankState();
for (let w = 1; w <= Math.min(input, 4); w++) state.lit['2026-w' + w] = sundays[w - 1] + 'T19:00:00';
if (input === 5) state.lit['2026-c'] = '2026-12-25T19:00:00';
svg(wreathSvg(sundays[input - 1]), { width: 360, caption: ['First Sunday', 'Second Sunday', 'Gaudete Sunday', 'Fourth Sunday', 'Christmas Day'][input - 1] });
```

## The flame

A lit candle gets [[flameSvg]]: a soft round glow (a radial gradient from warm yellow to clear), an outer flame and a pale core. The stylesheet makes it **flicker**: every 3.2 seconds it stretches, squashes and sways by a degree, pivoting at the wick, while the glow breathes. A candle just lit grows its flame from nothing in 0.9 seconds. All of it stops for anyone whose phone is set to reduce motion ([[src/css/0120-advent-wreath.css]]).

The candle waiting to be lit has a **gold wick** and a dashed gold ring that pulses above it. Each candle has a large invisible tap area, 48 units wide, so it's easy to hit with a finger.
