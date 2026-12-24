/* Mark a day prayed (from a printed booklet) */
/* ---------- mark a day prayed (from a printed booklet) ---------- */
let markK = null;
function openMark(k) {
  markK = k;
  const t = todayK();
  $('markTitle').textContent = k === t ? 'Mark today prayed' : 'Mark a day prayed';
  $('markMeta').textContent =
    (k === t ? `For today, ${fmtLong(new Date())}.` : `For ${fmtLong(fromDk(k))}.`) +
    ' Use this when you pray from a printed booklet.';
  $('markLatin').checked = lang === 'la';
  $('markFamily').checked = family;
  show('markOverlay');
}
$('markCancel').onclick = () => hide('markOverlay');
$('markGo').onclick = () => {
  const k = markK,
    t = todayK();
  hide('markOverlay');
  addDay(k, { src: 'mark', lang: $('markLatin').checked ? 'la' : 'en', fam: $('markFamily').checked });
  toast(k === t ? 'Today is marked prayed. God bless you.' : `Marked prayed for ${fmtShort(fromDk(k))}`);
};
