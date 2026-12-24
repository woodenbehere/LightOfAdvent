/* Drawing the wreath in SVG */
/* =====================================================================
   The wreath: drawn in SVG, four candles (violet, violet, rose, violet)
   on an evergreen ring, and the white Christ candle in the middle.
   ===================================================================== */
function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const LEAF = ['#1e3f2c', '#2f5c40', '#4f8a5c'],
  BERRY = '#b8324f';
const leafP = (x, y, a, L, w, f) =>
  `<path d="M0,${-L}C${w},${-L / 2} ${w},${L / 2} 0,${L}C${-w},${L / 2} ${-w},${-L / 2} 0,${-L}Z" fill="${f}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${a.toFixed(0)})"/>`;
const W = { cx: 160, cy: 170, rx: 118, ry: 36, angs: [196, 284, 16, 104] };
let ringCache = null;
function ringParts() {
  if (ringCache) return ringCache;
  const r = rng(7),
    back = [],
    front = [],
    n = 70;
  for (let layer = 0; layer < 2; layer++) {
    const cols = layer ? [LEAF[1], LEAF[2]] : [LEAF[0], LEAF[1]];
    for (let i = 0; i < n; i++) {
      const t = (2 * Math.PI * (i + layer * 0.5)) / n;
      for (const side of [-1, 1]) {
        const rr = 1 + side * 0.11 + (r() - 0.5) * 0.06,
          x = W.cx + W.rx * rr * Math.cos(t),
          y = W.cy + W.ry * rr * Math.sin(t);
        const tang = (Math.atan2(W.ry * Math.cos(t), -W.rx * Math.sin(t)) * 180) / Math.PI,
          a = tang + side * 35 + (r() - 0.5) * 30;
        (Math.sin(t) > 0.02 ? front : back).push(
          leafP(x, y, a, 12 * (0.85 + r() * 0.25), 4.6, cols[Math.floor(r() * 2)])
        );
      }
    }
  }
  for (let i = 0; i < 14; i++) {
    const t = (2 * Math.PI * (i + 0.3)) / 14,
      x = W.cx + W.rx * Math.cos(t) + (r() - 0.5) * 8,
      y = W.cy + W.ry * Math.sin(t) + (r() - 0.5) * 6;
    (Math.sin(t) > 0.02 ? front : back).push(
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${BERRY}"/>`
    );
  }
  return (ringCache = { back: back.join(''), front: front.join('') });
}
const CCOL = [
    ['#5b2d86', '#3d1c5c'],
    ['#5b2d86', '#3d1c5c'],
    ['#d9849f', '#b85f7e'],
    ['#5b2d86', '#3d1c5c'],
  ],
  CWHITE = ['#fbf6ea', '#e2d6bd'];
function flameSvg(x, y, gid) {
  return `<circle class="glow" cx="${x}" cy="${y - 9}" r="24" fill="url(#${gid})"/><g class="fl"><path d="M${x},${y - 22}C${x + 7},${y - 12} ${x + 7},${y - 3} ${x},${y}C${x - 7},${y - 3} ${x - 7},${y - 12} ${x},${y - 22}Z" fill="#f7b733"/><path d="M${x},${y - 13}C${x + 3.2},${y - 7} ${x + 3.2},${y - 2.5} ${x},${y - 0.5}C${x - 3.2},${y - 2.5} ${x - 3.2},${y - 7} ${x},${y - 13}Z" fill="#fff4c9"/></g>`;
}
function candleSvg(id, x, base, h, col, w, lit, next, lighting, label, gid) {
  const top = base - h;
  return (
    `<g class="cand${lit ? ' lit' : ''}${next ? ' next' : ''}${lighting ? ' lighting' : ''}" data-c="${id}" role="button" tabindex="0" aria-label="${esc(label)}">` +
    `<rect class="hit" x="${x - 24}" y="${top - 34}" width="48" height="${h + 42}" rx="10"/>` +
    `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${h}" rx="2" fill="${col[0]}"/><rect x="${x + w / 2 - w * 0.3}" y="${top}" width="${w * 0.3}" height="${h}" fill="${col[1]}" opacity=".55"/>` +
    `<ellipse cx="${x}" cy="${top}" rx="${w / 2}" ry="${w * 0.18}" fill="${col[1]}"/><line class="wick" x1="${x}" y1="${top}" x2="${x}" y2="${top - 5}" stroke="#3a2a1a" stroke-width="1.4" stroke-linecap="round"/>` +
    (lit
      ? flameSvg(x, top - 3, gid)
      : next
        ? `<circle class="hint" cx="${x}" cy="${top - 14}" r="9" fill="none" stroke="#c9a24a" stroke-width="1.6" stroke-dasharray="3 3"/>`
        : '') +
    `</g>`
  );
}
