/* Reflections notepad */
/* ---------- reflections notepad ---------- */
let reflCtx = null,
  reflDelArmed = false;
const reflGet = c => (state.reflections[c.k] && state.reflections[c.k].text ? state.reflections[c.k] : null);
function openRefl(c) {
  reflCtx = c;
  const r = reflGet(c);
  $('reflTitle').textContent = c.k === todayK() ? 'Today’s reflection' : `Reflection for ${fmtShort(fromDk(c.k))}`;
  const sub = dayTitle(c.k);
  $('reflMeta').textContent = [
    sub,
    state.intention ? `Praying for: ${state.intention}` : '',
    r ? `Last saved ${fmtShort(r.updatedAt)}` : '',
  ]
    .filter(Boolean)
    .join(' · ');
  $('reflText').value = r ? r.text : '';
  reflDelArmed = false;
  $('reflDelete').textContent = 'Delete reflection';
  $('reflDelete').hidden = !r;
  show('reflOverlay');
  setTimeout(() => $('reflText').focus(), 50);
}
function reflBack() {
  const b = reflCtx && reflCtx.back;
  if (b === 'calDayOverlay') {
    drawCalDay();
    show(b);
  }
}
$('reflCancel').onclick = () => {
  hide('reflOverlay');
  reflBack();
};
$('reflSave').onclick = () => {
  const t = $('reflText').value.trim();
  if (t) {
    const now = new Date().toISOString(),
      was = state.reflections[reflCtx.k];
    // createdAt stays from the first save, so editing an old reflection doesn't move the medals' dates
    state.reflections[reflCtx.k] = {
      text: t,
      createdAt: (was && (was.createdAt || was.updatedAt)) || now,
      updatedAt: now,
    };
  } else delete state.reflections[reflCtx.k];
  save();
  render();
  hide('reflOverlay');
  toast(t ? 'Reflection saved' : 'Reflection removed');
  evalBadges(true);
  reflBack();
};
$('reflDelete').onclick = () => {
  if (!reflDelArmed) {
    reflDelArmed = true;
    $('reflDelete').textContent = 'Tap again to delete this reflection';
    return;
  }
  delete state.reflections[reflCtx.k];
  save();
  render();
  hide('reflOverlay');
  toast('Reflection deleted');
  evalBadges(false);
  reflBack();
};
