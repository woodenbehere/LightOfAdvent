/* Gentle notes and this Advent's numbers */
/* ---------- gentle notes ---------- */
function drawDailyNote() {
  const el = $('dailyNote'),
    t = todayK(),
    s = season(t);
  el.hidden = true;
  if (s.kind !== 'advent' || state.days[t]) return;
  const before = adventDays(s.ay).filter(k => k < t && state.days[k]),
    st = streaks();
  if (!before.length) {
    if (s.idx > 0) {
      el.textContent = `Advent began on ${fmtLong(fromDk(s.start))}. It isn’t too late: light the candles and begin today, whenever you’re ready.`;
      el.hidden = false;
    }
    return;
  }
  const last = before[before.length - 1],
    gap = daysBetween(last, t);
  if (gap === 1 && st.cur >= 2) {
    el.textContent = `You’ve prayed ${st.cur} days in a row. The candles are ready whenever you are today.`;
    el.hidden = false;
  } else if (gap >= 2) {
    el.textContent = `Your last time at the wreath was ${fmtLong(fromDk(last))}. Missed days happen to everyone; Our Lord is glad whenever you return. Pray today whenever you’re ready.`;
    el.hidden = false;
  }
}

/* ---------- stats ---------- */
function drawStats() {
  const ay = focusAdvent(),
    a = adventSummary(ay),
    st = streaks();
  const advs = [
    ...new Set(
      prayedKeys()
        .map(k => season(k).ay)
        .filter(Boolean)
    ),
  ].length;
  $('statsTitle').textContent = `Advent ${ay}`;
  const box = (n, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${n}</b><span>${l}</span></div>`;
  $('stats').innerHTML =
    box(num(a.prayed), `Days prayed, of ${a.soFar} so far`, true) +
    box(num(st.cur), st.cur === 1 ? 'Day in a row' : 'Days in a row') +
    box(num(st.longest), 'Longest streak') +
    box(`${a.sundays}/4`, 'Sundays prayed') +
    box(num(Object.values(state.reflections).filter(r => r && r.text).length), 'Reflections') +
    box(num(advs), advs === 1 ? 'Advent with prayer' : 'Advents with prayer'); // any day prayed; the Advents medals need 7 days in each, in a row
}
