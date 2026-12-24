/* Keeping the next prayer under the header */
/* Keep the prayer you're on just under the header. When a section's row is finished it closes and the next opens;
   a tap moves the page only when a row is finished or the box has gone out of view, so it doesn't jump under your finger. */
let viaSwipe = false;
function alignTop(t) {
  const sh = $('prayOverlay').querySelector('.sheet');
  const top = Math.max(
    0,
    sh.scrollTop +
      t.getBoundingClientRect().top -
      sh.getBoundingClientRect().top -
      sh.querySelector('.sheet-head').offsetHeight -
      4
  );
  const sp = $('praySpacer');
  for (let n = 0; n < 3; n++) {
    const room = sh.scrollHeight - sp.offsetHeight - sh.clientHeight;
    sp.style.height = Math.max(0, top - room) + 'px';
  } // room at the end so the last prayers can reach the top too
  return top;
}
function alignNext(fromKey, finished, wasSec) {
  const body = $('prayBody'),
    sh = $('prayOverlay').querySelector('.sheet'),
    slot = [...body.querySelectorAll('.next-slot')].find(sl => sl.innerHTML);
  if (!slot) {
    if (finished && allSaid())
      setTimeout(() => {
        if (wasSec) wasSec.open = false;
        sh.scrollTo({ top: alignTop($('doneSlot')), behavior: 'smooth' });
      }, 450);
    return;
  }
  const secOf = el => el && el.closest('#prayBody > details'),
    from = body.querySelector(`.hm-row[data-key="${fromKey}"]`),
    fromSec = wasSec || secOf(from),
    toSec = secOf(slot);
  const moved = slot.dataset.key !== fromKey;
  const go = () => {
    if (!toSec) return;
    sh.scrollTo({ top: alignTop(toSec), behavior: 'smooth' });
  };
  if (toSec && (toSec !== fromSec || !toSec.open)) {
    setTimeout(
      () => {
        if (fromSec && fromSec !== toSec) fromSec.open = false;
        toSec.open = true;
        go();
      },
      finished ? 450 : 0
    );
    return;
  }
  if (moved) {
    setTimeout(go, finished ? 450 : 0);
    return;
  }
  const r = slot.getBoundingClientRect(),
    sr = sh.getBoundingClientRect(),
    head = sh.querySelector('.sheet-head').offsetHeight;
  if (viaSwipe || r.top < sr.top + head || r.bottom > sr.bottom) go(); // a swipe keeps your section at the top; a tap moves only if the box is out of view
}
