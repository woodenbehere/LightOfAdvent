/* Past Advents, kept for comparison */
/* ---------- past Advents, kept for comparison ---------- */
// the chip on the Advent the home screen is about: coming, this one, or (from January) the one just past
const advChip = y =>
  todayK() < dk(adventStart(y)) ? 'Coming' : todayK() > `${y}-12-31` ? 'Last Advent' : 'This Advent';
function drawHist() {
  const fa = focusAdvent(),
    years = [
      ...new Set([
        fa,
        ...prayedKeys()
          .map(k => season(k).ay)
          .filter(Boolean),
      ]),
    ].sort((a, b) => b - a);
  $('adventHist').innerHTML = years
    .map(y => {
      const a = adventSummary(y),
        cur = y === fa;
      const chip = a.every
        ? `<span class="chip done">Every day</span>`
        : cur
          ? `<span class="chip">${advChip(y)}</span>`
          : '';
      return `<li class="hist-item"><div class="hist-body">${chip}<p class="hist-intent">Advent ${y}</p><div class="bar"><i style="width:${((a.prayed / a.total) * 100).toFixed(1)}%"></i></div><div class="meta">${a.prayed} of ${a.total} days · ${a.sundays} of 4 Sundays · longest run ${a.longest} ${a.longest === 1 ? 'day' : 'days'}${a.xmas ? ' · Christmas Day' : ''}</div></div><button class="link-btn" data-y="${y}">Calendar</button></li>`;
    })
    .join('');
}
$('adventHist').addEventListener('click', e => {
  const b = e.target.closest('[data-y]');
  if (!b) return;
  calY = +b.dataset.y;
  drawCal();
  $('calCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
