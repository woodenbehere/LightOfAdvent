/* The finish button */
// the finish button at the very bottom: the day counts only when it is pressed
function doneBox() {
  const pd = prayDay(),
    k = pd.k,
    t = todayK(),
    d = state.days[k];
  if (pd.preview)
    return `<div class="done-box" id="doneBox"><p>${T('Advent has not begun', 'Adventus nondum coepit')}</p><span class="meta">${T(`Days count from the First Sunday of Advent, ${fmtLong(fromDk(k))}.`, `Dies numerantur a Dominica I Adventus.`)}</span></div>`;
  if (d) {
    const s = pd.s,
      where =
        s.kind === 'christmas'
          ? T('Christmas Day is counted.', 'Dies Nativitatis numeratus est.')
          : T(`Day ${s.idx + 1} of Advent is counted.`, `Dies ${s.idx + 1} Adventus numeratus est.`);
    return `<div class="done-box" id="doneBox"><p>${k === t ? T('Today’s prayers are complete', 'Preces hodiernae completae') : T('This day’s prayers are complete', 'Preces huius diei completae')}</p><span class="meta">${where} ${T('Thanks be to God.', 'Deo gratias.')}</span><button class="link-btn" id="unmarkDoneBtn" style="color:var(--rose);padding:0;min-height:36px">${T('Unmark this day', 'Diem revoca')}</button></div>`;
  }
  if (k > t)
    return `<div class="done-box" id="doneBox"><p>${T('Not yet', 'Nondum')}</p><span class="meta">${T('This day hasn’t come yet.', 'Hic dies nondum venit.')}</span></div>`;
  return `<div class="done-box" id="doneBox"><p>${k === t ? T('Finish today’s prayers', 'Preces hodiernas perfice') : T('Finish this day’s prayers', 'Preces huius diei perfice')}</p><span class="meta">${T('When you have prayed every part, tap below to count this day.', 'Omnibus dictis, tange infra ut hic dies numeretur.')}</span><button class="btn primary" id="finishBtn">${T('Amen. Prayers finished', 'Amen. Preces perfectae')}</button></div>`;
}
function bindDone() {
  const f = $('finishBtn');
  if (f)
    f.onclick = () => {
      const k = prayDay().k;
      addDay(k, { src: 'app', lang, fam: family });
      // every section turns gold once the prayers are finished
      const done = secDone(k);
      [...$('prayBody').querySelectorAll(':scope > details')].forEach((_, i) => {
        if (!done.includes(i + 1)) done.push(i + 1);
      });
      saveSec();
      const cs = hmCounts();
      rowKeys().forEach(key => {
        if (!isAndrew(key)) cs[key] = rowLen(key);
      });
      hmSave();
      $('prayBody')
        .querySelectorAll('.hm-row')
        .forEach(r => (r.innerHTML = hmRowInner(r.dataset.key)));
      applySecDone();
      updateNext();
      $('doneSlot').innerHTML = doneBox();
      bindDone();
      toast(T('Prayers finished. Thanks be to God.', 'Preces perfectae. Deo gratias.'));
    };
  const u = $('unmarkDoneBtn');
  if (u)
    u.onclick = () => {
      const k = prayDay().k;
      confirmBox(
        k === todayK() ? T('Unmark today?', 'Hodiernum diem revocare?') : T('Unmark this day?', 'Hunc diem revocare?'),
        T(
          'This day will show as not prayed, and its prayers go back to the start: no gold, nothing lit.',
          'Hic dies ut non oratus notabitur, et preces eius ab initio incipient: sine auro, nulla candela accensa.'
        ),
        T('Unmark', 'Revoca'),
        () => {
          unmarkDay(k);
          toast(T('Day unmarked', 'Dies revocatus'));
        },
        null,
        T('Keep it', 'Serva')
      );
    };
}
