/* Start-up */
// lock again after the page has been in the background for 2 minutes; redraw when a new day has begun
let hiddenAt = 0,
  shownDay = todayK();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    hiddenAt = Date.now();
    return;
  }
  if (shownDay !== todayK()) {
    shownDay = todayK();
    calY = null;
    render();
  }
  if (hiddenAt && Date.now() - hiddenAt > 120000 && $('lockScreen').hidden && pinRec) lock();
});
setInterval(() => {
  if (shownDay !== todayK()) {
    shownDay = todayK();
    calY = null;
    render();
  }
}, 60000);
$('appVersion').textContent = 'v' + APP_VERSION;
if (!state.litV2) {
  for (const k of prayedKeys()) lightFor(k, state.days[k].at);
  state.litV2 = 1;
  save();
}
evalBadges(false);
render();
if (pinRec || REQUIRE_PIN) lock();
else unlock();
$('noJsNote').hidden = true;
/* ---------- installable app support ---------- */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
// ask the browser to keep this app's saved data even when storage runs low
try {
  navigator.storage && navigator.storage.persist && navigator.storage.persist();
} catch (e) {}
