/* Pick up where you left off; header buttons */
/* Pick up where I left off: reopening the prayers partway through (closing with ×, leaving or closing the app)
   goes straight back to the next prayer; with every prayer said, to the Amen (Finish) button. */
function resumePlace() {
  const pd = prayDay();
  if (pd.preview || state.days[pd.k] || !anySaid()) return; // finished, preview or not started: open at the top, collapsed
  const body = $('prayBody'),
    sh = $('prayOverlay').querySelector('.sheet'),
    slot = [...body.querySelectorAll('.next-slot')].find(sl => sl.innerHTML);
  let t;
  if (slot) {
    const sec = slot.closest('#prayBody > details');
    if (sec) sec.open = true;
    t = sec;
  } else t = $('doneSlot');
  if (!t) return;
  requestAnimationFrame(() => {
    sh.scrollTop = alignTop(t);
  });
}
$('prayClose').onclick = () => hide('prayOverlay');
const FS_STEPS = [0.85, 1, 1.15, 1.3, 1.5, 1.75];
let fsIdx = 1;
try {
  const v = parseInt(localStorage.getItem(LS_KEY + '-fs'), 10);
  if (v >= 0 && v < FS_STEPS.length) fsIdx = v;
} catch (e) {}
function applyFs() {
  $('prayBody').style.setProperty('--ps', FS_STEPS[fsIdx]);
  $('fsDown').disabled = fsIdx === 0;
  $('fsUp').disabled = fsIdx === FS_STEPS.length - 1;
}
function stepFs(d) {
  fsIdx = Math.max(0, Math.min(FS_STEPS.length - 1, fsIdx + d));
  try {
    localStorage.setItem(LS_KEY + '-fs', fsIdx);
  } catch (e) {}
  applyFs();
}
$('bibleBtn').addEventListener('click', e => {
  const b = e.target.closest('[data-b]');
  if (!b || b.dataset.b === bible) return;
  bible = b.dataset.b;
  try {
    localStorage.setItem(LS_KEY + '-bible', bible);
  } catch (err) {}
  applyBible();
  redrawKeepingPlace();
  // English only: the DR | WEB switch is hidden while the prayers are in Latin
  toast(bible === 'web' ? 'Verses from the World English Bible' : 'Verses from the Douay-Rheims');
});
applyBible();
$('fsDown').onclick = () => stepFs(-1);
$('fsUp').onclick = () => stepFs(1);
applyFs();
$('langBtn').onclick = () => {
  lang = lang === 'la' ? 'en' : 'la';
  try {
    localStorage.setItem(LS_KEY + '-lang', lang);
  } catch (e) {}
  redrawKeepingPlace();
  redrawWreaths();
};
