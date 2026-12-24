/* Stepping one prayer, wreath taps and Family mode */
function stepBead(dir) {
  const slots = [...$('prayBody').querySelectorAll('.next-slot')];
  let i = slots.findIndex(sl => sl.innerHTML);
  if (i < 0) {
    if (dir > 0) return;
    i = slots.length - 1;
  }
  const rowOf = sl => $('prayBody').querySelector(`.hm-row[data-key="${sl.dataset.key}"]`);
  let row = rowOf(slots[i]),
    n = rowCount(row.dataset.key);
  if (dir < 0 && n === 0) {
    if (i === 0) return;
    row = rowOf(slots[i - 1]);
    n = rowCount(row.dataset.key);
  } // back across into the previous row
  try {
    navigator.vibrate && navigator.vibrate(8);
  } catch (err) {}
  viaSwipe = true;
  try {
    setBeads(row, Math.max(0, Math.min(rowLen(row.dataset.key), n + dir)));
  } finally {
    viaSwipe = false;
  }
}
wreathEvents($('prayBody'), () => (prayDay().preview ? 'preview' : prayDay().k));
$('prayBody').addEventListener('click', e => {
  if (e.target.closest('#famOn')) {
    setFamily(true);
  } else if (e.target.closest('#famOff')) {
    setFamily(false);
  }
});
function setFamily(v) {
  family = v;
  try {
    localStorage.setItem(LS_KEY + '-fam', v ? '1' : '0');
  } catch (e) {}
  redrawKeepingPlace();
}
