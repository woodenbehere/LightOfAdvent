/* Which candles burn, and lighting them */
// which candles burn on day k
function wreathState(k) {
  const s = season(k),
    t = todayK(),
    crec = s.ay && state.lit[`${s.ay}-c`];
  if (s.kind === 'advent') {
    const N = s.week,
      rec = state.lit[`${s.ay}-w${N}`],
      cur = !!(rec && dk(rec) <= k);
    const lit = [0, 1, 2, 3].map(i => i < N - 1 || (i === N - 1 && cur));
    // on Christmas Eve evening the Christ candle may be lit too (it glows once the fourth candle burns)
    const christ = !!(crec && dk(crec) <= k),
      eve = christEve(k);
    return {
      s,
      lit,
      christ,
      next: k === t && !cur ? N - 1 : -1,
      christNext: eve && cur && !christ,
      litToday: !!(rec && dk(rec) === t),
    };
  }
  if (s.kind === 'christmas') {
    const c = !!crec;
    return {
      s,
      lit: [1, 1, 1, 1].map(Boolean),
      christ: c,
      next: -1,
      christNext: k === t && !c,
      litToday: !!(crec && dk(crec) === t),
    };
  }
  const all = !!s.tide;
  return { s, lit: [all, all, all, all], christ: all, next: -1, christNext: false, litToday: false };
}
// the Christ candle opens from 4 PM on December 24 (the vigil), for today only
const CHRIST_EVE_HOUR = 16;
function christEve(k) {
  return k === todayK() && k.endsWith('-12-24') && new Date().getHours() >= CHRIST_EVE_HOUR;
}
// "Sunday", "yesterday": when an earlier day's candle was lit, for the message that it stays lit
function litOn(iso) {
  const d = fromDk(dk(iso)),
    y = addDays(todayK(), -1) === dk(iso);
  return y ? T('yesterday', 'heri') : lang === 'la' ? WD_LA[d.getDay()] : WD[d.getDay()];
}
const ORD_LA = ['prima', 'secunda', 'tertia', 'quarta'];
const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
let lightingId = null,
  wreathN = 0;
