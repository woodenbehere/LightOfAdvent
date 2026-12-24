/* Icon rows: one icon per prayer */
/* =====================================================================
   One row of icons per section, as in Rose Garden of Mary: tap an icon (or swipe the
   next-prayer box) as each prayer is said. Progress is saved on every tap and swipe,
   for today only; the St. Andrew row keeps its count with the day's history.
   ===================================================================== */
let ROWS = {};
let hmState = { day: '', c: {} };
try {
  hmState = JSON.parse(localStorage.getItem(LS_KEY + '-rows') || 'null') || hmState;
} catch (e) {}
function hmCounts() {
  const d = new Date().toDateString();
  if (hmState.day !== d) hmState = { day: d, c: {} };
  return hmState.c;
}
function hmSave() {
  try {
    localStorage.setItem(LS_KEY + '-rows', JSON.stringify(hmState));
  } catch (e) {}
}
const isAndrew = key => key.endsWith(':sa');
function rowCount(key) {
  return isAndrew(key) ? Math.min(ANDREW_N, state.andrew[key.slice(0, 10)] || 0) : hmCounts()[key] || 0;
}
function rowLen(key) {
  return (ROWS[key] || []).length;
}
function rowFull(key) {
  return rowLen(key) > 0 && rowCount(key) >= rowLen(key);
}
function roseIcon() {
  let o = '',
    n = '';
  for (let k = 0; k < 5; k++)
    o += `<ellipse class="hp-o" cx="0" cy="-11" rx="11" ry="13" transform="rotate(${k * 72})"/>`;
  for (let k = 0; k < 5; k++)
    n += `<ellipse class="hp-i" cx="0" cy="-6" rx="6.5" ry="8.5" transform="rotate(${k * 72 + 36})"/>`;
  return o + n + `<path class="hp-c" d="M0,-3 C4,-3 4,3 0,3 C-5,3 -5,-5 1,-6 C7,-6 8,4 1,7"/>`;
}
// the same icons as Rose Garden of Mary for the same prayers; new ones drawn to match
const PR_ICON = {
  sc: `<circle class="hp-i" r="23"/><path class="hp-o" d="M-3.5,-17 h7 v10 h10 v7 h-10 v18 h-7 v-18 h-10 v-7 h10z"/>`,
  of: `<circle class="hp-i" r="24"/><g transform="scale(.7) translate(0,2)"><path class="hp-o" d="M1,-24 C5,-23 7,-18 8,-11 L10.5,3 C11.2,7 12.5,9.5 15,11.5 L9.5,18.5 L1,12 Z"/><path class="hp-o" d="M-1,-24 C-5,-23 -7,-18 -8,-11 L-10.5,3 C-11.2,7 -12.5,9.5 -15,11.5 L-9.5,18.5 L-1,12 Z"/><path class="hp-i" d="M9.5,18.5 L15,11.5 L21,16 L15.5,23 Z"/><path class="hp-i" d="M-9.5,18.5 L-15,11.5 L-21,16 L-15.5,23 Z"/></g>`,
  gb: `<path class="hp-o" d="M-4,-23 h8 v10 h11 v8 h-11 v28 h-8 v-28 h-11 v-8 h11z"/>`,
  pb: `<path class="hp-o" d="M0,-12 C-6,-17 -16,-18 -23,-15 V15 C-16,12 -6,13 0,18Z"/><path class="hp-o" d="M0,-12 C6,-17 16,-18 23,-15 V15 C16,12 6,13 0,18Z"/><path class="hp-c" d="M-17,-6 C-12,-8 -7,-8 -4,-6 M-17,1 C-12,-1 -7,-1 -4,1 M4,-6 C7,-8 12,-8 17,-6 M4,1 C7,-1 12,-1 17,1"/>`,
  hq: `<path class="hp-o" d="M-20,10 L-23,-13 L-11,-2 L0,-19 L11,-2 L23,-13 L20,10Z"/><path class="hp-i" d="M-20,10 h40 v8 h-40z"/>`,
  // a candle with its flame
  cn: `<rect class="hp-o" x="-6.5" y="-5" width="13" height="28" rx="2"/><path class="hp-i" d="M0,-25 C6.5,-17 6.5,-11 0,-8 C-6.5,-11 -6.5,-17 0,-25Z"/>`,
  // the wreath, sprinkled with holy water
  bl:
    [0, 45, 90, 135, 180, 225, 270, 315]
      .map(
        a => `<ellipse class="hp-o" cx="0" cy="-15" rx="4.6" ry="7.5" transform="rotate(${a + 20}) rotate(25 0 -15)"/>`
      )
      .join('') + `<path class="hp-i" d="M0,-8 C4,-2 5,2 5,4 A5,5 0 0 1 -5,4 C-5,2 -4,-2 0,-8Z"/>`,
  // the collect: a church window
  ex: `<path class="hp-o" d="M-15,22 V-4 C-15,-14 -8,-20 0,-25 C8,-20 15,-14 15,-4 V22Z"/><path class="hp-i" d="M-7,22 V2 C-7,-4 -4,-8 0,-11 C4,-8 7,-4 7,2 V22Z"/>`,
  // the O Antiphon: an O with a star
  oa: `<circle class="hp-o" r="20"/><circle class="hp-i" r="12"/><polygon class="hp-c" transform="scale(.95)" points="${STAR_PTS}"/>`,
  // St. Andrew's cross
  sa: `<path class="hp-o" d="M-19,-14 L-14,-19 L0,-5 L14,-19 L19,-14 L5,0 L19,14 L14,19 L0,5 L-14,19 L-19,14 L-5,0Z"/>`,
};
const prIcon = k => (k === 'hm' ? roseIcon() : PR_ICON[k]);
function hmRose(key, i, cls) {
  const it = ROWS[key][i];
  return `<button type="button" class="hm-rose ${cls}" data-i="${i}" aria-label="${esc(it.label)}${cls ? T(', prayed', ', dicta') : ''}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${prIcon(it.icon)}</svg></button>`;
}
function hmRowInner(key) {
  const c = rowCount(key),
    N = rowLen(key);
  let h = '';
  for (let i = 0; i < N; i++) h += hmRose(key, i, i < c ? (c >= N ? 'on gold' : 'on') : '');
  return h;
}
function hmRow(key) {
  return `<div class="hm-row${isAndrew(key) ? ' many' : ''}" data-key="${key}" role="group" aria-label="${T('Prayers said', 'Orationes dictae')}: ${rowCount(key)} / ${rowLen(key)}">${hmRowInner(key)}</div>`;
}
