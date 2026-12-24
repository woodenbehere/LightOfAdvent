/* Gold sections and opening the prayers */
/* Opening a section yourself turns every section before it gold (kept for today only, per day of prayers). */
let secState = { day: '', d: {} };
try {
  secState = JSON.parse(localStorage.getItem(LS_KEY + '-sec') || 'null') || secState;
} catch (e) {}
function secDone(k) {
  const t = new Date().toDateString();
  if (secState.day !== t) secState = { day: t, d: {} };
  return secState.d[k] || (secState.d[k] = []);
}
function saveSec() {
  try {
    localStorage.setItem(LS_KEY + '-sec', JSON.stringify(secState));
  } catch (err) {}
}
function applySecDone() {
  const done = secDone(prayDay().k);
  [...$('prayBody').querySelectorAll(':scope > details')].forEach((d, i) => {
    const r = d.querySelector('.hm-row');
    d.classList.toggle('sec-done', done.includes(i + 1) || !!(r && rowFull(r.dataset.key)));
  });
}
$('prayBody').addEventListener('click', e => {
  const sm = e.target.closest('summary');
  if (!sm) return;
  const d = sm.parentElement;
  if (d.parentElement !== $('prayBody') || d.open) return; // only when you open a section yourself
  const idx = [...$('prayBody').querySelectorAll(':scope > details')].indexOf(d) + 1;
  if (idx < 2) return;
  const done = secDone(prayDay().k);
  let changed = false;
  for (let i = 1; i < idx; i++)
    if (!done.includes(i)) {
      done.push(i);
      changed = true;
    }
  if (changed) {
    saveSec();
    applySecDone();
  }
});
function clearSecGold(k) {
  if (secState.d) delete secState.d[k];
  saveSec();
  if (!$('prayOverlay').hidden && prayDay().k === k) applySecDone();
}
function redrawKeepingPlace() {
  if ($('prayOverlay').hidden) return;
  const sh = $('prayOverlay').querySelector('.sheet'),
    y = sh.scrollTop,
    open = [...$('prayBody').querySelectorAll('details')].map(d => d.open);
  drawPrayers();
  [...$('prayBody').querySelectorAll('details')].forEach((d, i) => {
    if (i < open.length) d.open = open[i];
  });
  sh.scrollTop = y;
}
function openPrayers(k) {
  prayCtx = { k };
  show('prayOverlay');
  drawPrayers();
  $('prayOverlay').querySelector('.sheet').scrollTop = 0;
  resumePlace();
}
