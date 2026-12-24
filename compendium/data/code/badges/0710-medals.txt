/* Medal drawings, the achievements grid and its pop-up */
/* medal icons: drawn in the same style as the wreath */
const txt = (t, y, fs, x) => `<text class="m-txt" x="${x || 0}" y="${y}" font-size="${fs}">${esc(t)}</text>`;
const starP = (x, y, s, cls) =>
  `<polygon class="${cls || 'm-star'}" transform="translate(${x},${y}) scale(${s})" points="${STAR_PTS}"/>`;
const mFlame = (x, y, s) =>
  `<path class="m-flame" transform="translate(${x},${y}) scale(${s || 1})" d="M0,-9 C3,-5 3,-2 0,-.5 C-3,-2 -3,-5 0,-9Z"/>`;
const mCandle = (x, base, h, cls, w, lit) =>
  `<rect class="${cls}" x="${x - w / 2}" y="${base - h}" width="${w}" height="${h}" rx="1"/>` +
  (lit ? mFlame(x, base - h - 0.5) : '');
function mSprig(y, w, n) {
  const r = rng(11);
  let s = '';
  for (let k = 0; k < n; k++) {
    const x = -w / 2 + (w * k) / (n - 1);
    s += `<path class="${r() < 0.5 ? 'm-leaf' : 'm-leaf2'}" d="M0,-4.2C1.6,-2.1 1.6,2.1 0,4.2C-1.6,2.1 -1.6,-2.1 0,-4.2Z" transform="translate(${x.toFixed(1)},${(y + (r() - 0.5) * 3).toFixed(1)}) rotate(${(50 + r() * 80).toFixed(0)})"/>`;
  }
  return s;
}
function mRing(R, n) {
  const r = rng(5);
  let s = '';
  for (let k = 0; k < n; k++) {
    const a = (k / n) * 2 * Math.PI,
      x = R * Math.cos(a),
      y = R * Math.sin(a);
    s += `<path class="${k % 2 ? 'm-leaf' : 'm-leaf2'}" d="M0,-4.4C1.7,-2.2 1.7,2.2 0,4.4C-1.7,2.2 -1.7,-2.2 0,-4.4Z" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${((a * 180) / Math.PI + 40 + r() * 20).toFixed(0)})"/>`;
  }
  return s;
}
const FOUR = ['m-vio', 'm-vio', 'm-rose', 'm-vio'];
const MEDAL_ICON = {
  candle1: b => mCandle(0, 14, 22, 'm-vio', 8, 1) + mSprig(16, 26, 9),
  sun: b => mCandle(-8, 14, 20, 'm-vio', 7, 1) + mSprig(16, 30, 10) + txt(b.label, 11, b.label.length > 2 ? 12 : 15, 9),
  gaudete: b => mCandle(0, 14, 22, 'm-rose', 8, 1) + mSprig(16, 26, 9) + starP(-13, -10, 0.55) + starP(13, -10, 0.55),
  sundays: b =>
    [0, 1, 2, 3].map(i => mCandle(-12 + 8 * i, 12, [17, 19, 19, 17][i], FOUR[i], 6, 1)).join('') + mSprig(14, 34, 12),
  allLit: b =>
    mRing(17, 22) +
    [0, 1, 2, 3]
      .map(i => {
        const a = ((45 + 90 * i) * Math.PI) / 180;
        return (
          `<circle class="${FOUR[i]}" cx="${(17 * Math.cos(a)).toFixed(1)}" cy="${(17 * Math.sin(a)).toFixed(1)}" r="3.2"/>` +
          mFlame(+(17 * Math.cos(a)).toFixed(1), +(17 * Math.sin(a)).toFixed(1) - 2.5, 0.75)
        );
      })
      .join('') +
    starP(0, 0, 0.95, 'm-star'),
  week: b =>
    [0, 1, 2, 3, 4, 5, 6]
      .map(i => `<circle class="${i === 0 ? 'm-vio' : 'm-ink'}" cx="${-15 + 5 * i}" cy="12" r="2.2"/>`)
      .join('') + txt('7', 5, 19),
  whole: b =>
    [0, 1, 2, 3].map(i => mCandle([-14, -7, 7, 14][i], 12, [15, 17, 17, 15][i], FOUR[i], 5.5, 1)).join('') +
    mCandle(0, 12, 22, 'm-white', 6, 1) +
    mSprig(14, 34, 12),
  oant: b =>
    txt('O', 9, 28) +
    [0, 1, 2, 3, 4, 5, 6]
      .map(i => {
        const a = ((-90 + (i * 360) / 7) * Math.PI) / 180;
        return `<circle class="m-vio" cx="${(15.5 * Math.cos(a)).toFixed(1)}" cy="${(-1 + 15.5 * Math.sin(a)).toFixed(1)}" r="1.9"/>`;
      })
      .join(''),
  ember: b =>
    `<ellipse class="m-ink" cx="0" cy="13" rx="16" ry="3.5"/>` +
    mFlame(-9, 10, 1.25) +
    mFlame(0, 9, 1.6) +
    mFlame(9, 10, 1.25),
  star: b => starP(0, -5, 1.75) + mSprig(16, 30, 10),
  christ: b => mCandle(0, 15, 20, 'm-white', 8, 1) + starP(0, -17, 0.62) + mSprig(17, 28, 9),
  flame: b => mFlame(0, -3, 1.9) + txt(b.label, 17, b.label.length > 1 ? 12 : 14),
  family: b =>
    [
      [-11, 3, 0.8],
      [0, 0, 1],
      [11, 3, 0.8],
    ]
      .map(
        ([x, y, s]) =>
          `<g transform="translate(${x},${y}) scale(${s})"><circle class="m-ink" cy="-8" r="4"/><path class="m-ink" d="M-6,9 C-6,0 -4,-3 0,-3 C4,-3 6,0 6,9Z"/></g>`
      )
      .join('') + (b.label ? txt(b.label, 22, 10) : mFlame(0, -15, 0.7)),
  andrew: b =>
    `<path class="m-inks" style="stroke-width:3.4" d="M-10,-14 L10,6 M10,-14 L-10,6"/>` + txt(b.label, 19, 11),
  andrewStar: b =>
    `<path class="m-inks" style="stroke-width:3.4" d="M-10,-13 L10,7 M10,-13 L-10,7"/>` + starP(0, 15, 0.7),
  latin: b => txt('VENI', 5, 13),
  quill: b =>
    `<path class="m-vio" d="M-9,14 C-6,0 2,-12 13,-17 C10,-6 3,4 -7,15Z"/><path class="m-ink" d="M-11,17 l2,-4 2.5,2z"/>` +
    starP(11, 9, 0.6),
  stars: b => starP(0, -7, 1.2) + txt(b.label, 16, 13),
  rings: b => mRing(17, 24) + txt(b.label, 6, 17),
};
function medalSvg(b, on) {
  return `<svg class="medal${on ? '' : ' locked'}" viewBox="-36 -36 72 72" aria-hidden="true"><circle class="m-bg" r="32"/><circle class="m-ring" r="26.5"/>${MEDAL_ICON[b.icon](b)}${on ? '' : `<g transform="translate(22,22)"><circle r="9" style="fill:var(--paper)"/><rect class="m-lock" x="-4.5" y="-1" width="9" height="7" rx="1.2"/><path class="m-lock-s" style="stroke-width:1.6" d="M-2.6,-1 v-2.2 a2.6,2.6 0 0 1 5.2,0 v2.2"/></g>`}</svg>`;
}
function drawBadges() {
  const got = BADGES.filter(b => state.badges[b.id]).length;
  $('badgeCount').textContent = `${got} of ${BADGES.length} earned`;
  $('badges').innerHTML = BADGES.map(b => {
    const d = state.badges[b.id];
    return `<button class="badge${d ? '' : ' locked'}" data-b="${b.id}" aria-label="${esc(b.name)}: ${d ? `earned ${fmtDate(d)}` : `locked. ${esc(b.hint)}`}">${medalSvg(b, !!d)}<span class="b-name">${esc(b.name)}</span><span class="b-sub">${d ? `Earned ${fmtShort(d)}${new Date(d).getFullYear() !== new Date().getFullYear() ? ', ' + new Date(d).getFullYear() : ''}` : esc(b.hint)}</span></button>`;
  }).join('');
}
$('badges').addEventListener('click', e => {
  const el = e.target.closest('[data-b]');
  if (!el) return;
  const b = BADGES.find(x => x.id === el.dataset.b);
  showBadges([b], false);
});
let badgeQueue = [];
function showBadges(list, fresh) {
  badgeQueue = list.map(b => ({ b, fresh }));
  nextBadge();
}
function nextBadge() {
  const it = badgeQueue.shift();
  if (!it) {
    hide('badgeOverlay');
    return;
  }
  const { b, fresh } = it,
    d = state.badges[b.id];
  $('badgeEyebrow').textContent = fresh ? 'Achievement unlocked' : d ? 'Achievement' : 'Not yet earned';
  $('badgeBig').innerHTML = medalSvg(b, !!d);
  $('badgeTitle').textContent = b.name;
  $('badgeText').textContent = d ? `${b.hint}. Earned ${fmtDate(d)}.` : `${b.hint}.`;
  $('badgeOk').textContent = fresh ? 'Thanks be to God' : 'Close';
  show('badgeOverlay');
  if (fresh) celebrate();
}
$('badgeOk').onclick = () => nextBadge();
