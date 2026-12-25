/* Save and restore a backup */
/* ---------- backup / restore ---------- */
$('exportBtn').onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'light-of-advent-backup-' + todayK() + '.json';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
  toast('Backup saved to your downloads');
};
/* "23 days prayed, 3 reflections and 2 journal entries": what a record holds, for the restore question */
function historySummary(s) {
  const n = Object.keys(s.days || {}).length,
    r = Object.values(s.reflections || {}).filter(x => x && x.text).length,
    j = Array.isArray(s.journal) ? s.journal.length : 0;
  const parts = [`${n} ${n === 1 ? 'day' : 'days'} prayed`];
  if (r) parts.push(`${r} ${r === 1 ? 'reflection' : 'reflections'}`);
  if (j) parts.push(`${j} journal ${j === 1 ? 'entry' : 'entries'}`);
  return parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0];
}
function hasHistory(s) {
  return !!(
    Object.keys(s.days).length ||
    Object.keys(s.reflections).length ||
    journal().length ||
    Object.keys(s.lit).length
  );
}
$('importBtn').onclick = () => $('importFile').click();
$('importFile').onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d || !d.days || typeof d.days !== 'object') throw 0;
      const restore = () => {
        state = Object.assign(blankState(), d);
        save();
        evalBadges(false);
        calY = null;
        render();
        toast('Backup restored');
      };
      // a restore replaces everything, so ask first, saying what each holds (no need when this phone has nothing yet)
      if (!hasHistory(state)) restore();
      else
        confirmBox(
          'Replace your history with this backup?',
          `The backup${d.updatedAt ? ` (saved ${new Date(d.updatedAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })})` : ''} has ${historySummary(d)}. It will replace everything on this phone now: ${historySummary(state)}. This can’t be undone.`,
          'Replace',
          restore
        );
    } catch (err) {
      toast('That file isn’t a Light of Advent backup');
    }
    e.target.value = '';
  };
  r.readAsText(f);
};
