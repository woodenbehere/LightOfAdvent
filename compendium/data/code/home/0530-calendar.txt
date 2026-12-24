/* Calendar of Advent days and its day pop-up */
/* ---------- calendar of Advent days ---------- */
let calY = null;
function drawCal() {
  const fa = focusAdvent();
  if (!calY) calY = fa;
  const years = prayedKeys()
      .map(k => season(k).ay)
      .filter(Boolean),
    minY = Math.min(fa, ...years),
    t = todayK();
  const s = dk(adventStart(calY)),
    end = `${calY}-12-25`,
    gaud = sundayOf(calY, 3);
  let cells = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
      .map(w => `<div class="cal-wd" aria-hidden="true">${w}</div>`)
      .join(''),
    w = 0;
  for (let k = s; k <= end; k = addDays(k, 1)) {
    const d = fromDk(k),
      dow = d.getDay();
    if (dow === 0 || k === s) {
      w++;
      cells += `<div class="cal-wk">${k === end ? 'Christmas' : `Week ${w}`}</div>`;
      if (k === s) for (let i = 0; i < dow; i++) cells += `<div></div>`;
    }
    const p = state.days[k],
      fut = k > t,
      refl = state.reflections[k] && state.reflections[k].text,
      xm = k === end;
    const cls = [
      'cal-d',
      p ? 'p1' : '',
      dow === 0 && !xm ? (k === gaud ? 'gaud' : 'sun') : '',
      xm ? 'xmas' : '',
      k === t ? 'today' : '',
      fut ? 'future' : '',
    ].join(' ');
    const mo =
      d.getDate() === 1 || k === s
        ? `<span class="mo">${d.toLocaleDateString(undefined, { month: 'short' })}</span>`
        : '';
    const lbl =
      fromDk(k).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) +
      (xm ? ', Christmas' : dow === 0 ? `, ${k === gaud ? 'Gaudete Sunday' : 'Sunday of Advent'}` : '') +
      (p ? ', prayed' : ', not prayed') +
      (refl ? ', has a reflection' : '');
    cells += `<button class="${cls}" data-k="${k}" ${fut ? 'disabled' : ''} aria-label="${esc(lbl)}">${d.getDate()}${mo}${refl ? starSvg('st') : ''}</button>`;
  }
  const a = adventSummary(calY);
  $('calCard').innerHTML =
    `<div class="cal-head"><button class="cal-nav" id="calPrev" aria-label="Earlier Advent" ${calY <= minY ? 'disabled' : ''}>‹</button><h2>Advent ${calY}</h2><button class="cal-nav" id="calNext" aria-label="Later Advent" ${calY >= fa ? 'disabled' : ''}>›</button></div>
    <div class="meta" style="text-align:center;margin-top:-4px">${a.prayed} of ${a.total} days prayed${a.xmas ? ' · and Christmas Day' : ''}</div>
    <div class="cal-grid">${cells}</div>
    <div class="cal-legend"><span><i style="background:var(--violet)"></i>Prayed</span><span><i style="box-shadow:inset 0 0 0 1.6px var(--violet)"></i>Sunday</span><span><i style="box-shadow:inset 0 0 0 1.6px var(--rose)"></i>Gaudete Sunday</span><span><i style="background:var(--gold)"></i>Christmas</span><span><svg width="12" height="12" viewBox="-8 -8 16 16" aria-hidden="true" style="vertical-align:-1px;margin-right:4px"><polygon class="refl-star" points="${STAR_PTS}"/></svg>Reflection</span></div>`;
  $('calPrev').onclick = () => {
    calY--;
    drawCal();
  };
  $('calNext').onclick = () => {
    calY++;
    drawCal();
  };
}
$('calCard').addEventListener('click', e => {
  const b = e.target.closest('.cal-d');
  if (b && !b.disabled) openCalDay(b.dataset.k);
});

let calDayK = null;
function openCalDay(k) {
  calDayK = k;
  drawCalDay();
  show('calDayOverlay');
}
function drawCalDay() {
  const k = calDayK,
    p = state.days[k],
    t = todayK();
  $('calDayTitle').textContent = k === t ? `Today, ${fmtShort(fromDk(k))}` : fmtLong(fromDk(k));
  $('calDaySub').textContent = dayTitle(k);
  $('calDayMeta').textContent = p
    ? `${p.src === 'app' ? 'Prayed here' : 'Marked prayed'} at ${fmtTime(p.at)}${p.fam ? ' · as a family' : ''}${p.lang === 'la' ? ' · in Latin' : ''}`
    : k === t
      ? 'Not yet prayed today.'
      : 'Not marked as prayed.';
  const r = state.reflections[k];
  $('calDayRefl').hidden = !(r && r.text);
  if (r && r.text) $('calDayReflText').textContent = r.text;
  $('calDayReflBtn').textContent = r && r.text ? 'View or edit reflection' : 'Add reflection';
  const add = $('calDayAdd');
  add.textContent = p
    ? k === t
      ? 'Unmark today'
      : 'Unmark this day'
    : k === t
      ? 'Mark today prayed'
      : 'I prayed this day';
  add.classList.toggle('rose', !!p);
}
$('calDayClose').onclick = () => hide('calDayOverlay');
$('calDayReflBtn').onclick = () => {
  hide('calDayOverlay');
  openRefl({ k: calDayK, back: 'calDayOverlay' });
};
$('calDayPray').onclick = () => {
  hide('calDayOverlay');
  openPrayers(calDayK);
};
$('calDayAdd').onclick = () => {
  const k = calDayK;
  hide('calDayOverlay');
  if (state.days[k])
    confirmBox(
      k === todayK() ? 'Unmark today?' : 'Unmark this day?',
      `${fmtLong(fromDk(k))} will show as not prayed, and that day’s prayers go back to the start: no gold, nothing lit.`,
      'Unmark',
      () => {
        unmarkDay(k);
        toast('Day unmarked');
        drawCalDay();
        show('calDayOverlay');
      },
      () => show('calDayOverlay')
    );
  else openMark(k);
};
