/* Which candles burn, and lighting them */
// which candles burn on day k
function wreathState(k) {
  const s = season(k),
    t = todayK();
  if (s.kind === 'advent') {
    const N = s.week,
      rec = state.lit[`${s.ay}-w${N}`],
      cur = !!(rec && dk(rec) <= k);
    const lit = [0, 1, 2, 3].map(i => i < N - 1 || (i === N - 1 && cur));
    return { s, lit, christ: false, next: k === t && !cur ? N - 1 : -1, christNext: false };
  }
  if (s.kind === 'christmas') {
    const rec = state.lit[`${s.ay}-c`];
    const c = !!rec;
    return { s, lit: [1, 1, 1, 1].map(Boolean), christ: c, next: -1, christNext: k === t && !c };
  }
  const all = !!s.tide;
  return { s, lit: [all, all, all, all], christ: all, next: -1, christNext: false };
}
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
    return `${N === 1 ? 'One candle' : N === 2 ? 'Two candles' : N === 3 ? 'Three candles' : 'All four candles'} burning · tap the newest to take it back`;
  }
  if (s.kind === 'christmas')
    return k !== t
      ? ''
      : ws.christ
        ? 'Christ is born. Tap the Christ candle to take it back'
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
  if (s.kind === 'advent') {
    const N = s.week;
    if (c === 'c') {
      toast(T('The white Christ candle is lit at Christmas', 'Candela Christi in Nativitate accenditur'));
      return;
    }
    const i = +c;
    if (i < N - 1) {
      toast(`The ${CANDLE[i]} has burned since the ${ORD[i]} Sunday`);
      return;
    }
    if (i > N - 1) {
      toast(`The ${CANDLE[i]} is lit on the ${ORD[i]} Sunday, ${fmtShort(fromDk(sundayOf(s.ay, i + 1)))}`);
      return;
    }
    const key = `${s.ay}-w${N}`;
    if (state.lit[key] && dk(state.lit[key]) <= k) {
      delete state.lit[key];
      lightingId = null;
      save();
      redrawWreaths();
      toast(`The ${CANDLE[i]} is taken back`);
      evalBadges(false);
      return;
    }
    state.lit[key] = new Date().toISOString();
    lightingId = i;
    save();
    redrawWreaths();
    lightingId = null;
    toast(`The ${CANDLE[i]} is lit. Come, Lord Jesus.`);
    evalBadges(true);
    return;
  }
  if (s.kind === 'christmas') {
    if (c !== 'c') {
      toast('All four candles burn at Christmas. Light the Christ candle in the middle.');
      return;
    }
    const key = `${s.ay}-c`;
    if (state.lit[key]) {
      delete state.lit[key];
      save();
      redrawWreaths();
      toast('The Christ candle is taken back');
      evalBadges(false);
      return;
    }
    state.lit[key] = new Date().toISOString();
    lightingId = 'c';
    save();
    redrawWreaths();
    lightingId = null;
    toast('Christ is born! Glory to God in the highest.');
    evalBadges(true);
    return;
  }
  toast(
    s.tide
      ? 'Merry Christmas. The wreath rests after Christmastide until Advent.'
      : `The wreath rests until Advent begins on ${fmtLong(fromDk(s.next))}`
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
