/* Days prayed: streaks, Advent summaries, marking and unmarking */
/* ---------- days prayed ---------- */
const prayedKeys = () => Object.keys(state.days).sort();
function streaks() {
  const days = prayedKeys(),
    t = todayK();
  let longest = 0,
    run = 0,
    prev = null;
  for (const k of days) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = k;
  }
  let k = state.days[t] ? t : state.days[addDays(t, -1)] ? addDays(t, -1) : null,
    cur = 0;
  while (k && state.days[k]) {
    cur++;
    k = addDays(k, -1);
  }
  return { cur, longest };
}
function adventSummary(ay) {
  const ks = adventDays(ay),
    t = todayK(),
    p = ks.filter(k => state.days[k]);
  let longest = 0,
    run = 0;
  for (const k of ks) {
    run = state.days[k] ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  return {
    ay,
    total: ks.length,
    soFar: ks.filter(k => k <= t).length,
    prayed: p.length,
    sundays: [1, 2, 3, 4].filter(w => state.days[sundayOf(ay, w)]).length,
    longest,
    xmas: !!state.days[`${ay}-12-25`],
    every: p.length === ks.length,
  };
}
// the Advent shown in the tracker: the current one, or the one coming next
function focusAdvent() {
  const s = season(todayK());
  if (s.kind !== 'none') return s.ay;
  const d = new Date();
  return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear();
}
function addDay(k, o) {
  const t = todayK();
  let at;
  if (k === t) at = new Date().toISOString();
  else {
    const d = fromDk(k);
    d.setHours(12, 0, 0, 0);
    at = d.toISOString();
  }
  state.days[k] = { at, src: o.src || 'mark', lang: o.lang || 'en', fam: !!o.fam };
  lightFor(k, at);
  save();
  render();
  evalBadges(true);
}
// praying a day lights that week's candle (or the Christ candle at Christmas) if it isn't lit yet
function lightFor(k, at) {
  const s = season(k);
  let key = null;
  if (s.kind === 'advent') key = `${s.ay}-w${s.week}`;
  else if (s.kind === 'christmas') key = `${s.ay}-c`;
  if (!key) return;
  const rec = state.lit[key];
  if (!rec || dk(rec) > k) state.lit[key] = at;
}
// unmarking a day (button, calendar or menu) resets that day's prayers: no gold, nothing lit
function unmarkDay(k) {
  delete state.days[k];
  for (const key in state.lit) if (dk(state.lit[key]) === k) delete state.lit[key];
  delete state.andrew[k];
  clearSecGold(k);
  {
    const cs = hmCounts();
    for (const key in cs) if (key.startsWith(k + ':')) delete cs[key];
    hmSave();
  }
  save();
  render();
  evalBadges(false);
  if (!$('prayOverlay').hidden) redrawKeepingPlace();
}
