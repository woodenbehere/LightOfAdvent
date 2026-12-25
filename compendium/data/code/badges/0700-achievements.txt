/* Achievements: the list and how each is earned */
/* =====================================================================
   Achievements
   ===================================================================== */
const B = (id, name, hint, icon, label) => ({ id, name, hint, icon, label });
const BADGES = [
  B('candle1', 'First Candle', 'Light your first candle on the wreath', 'candle1'),
  B('sun1', 'First Sunday', 'Pray on the First Sunday of Advent', 'sun', 'I'),
  B('sun2', 'Second Sunday', 'Pray on the Second Sunday of Advent', 'sun', 'II'),
  B('sun3', 'Gaudete Sunday', 'Pray on Gaudete Sunday, the rose Third Sunday of Advent', 'gaudete'),
  B('sun4', 'Fourth Sunday', 'Pray on the Fourth Sunday of Advent', 'sun', 'IV'),
  B('sundays', 'Every Sunday', 'Pray on all four Sundays of one Advent', 'sundays'),
  B('allLit', 'All Four Lit', 'Light all four candles of the wreath', 'allLit'),
  B('week', 'A Full Week', 'Pray every day of one week of Advent, Sunday to Saturday', 'week'),
  B('whole', 'Whole Advent', 'Pray every day of Advent, from the First Sunday to Christmas Eve', 'whole'),
  B('oant', 'The O Antiphons', 'Pray every day from December 17 to 23, all seven O Antiphons', 'oant'),
  B('ember', 'Ember Days', 'Pray on the Ember Wednesday, Friday and Saturday after Gaudete Sunday', 'ember'),
  B('eve', 'Christmas Eve', 'Pray on Christmas Eve', 'star'),
  B('xmas', 'Christ Is Born', 'Pray on Christmas Day', 'christ'),
  B('streak3', '3 Days in a Row', 'Pray 3 days in a row', 'flame', '3'),
  B('streak7', '7 Days in a Row', 'Pray 7 days in a row', 'flame', '7'),
  B('streak14', '14 Days in a Row', 'Pray 14 days in a row', 'flame', '14'),
  B(
    'family',
    'Family at the Wreath',
    'Pray together as a family (Family mode, or mark a day prayed as a family)',
    'family'
  ),
  B('family7', 'Family Week', 'Pray together as a family on 7 days', 'family', '7'),
  B('andrew1', 'Fifteen Hails', 'Pray the St. Andrew prayer 15 times in one day', 'andrew', '15'),
  B(
    'andrew',
    'St. Andrew Novena',
    'Pray the St. Andrew prayer 15 times every day from November 30 to Christmas Eve',
    'andrewStar'
  ),
  B('latin', 'Veni, Domine', 'Pray the prayers in Latin', 'latin'),
  B('refl1', 'First Reflection', 'Write your first reflection', 'quill'),
  B('refl10', '10 Reflections', 'Write 10 reflections', 'stars', '10'),
  B('advent2', 'Two Advents', 'Pray at least 7 days in each of two Advents in a row', 'rings', '2'),
  B('advent3', 'Three Advents', 'Pray at least 7 days in each of three Advents in a row', 'rings', '3'),
  B('advent5', 'Five Advents', 'Pray at least 7 days in each of five Advents in a row', 'rings', '5'),
];
function earnedDates() {
  const D = state.days,
    keys = prayedKeys(),
    e = {},
    at = k => D[k].at;
  const lits = Object.entries(state.lit)
    .filter(([k]) => /-w\d$/.test(k))
    .map(([, v]) => v)
    .sort();
  if (lits.length) e.candle1 = lits[0];
  const w4 = Object.entries(state.lit)
    .filter(([k]) => /-w4$/.test(k))
    .map(([, v]) => v)
    .sort();
  if (w4.length) e.allLit = w4[0];
  const years = [...new Set(keys.map(k => season(k).ay).filter(Boolean))].sort();
  const firstAt = list => (list.every(k => D[k]) ? list.map(at).sort().pop() : null);
  const earliest = (id, v) => {
    if (v && (!e[id] || v < e[id])) e[id] = v;
  };
  for (const y of years) {
    for (let w = 1; w <= 4; w++) {
      const k = sundayOf(y, w);
      if (D[k]) earliest('sun' + w, at(k));
    }
    earliest('sundays', firstAt([1, 2, 3, 4].map(w => sundayOf(y, w))));
    const ad = adventDays(y);
    for (let w = 0; w * 7 + 6 < ad.length; w++) earliest('week', firstAt(ad.slice(w * 7, w * 7 + 7)));
    earliest('whole', firstAt(ad));
    earliest('oant', firstAt([17, 18, 19, 20, 21, 22, 23].map(d => `${y}-12-${d}`)));
    const em = [3, 5, 6].map(n => addDays(sundayOf(y, 3), n));
    if (em.every(k => k <= `${y}-12-24`)) earliest('ember', firstAt(em));
    if (D[`${y}-12-24`]) earliest('eve', at(`${y}-12-24`));
    if (D[`${y}-12-25`]) earliest('xmas', at(`${y}-12-25`));
    const an = [`${y}-11-30`, ...Array.from({ length: 24 }, (_, i) => `${y}-12-${pad(i + 1)}`)];
    if (an.every(k => (state.andrew[k] || 0) >= ANDREW_N))
      earliest('andrew', new Date(fromDk(`${y}-12-24`).setHours(21)).toISOString());
  }
  // streaks
  let run = 0,
    prev = null;
  for (const k of keys) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    prev = k;
    for (const n of [3, 7, 14]) if (run === n && !e['streak' + n]) e['streak' + n] = at(k);
  }
  const fam = keys.filter(k => D[k].fam);
  if (fam.length) e.family = at(fam[0]);
  if (fam.length >= 7) e.family7 = at(fam[6]);
  const a15 = Object.keys(state.andrew)
    .filter(k => state.andrew[k] >= ANDREW_N)
    .sort();
  if (a15.length)
    e.andrew1 = (state.andrewAt && state.andrewAt[a15[0]]) || new Date(fromDk(a15[0]).setHours(21)).toISOString();
  const la = keys.find(k => D[k].lang === 'la');
  if (la) e.latin = at(la);
  const refl = Object.values(state.reflections)
    .filter(r => r && r.text)
    .map(r => r.createdAt || r.updatedAt) // older reflections have no createdAt yet
    .sort();
  if (refl.length) e.refl1 = refl[0];
  if (refl.length >= 10) e.refl10 = refl[9];
  // Advents in a row (at least 7 days prayed in each)
  const good = years.filter(y => adventDays(y).filter(k => D[k]).length >= ADVENT_PRAYED_MIN);
  let r = 0,
    p = null;
  for (const y of good) {
    r = p !== null && y === p + 1 ? r + 1 : 1;
    p = y;
    const when = adventDays(y)
      .filter(k => D[k])
      .map(at)[ADVENT_PRAYED_MIN - 1];
    for (const n of [2, 3, 5]) if (r === n && !e['advent' + n]) e['advent' + n] = when;
  }
  return e;
}
function evalBadges(announce) {
  const e = earnedDates(),
    fresh = [];
  for (const b of BADGES) {
    if (e[b.id] && !state.badges[b.id]) {
      state.badges[b.id] = e[b.id];
      fresh.push(b);
    } else if (e[b.id] && state.badges[b.id] !== e[b.id]) state.badges[b.id] = e[b.id];
    else if (!e[b.id] && state.badges[b.id]) delete state.badges[b.id];
  }
  save();
  drawBadges();
  if (announce && fresh.length) showBadges(fresh, true);
}
