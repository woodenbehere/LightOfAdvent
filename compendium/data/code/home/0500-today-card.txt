/* Today card */
/* ---------- today card ---------- */
function drawToday() {
  const t = todayK(),
    s = season(t),
    now = new Date(),
    day = state.days[t],
    c = $('todayCard');
  let title = '',
    why = '',
    acts = '',
    links = '';
  if (s.kind === 'advent') {
    title = dayTitle(t);
    const left = daysBetween(t, `${s.ay}-12-25`);
    why = `Day ${s.idx + 1} of ${s.total} · ${left === 1 ? 'Christmas is tomorrow' : `${left} days until Christmas`}`;
  } else if (s.kind === 'christmas') {
    title = dayTitle(t);
    why = 'Christ is born! Light the white Christ candle.';
  } else {
    title = `Advent begins ${fmtLong(fromDk(s.next))}`;
    const n = daysBetween(t, s.next);
    why = s.tide
      ? 'Merry Christmas. The wreath rests until Advent.'
      : `In ${n} ${n === 1 ? 'day' : 'days'}. You can read the prayers ahead of time.`;
  }
  const inSeason = s.kind !== 'none';
  const status = !inSeason
    ? ''
    : day
      ? `<div class="today-status done">${checkSvg()}<span>${day.src === 'app' ? 'Prayed today' : 'Marked prayed today'} at ${fmtTime(day.at)}${day.fam ? ' · as a family' : ''}</span></div>`
      : `<div class="today-status"><span style="color:var(--muted)">Not yet prayed today</span></div>`;
  if (inSeason) {
    acts = `<div class="actions"><button class="btn primary" id="prayBtn">Pray today’s prayers</button>${day ? `<button class="btn" id="unmarkBtn">Unmark today</button>` : `<button class="btn gold" id="markBtn">Mark today prayed</button>`}</div>`;
    const hasRefl = !!(state.reflections[t] && state.reflections[t].text);
    links = `<div class="link-row"><button class="link-btn" id="todayReflBtn">${hasRefl ? 'View today’s reflection' : 'Write a reflection'}</button><button class="link-btn" id="todayDayBtn">See today</button></div>`;
  } else
    acts = `<div class="actions" style="grid-template-columns:1fr"><button class="btn primary" id="prayBtn">Preview the prayers</button></div>`;
  c.innerHTML = `<span class="label">Today · ${esc(fmtLong(now))}</span>
    <p class="today-set${s.kind === 'advent' && s.week === 3 && s.dow === 0 ? ' gaudete' : ''}">${esc(title)}</p><p class="today-why">${esc(why)}</p>
    <div class="wreath-box" id="homeWreath">${wreathSvg(t)}</div><p class="wreath-cap" id="homeCap">${esc(wreathCaption(t))}</p>
    ${status}${acts}${links}`;
  $('prayBtn').onclick = () => openPrayers(t);
  if ($('markBtn')) $('markBtn').onclick = () => openMark(t);
  if ($('unmarkBtn'))
    $('unmarkBtn').onclick = () =>
      confirmBox(
        'Unmark today?',
        'Today will show as not prayed. Today’s prayers go back to the start: no gold, and today’s candles go out.',
        'Unmark',
        () => {
          unmarkDay(t);
          toast('Today unmarked');
        }
      );
  if ($('todayReflBtn')) $('todayReflBtn').onclick = () => openRefl({ k: t });
  if ($('todayDayBtn')) $('todayDayBtn').onclick = () => openCalDay(t);
}
const checkSvg = () =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--gold)"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="var(--gold-ink)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
wreathEvents($('todayCard'), () => todayK());
