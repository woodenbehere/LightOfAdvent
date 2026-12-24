/* The next-prayer box and tapping icons */
/* The next prayer to say, shown under its row in the first section not yet finished. It follows your taps and swipes. */
function updateNext() {
  const slots = [...$('prayBody').querySelectorAll('.next-slot')],
    pd = prayDay();
  const cur = pd.preview || state.days[pd.k] ? null : slots.find(sl => !rowFull(sl.dataset.key));
  slots.forEach(sl => {
    if (sl !== cur) {
      sl.innerHTML = '';
      return;
    }
    const key = sl.dataset.key,
      i = rowCount(key),
      it = ROWS[key][i],
      N = rowLen(key);
    const of = N > 1 ? ` <span class="np-of">${i + 1} ${T('of', 'ex')} ${N}</span>` : '';
    sl.innerHTML = `<div class="next-prayer" aria-live="polite"><span class="np-label">${T('Next', 'Proxime')} · ${esc(isAndrew(key) ? T('St. Andrew prayer', 'Oratio S. Andreae') : it.label)}${of}<span class="np-hint" aria-hidden="true">‹ ${T('swipe', 'trahe')} ›</span></span>${it.html}</div>`;
  });
}
$('prayBody').addEventListener('click', e => {
  const b = e.target.closest('.hm-rose');
  if (!b) return;
  e.preventDefault();
  const row = b.closest('.hm-row'),
    key = row.dataset.key,
    c = rowCount(key),
    i = +b.dataset.i;
  setBeads(row, i === c - 1 ? c - 1 : Math.min(rowLen(key), c + 1)); // tap the newest icon to take it back; any other icon adds the next one
});
function setBeads(row, nc) {
  const key = row.dataset.key,
    pd = prayDay(),
    k = pd.k,
    c = rowCount(key),
    N = rowLen(key);
  if (pd.preview) {
    toast(T('Advent hasn’t begun yet: this is a preview', 'Adventus nondum incepit'));
    return;
  }
  if (k > todayK()) return;
  const was = [...$('prayBody').querySelectorAll('.next-slot')].find(sl => sl.innerHTML),
    wasSec = was && was.closest('#prayBody > details');
  if (isAndrew(key)) {
    if (nc) state.andrew[k] = nc;
    else delete state.andrew[k];
    if (!state.andrewAt) state.andrewAt = {};
    if (nc === ANDREW_N) state.andrewAt[k] = new Date().toISOString();
    save();
  } else {
    const cs = hmCounts();
    if (nc) cs[key] = nc;
    else delete cs[key];
    hmSave();
  }
  row.innerHTML = hmRowInner(key);
  row.setAttribute('aria-label', `${T('Prayers said', 'Orationes dictae')}: ${nc} / ${N}`);
  applySecDone();
  updateNext();
  if (nc === N && nc > c) {
    [...row.children].forEach((r, j) => {
      r.classList.add('pop');
      r.querySelector('svg').style.animationDelay = j * 40 + 'ms';
    });
    if (isAndrew(key)) {
      toast(T('Fifteen times prayed. Thanks be to God.', 'Quindecies dicta. Deo gratias.'));
      evalBadges(true);
    } else if (allSaid())
      toast(T('All the prayers are said. Tap Amen below to finish.', 'Omnes orationes dictae sunt. Tange Amen infra.'));
  } else if (nc > c) row.children[nc - 1].classList.add('pop');
  if (isAndrew(key) && c === ANDREW_N && nc < c) evalBadges(false);
  alignNext(key, nc === N && nc > c, wasSec);
}
function rowKeys() {
  return [...$('prayBody').querySelectorAll('.hm-row')].map(r => r.dataset.key);
}
function allSaid() {
  return rowKeys().every(rowFull);
}
function anySaid() {
  return rowKeys().some(key => rowCount(key) > 0);
}
