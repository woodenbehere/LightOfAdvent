---
title: Drawing the wreath
summary: The evergreen ring, leaf by leaf, and the candles and flames, all drawn as SVG.
shots: 390-light-2-wreath
---
The wreath on the today card and in the prayers sheet is drawn here as SVG: shapes written as text, which the phone draws sharp at any size, in light and dark. Nothing is a picture file. The chapter [[the-wreath|The wreath]] shows it built up step by step in live examples.

@@ ^
**`rng(seed)`** is a tiny random-number maker (the well-known *mulberry32*). Given the same seed, it gives the same numbers every time. The ring's leaves are scattered "at random", but with a fixed seed they're the same scatter on every phone and every drawing, so the wreath never shuffles when it's redrawn.

@@ LEAF
Three greens for the leaves, dark to light, and a deep red for the berries.

@@ leafP
**`leafP(x, y, a, L, w, f)`** draws one leaf: a pointed oval made of two curves, `L` long and `w` wide, moved to `x, y`, turned `a` degrees and filled with colour `f`.

@@ W
**`W`** is the wreath's geometry in a 320 × 232 drawing: the ring is an **ellipse** (centre 160, 170; 118 wide, 36 tall) because it's seen from a little above, and `angs` puts the four candles around it at 196°, 284°, 16° and 104°. Those angles are spread unevenly on purpose: seen from the front, two candles at the same left-right position would hide each other. They go round in lighting order: back left, back right, front right (the rose candle), front left.

@@ ringCache
**`ringCache`** keeps the finished ring, since it never changes.

@@ ringParts
**`ringParts()`** builds the ring once:

- **Two layers** of 70 positions round the ellipse, the second offset half a step and lighter, so the greens overlap like real foliage.
- At each position, **two leaves**, one just outside the line and one just inside (`side` is −1 or 1), each turned along the ring (`tang`, the direction of the ellipse at that point) and then splayed 35° outward, with a little random size and angle.
- **14 berries** spaced round it.

Each leaf goes in the **back** list if it's on the far half of the ellipse (`sin(t) ≤ 0.02`) or the **front** list if it's on the near half. [[wreathSvg]] draws the back, then the candles, then the front, so the near leaves cover the candles' feet and the candles stand *in* the wreath rather than on top of it.

@@ CCOL
Each candle's two colours, the face and a darker shade: violet, violet, rose, violet, and white for the Christ candle.

@@ flameSvg
**`flameSvg(x, y, gid)`** draws a lit flame: a soft round glow (a radial gradient from warm yellow to clear), an outer flame and a pale inner core. The CSS animates them gently: the flame flickers (a slight stretch and sway, `flicker`), the glow breathes (`glowp`), and both stop for anyone who has asked their phone to reduce motion.

@@ candleSvg
**`candleSvg(...)`** draws one candle as a group the person can tap:

- an invisible **hit area** (`.hit`) 48 wide and taller than the candle, so it's easy to tap on a phone;
- the candle's face, a darker strip down its right side for roundness, an oval top and a wick;
- a **flame** if lit; or, if it's the candle to light next, a dashed gold ring above the wick that pulses (`nbpulse`) and a gold wick.

The group carries `data-c` (0 to 3, or `c` for the Christ candle) for the tap handler, `role="button"` and a label such as "Rose candle, lit" for screen readers, and the class `lighting` for the moment it's lit, when the flame grows in (`lightup`).
