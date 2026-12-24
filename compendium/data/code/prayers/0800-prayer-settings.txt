/* Prayer sheet settings: language, Family mode, Bible, lines */
/* =====================================================================
   Prayers sheet
   ===================================================================== */
let prayCtx = { k: todayK() };
let lang = 'en';
try {
  lang = localStorage.getItem(LS_KEY + '-lang') === 'la' ? 'la' : 'en';
} catch (e) {}
let family = false;
try {
  family = localStorage.getItem(LS_KEY + '-fam') === '1';
} catch (e) {}
const T = (en, la) => (lang === 'la' ? la : en);
/* Which Bible the English Scripture readings come from: Douay-Rheims or World English Bible. Latin always uses the Vulgate. */
let bible = 'dr';
try {
  bible = localStorage.getItem(LS_KEY + '-bible') === 'web' ? 'web' : 'dr';
} catch (e) {}
function applyBible() {
  const bb = $('bibleBtn');
  bb.hidden = lang === 'la';
  bb.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.b === bible));
}
function scripture(key) {
  const R = READINGS[key];
  if (lang === 'la') return { ref: R.refLa, text: R.la, bible: '' };
  if (bible === 'web') {
    const w = READINGS_WEB[key];
    if (w && w.en) return { ref: w.ref, text: w.en, bible: 'World English Bible' };
    return { ref: R.ref + ' (DR)', text: R.en, bible: 'Douay-Rheims' };
  } // no WEB text: show the Douay-Rheims
  return { ref: R.ref, text: R.en, bible: 'Douay-Rheims' };
}
function roleTag(who) {
  if (family) {
    const r =
      who === 'lead' || who === 'v'
        ? T('Leader', 'Praeses')
        : who === 'all' || who === 'r'
          ? T('All', 'Omnes')
          : who === 'read'
            ? T('Reader', 'Lector')
            : '';
    return r ? `<span class="role${who === 'all' || who === 'r' ? ' all' : ''}">${r}</span>` : '';
  }
  return who === 'v' ? `<span class="vr">V.</span>` : who === 'r' ? `<span class="vr">R.</span>` : '';
}
const lines = arr =>
  arr
    .map(([who, t]) => (who === 'rub' ? `<p class="rub">${esc(t)}</p>` : `<p class="ln">${roleTag(who)}${esc(t)}</p>`))
    .join('');