function wreathSvg(k) {
  const ws = wreathState(k),
    gid = 'wg' + ++wreathN,
    parts = ringParts(),
    la = lang === 'la';
  const pos = W.angs.map(a => [
    W.cx + W.rx * Math.cos((a * Math.PI) / 180),
    W.cy + W.ry * Math.sin((a * Math.PI) / 180),
  ]);
  const order = [0, 1, 2, 3].sort((a, b) => pos[a][1] - pos[b][1]);
  let o = '',
    christDone = false;
  const christ = () =>
    candleSvg(
      'c',
      W.cx,
      W.cy + 2,
      104,
      CWHITE,
      18,
      ws.christ,
      ws.christNext,
      lightingId === 'c',
      (la ? 'Candela Christi' : 'White Christ candle') + (ws.christ ? (la ? ', accensa' : ', lit') : ''),
      gid
    );
  for (const i of order) {
    if (!christDone && pos[i][1] > W.cy) {
      o += christ();
      christDone = true;
    }
    const name = la ? CANDLE_LA[i] : CANDLE[i];
    o += candleSvg(
      i,
      Math.round(pos[i][0]),
      Math.round(pos[i][1]) + 2,
      82,
      CCOL[i],
      16,
      ws.lit[i],
      ws.next === i,
      lightingId === i,
      name.charAt(0).toUpperCase() +
        name.slice(1) +
        (ws.lit[i]
          ? la
            ? ', accensa'
            : ', lit'
          : ws.next === i
            ? la
              ? '. Tange ut accendas'
              : '. Tap to light it'
            : ''),
      gid
    );
  }
  if (!christDone) o += christ();
  return `<svg class="wreath" viewBox="0 0 320 232" role="group" aria-label="${la ? 'Corona Adventus' : 'Advent wreath'}"><defs><radialGradient id="${gid}"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset=".45" stop-color="#ffc35a" stop-opacity=".25"/><stop offset="1" stop-color="#ffc35a" stop-opacity="0"/></radialGradient></defs>${parts.back}${o}${parts.front}</svg>`;
}
function wreathCaption(k) {
  const ws = wreathState(k),
    s = ws.s,
    t = todayK();
  if (s.kind === 'advent') {
    const N = s.week;
    if (k !== t) return '';
    if (ws.next >= 0) return `Tap the ${CANDLE[ws.next]} to light it`;
    if (ws.christNext) return 'Christmas Eve · tap the white Christ candle to light it';
    const burning = `${N === 1 ? 'One candle' : N === 2 ? 'Two candles' : N === 3 ? 'Three candles' : 'All four candles'} burning`;
    if (ws.christ) return 'All five candles burning · Christ is born';
    return ws.litToday ? `${burning} · tap the newest to take it back` : burning;
  }
  if (s.kind === 'christmas')
    return k !== t
      ? ''
      : ws.christ
        ? ws.litToday
          ? 'Christ is born. Tap the Christ candle to take it back'
          : 'Christ is born. All five candles burning'
        : 'Tap the white Christ candle to light it';
  return s.tide ? 'The wreath burns through Christmastide' : 'The wreath rests until Advent';
}
function onCandle(c, k) {
  const t = todayK();
  if (k !== t) {
    toast(T('Candles can be lit only for today', 'Candelae tantum hodie accendi possunt'));
    return;
  }
  const s = season(k);
  if (s.kind === 'advent' && c === 'c' && !christEve(k)) {
    toast(
      k.endsWith('-12-24')
        ? T(
            'The Christ candle can be lit from 4 PM on Christmas Eve',
            'Candela Christi in Vigilia Nativitatis vespere accendi potest'
          )
        : T('The white Christ candle is lit at Christmas', 'Candela Christi in Nativitate accenditur')
    );
    return;
  }
  if (s.kind === 'advent' && c !== 'c') {
    const N = s.week,
      i = +c,
      name = T(CANDLE[i], CANDLE_LA[i]);
    if (i < N - 1) {
      toast(
        T(
          `The ${CANDLE[i]} has burned since the ${ORD[i]} Sunday`,
          `${cap(CANDLE_LA[i])} ardet a Dominica ${ORD_LA[i]}`
        )
      );
      return;
    }
    if (i > N - 1) {
      const when = fmtShort(fromDk(sundayOf(s.ay, i + 1)));
      toast(
        T(
          `The ${CANDLE[i]} is lit on the ${ORD[i]} Sunday, ${when}`,
          `${cap(CANDLE_LA[i])} Dominica ${ORD_LA[i]} accenditur, ${when}`
        )
      );
      return;
    }
    const key = `${s.ay}-w${N}`,
      rec = state.lit[key];
    if (rec && dk(rec) <= k) {
      // only a candle lit today can be taken back: one lit on an earlier day stays, or earlier days would go dark
      if (dk(rec) !== t) {
        toast(
          T(
            `The ${name} was lit ${litOn(rec) === 'yesterday' ? 'yesterday' : 'on ' + litOn(rec)} and stays lit this week`,
            `${cap(name)} ${litOn(rec)} accensa est et hac hebdomada ardet`
          )
        );
        return;
      }
      delete state.lit[key];
      lightingId = null;
      save();
      redrawWreaths();
      toast(T(`The ${name} is taken back`, `${cap(name)} exstincta est`));
      evalBadges(false);
      return;
    }
    state.lit[key] = new Date().toISOString();
    lightingId = i;
    save();
    redrawWreaths();
    lightingId = null;
    toast(T(`The ${name} is lit. Come, Lord Jesus.`, `${cap(name)} accensa est. Veni, Domine Iesu.`));
    evalBadges(true);
    return;
  }
  if (s.kind === 'christmas' || s.kind === 'advent') {
    if (c !== 'c') {
      toast(
        T(
          'All four candles burn at Christmas. Light the Christ candle in the middle.',
          'In Nativitate quattuor candelae ardent. Accende candelam Christi in medio.'
        )
      );
      return;
    }
    if (s.kind === 'advent' && !wreathState(k).lit[3]) {
      toast(T('Light the last violet candle first', 'Prius accende ultimam candelam violaceam'));
      return;
    }
    const key = `${s.ay}-c`,
      rec = state.lit[key];
    if (rec) {
      if (dk(rec) !== t) {
        toast(
          T(
            'The Christ candle was lit on Christmas Eve and stays lit',
            'Candela Christi in Vigilia accensa est et ardet'
          )
        );
        return;
      }
      delete state.lit[key];
      save();
      redrawWreaths();
      toast(T('The Christ candle is taken back', 'Candela Christi exstincta est'));
      evalBadges(false);
      return;
    }
    state.lit[key] = new Date().toISOString();
    lightingId = 'c';
    save();
    redrawWreaths();
    lightingId = null;
    toast(T('Christ is born! Glory to God in the highest.', 'Christus natus est! Gloria in excelsis Deo.'));
    evalBadges(true);
    return;
  }
  toast(
    s.tide
      ? T(
          'Merry Christmas. The wreath rests after Christmastide until Advent.',
          'Corona post tempus Nativitatis usque ad Adventum quiescit.'
        )
      : T(
          `The wreath rests until Advent begins on ${fmtLong(fromDk(s.next))}`,
          `Corona quiescit usque ad Adventum, qui incipit ${fmtLong(fromDk(s.next))}`
        )
  );
}
function redrawWreaths() {
  const h = $('homeWreath');
  if (h) {
    h.innerHTML = wreathSvg(todayK());
    $('homeCap').textContent = wreathCaption(todayK());
  }
  const m = $('sheetWreath');
  if (m && !$('prayOverlay').hidden) m.innerHTML = wreathSvg(prayCtx.k);
}
function wreathEvents(el, getK) {
  el.addEventListener('click', e => {
    const c = e.target.closest('.cand');
    if (c) onCandle(c.dataset.c, getK());
  });
  el.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.cand')) {
      e.preventDefault();
      onCandle(e.target.closest('.cand').dataset.c, getK());
    }
  });
}
