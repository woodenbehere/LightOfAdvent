/* The Advent season: First Sunday, weeks, day titles and readings */
/* ---------- the Advent season, worked out from the phone's clock ---------- */
// First Sunday of Advent: the fourth Sunday before Christmas
function adventStart(y) {
  const xmas = new Date(y, 11, 25);
  return new Date(y, 11, 25 - (xmas.getDay() || 7) - 21);
}
function season(k) {
  const d = fromDk(k),
    y = d.getFullYear(),
    s = dk(adventStart(y)),
    eve = `${y}-12-24`,
    xm = `${y}-12-25`;
  if (k >= s && k <= eve) {
    const n = daysBetween(s, k);
    return {
      kind: 'advent',
      ay: y,
      start: s,
      idx: n,
      week: Math.floor(n / 7) + 1,
      dow: d.getDay(),
      total: daysBetween(s, eve) + 1,
    };
  }
  if (k === xm) return { kind: 'christmas', ay: y, start: s };
  const next = k < s ? s : dk(adventStart(y + 1));
  return { kind: 'none', next, tide: (d.getMonth() === 11 && k > xm) || (d.getMonth() === 0 && d.getDate() <= 6) };
}
const adventDays = ay => {
  const s = dk(adventStart(ay)),
    out = [];
  for (let k = s; k <= `${ay}-12-24`; k = addDays(k, 1)) out.push(k);
  return out;
};
const sundayOf = (ay, w) => addDays(dk(adventStart(ay)), 7 * (w - 1));
const ORD = ['First', 'Second', 'Third', 'Fourth'],
  ROM = ['I', 'II', 'III', 'IV'];
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WD_LA = ['Dominica', 'Feria II', 'Feria III', 'Feria IV', 'Feria V', 'Feria VI', 'Sabbato'];
const CANDLE = ['first violet candle', 'second violet candle', 'rose candle', 'last violet candle'];
const CANDLE_LA = ['prima candela violacea', 'secunda candela violacea', 'candela rosea', 'ultima candela violacea'];
function oDay(k) {
  const d = fromDk(k);
  return d.getMonth() === 11 && d.getDate() >= 17 && d.getDate() <= 23 ? d.getDate() : 0;
}
function andrewDay(k) {
  const d = fromDk(k);
  return (d.getMonth() === 10 && d.getDate() === 30) || (d.getMonth() === 11 && d.getDate() <= 24);
}
function dayTitle(k, la) {
  const s = season(k),
    d = fromDk(k);
  if (s.kind === 'christmas') return la ? 'In Nativitate Domini' : 'The Nativity of the Lord';
  if (s.kind !== 'advent') return '';
  const eve = d.getMonth() === 11 && d.getDate() === 24,
    o = oDay(k);
  if (s.dow === 0) {
    const t = la
      ? `Dominica ${ROM[s.week - 1]} Adventus${s.week === 3 ? ' (Gaudete)' : ''}`
      : `${ORD[s.week - 1]} Sunday of Advent${s.week === 3 ? ' (Gaudete)' : ''}`;
    return eve ? (la ? t + ' · Vigilia Nativitatis' : t + ' · Christmas Eve') : t;
  }
  if (eve) return la ? 'Vigilia Nativitatis Domini' : 'Christmas Eve';
  if (o)
    return la ? `Die ${o} Decembris · ${PRAYERS_LA.oAntiphon[o][0]}` : `December ${o} · ${PRAYERS.oAntiphon[o][0]}`;
  return la
    ? `${WD_LA[s.dow]} hebdomadae ${ROM[s.week - 1]} Adventus`
    : `${WD[s.dow]} of the ${ORD[s.week - 1]} Week of Advent`;
}
function readingKey(k) {
  const s = season(k),
    d = fromDk(k),
    m = d.getMonth(),
    dt = d.getDate();
  if (s.kind === 'christmas') return 'd25';
  if (m === 11 && dt === 24) return 'd24';
  if (s.dow === 0) return 'sun' + s.week;
  if (m === 11 && dt >= 17) return 'd' + dt;
  const key = `w${s.week}d${s.dow}`;
  return READINGS[key] ? key : 'sun' + s.week;
}
