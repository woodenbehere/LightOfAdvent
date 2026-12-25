/* Drawing the day's prayers */
// the day whose prayers are shown (outside Advent: the coming First Sunday, as a preview)
function prayDay() {
  const s = season(prayCtx.k);
  return s.kind === 'none' ? { k: s.next, preview: true, s: season(s.next) } : { k: prayCtx.k, preview: false, s };
}
function drawPrayers() {
  const P = lang === 'la' ? PRAYERS_LA : PRAYERS,
    pd = prayDay(),
    k = pd.k,
    s = pd.s,
    xmas = s.kind === 'christmas';
  $('prayTitle').textContent = T(
    xmas ? 'Christmas Prayers' : 'Advent Prayers',
    xmas ? 'Preces Nativitatis' : 'Preces Adventus'
  );
  const lb = $('langBtn');
  lb.dataset.lang = lang;
  lb.setAttribute('aria-label', T('Show prayers in Latin', 'Show prayers in English')); // English on purpose: the way back for someone who doesn't read Latin
  $('prayBody').lang = lang === 'la' ? 'la' : 'en';
  applyBible();
  const it = state.intention;
  let h = it
    ? `<div class="pray-intent"><span class="label">${T('Praying for', 'Pro intentione')}</span><p>${esc(it)}</p></div>`
    : '';
  if (pd.preview)
    h += `<div class="prev-note">${T(`A preview: these are the prayers for the First Sunday of Advent, ${fmtLong(fromDk(k))}.`, `Prospectus: preces Dominicae I Adventus, ${fmtLong(fromDk(k))}.`)}</div>`;
  const info = xmas
    ? T('Christmas Day · Christ is born!', 'Dies Nativitatis · Christus natus est!')
    : T(
        `Week ${s.week} · Day ${s.idx + 1} of ${s.total}${s.week === 3 ? ' · Rejoice, the Lord is near' : ''}`,
        `Hebdomada ${ROM[s.week - 1]} · dies ${s.idx + 1} ex ${s.total}${s.week === 3 ? ' · Gaudete, Dominus prope est' : ''}`
      );
  h += `<div class="day-info${!xmas && s.week === 3 && s.dow === 0 ? ' gaudete' : ''}"><b>${esc(dayTitle(k, lang === 'la'))}</b>${esc(info)}${k !== todayK() && !pd.preview ? ` · ${esc(fmtLong(fromDk(k)))}` : ''}</div>`;
  h += `<div class="fam-row"><span class="label">${T('Praying', 'Orantes')}</span><span class="mode-pill" role="group" aria-label="${T('Family mode', 'Modus familiae')}"><button id="famOff" aria-pressed="${!family}">${T('Just me', 'Solus')}</button><button id="famOn" aria-pressed="${family}">${T('Family', 'Familia')}</button></span></div>`;
  const sec = (n, title, sub, body, id) =>
    `<details data-sec="${id}"><summary><span class="n">${n}</span><span class="st-t">${title}${sub ? `<span class="sum-sub">${esc(sub)}</span>` : ''}</span></summary><div class="prayer">${body}</div></details>`;
  const wk = xmas ? 5 : s.week,
    sc = scripture(readingKey(k)),
    o = oDay(k);
  // each section is a row of prayers; a prayer is [icon, English name, Latin name, its text]
  const it_ = (icon, en, la, html) => ({ icon, label: T(en, la), html });
  const S = [];
  S.push({
    id: 'sc',
    title: T('Sign of the Cross', 'Signum Crucis'),
    items: [it_('sc', 'Sign of the Cross', 'Signum Crucis', lines(P.signOfCross))],
  });
  if (!xmas && s.idx === 0)
    S.push({
      id: 'bl',
      title: T('Blessing of the Wreath', 'Benedictio Coronae'),
      sub: T('First Sunday only', 'Dominica I tantum'),
      items: [it_('bl', 'Blessing of the Wreath', 'Benedictio Coronae', lines(P.blessing))],
    });
  S.push({
    id: 'rd',
    title: T('Scripture', 'Lectio'),
    sub: sc.ref,
    items: [
      it_(
        'pb',
        sc.ref,
        sc.ref,
        `<p class="ref-line">${esc(sc.ref)}${sc.bible ? ' · ' + sc.bible : ''}</p><p class="ln">${roleTag('read')}${esc(sc.text)}</p>`
      ),
    ],
  });
  S.push({
    id: 'cn',
    title: T(xmas ? 'Lighting the Christ Candle' : 'Lighting the Candles', 'Accensio candelarum'),
    sub: P.candleRubric[wk],
    top: `<p class="rub">${esc(P.candleRubric[wk])}${!pd.preview && k === todayK() ? T(' Tap the wreath as you light them.', ' Tange coronam dum accendis.') : ''}</p><div class="wreath-mini" id="sheetWreath">${wreathSvg(k)}</div>`,
    items: [it_('cn', 'Candle prayer', 'Oratio candelarum', lines(P.candle[wk]) + (xmas ? '' : lines(P.comeLord)))],
  });
  S.push({
    id: 'co',
    title: xmas
      ? T('Collect of Christmas', 'Collecta Nativitatis')
      : T(`Collect of the ${ORD[wk - 1]} Sunday`, `Collecta Dominicae ${ROM[wk - 1]}`),
    sub: wk === 3 ? 'Aurem tuam' : xmas ? '' : 'Excita',
    items: [
      it_(
        'ex',
        'Collect',
        'Collecta',
        lines([
          ['lead', P.collect[wk]],
          ['r', P.amen],
        ])
      ),
    ],
  });
  if (o)
    S.push({
      id: 'oa',
      title: T('O Antiphon', 'Antiphona O'),
      sub: P.oAntiphon[o][0],
      items: [it_('oa', P.oAntiphon[o][0], P.oAntiphon[o][0], lines([['all', P.oAntiphon[o][1]]]))],
    });
  S.push({
    id: 'of',
    title: T('Our Father', 'Pater Noster'),
    items: [it_('of', 'Our Father', 'Pater Noster', lines(P.ourFather))],
  });
  S.push({
    id: 'hm',
    title: T('Hail Mary', 'Ave Maria'),
    items: [it_('hm', 'Hail Mary', 'Ave Maria', lines(P.hailMary))],
  });
  S.push({
    id: 'gb',
    title: T('Glory Be', 'Gloria Patri'),
    items: [it_('gb', 'Glory Be', 'Gloria Patri', lines(P.gloryBe))],
  });
  const cl = xmas ? P.closingChristmas : P.closing;
  S.push({
    id: 'cl',
    title: T('Closing Prayer', 'Oratio conclusiva'),
    sub: 'Alma Redemptoris Mater',
    items: [
      it_('hq', 'Alma Redemptoris Mater', 'Alma Redemptoris Mater', lines(cl.slice(0, 5))),
      it_('sc', 'Blessing and Sign of the Cross', 'Benedictio et Signum Crucis', lines(cl.slice(5))),
    ],
  });
  if (andrewDay(k))
    S.push({
      id: 'sa',
      title: T('St. Andrew Christmas Novena', 'Novena Sancti Andreae'),
      sub: T('15 times a day', 'quindecies in die'),
      top: `<p class="rub">${esc(P.andrewRubric)}</p>`,
      items: Array.from({ length: ANDREW_N }, (_, j) =>
        it_(
          'sa',
          `St. Andrew prayer · ${j + 1} of ${ANDREW_N}`,
          `Oratio S. Andreae · ${j + 1} ex ${ANDREW_N}`,
          lines([['all', P.andrew]])
        )
      ),
    });
  ROWS = {};
  let i = 1;
  for (const x of S) {
    const key = `${k}:${x.id}`;
    ROWS[key] = x.items;
    h += sec(
      i++,
      x.title,
      x.sub || '',
      `${x.top || ''}${hmRow(key)}<div class="next-slot" data-key="${key}"></div>`,
      x.id
    );
  }
  h += `<div id="doneSlot" style="margin-top:14px">${doneBox()}</div><div id="praySpacer" aria-hidden="true"></div>`;
  $('prayBody').innerHTML = h;
  applySecDone();
  updateNext();
  bindDone();
}
