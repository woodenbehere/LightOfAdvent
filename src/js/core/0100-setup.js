/* Settings, storage keys and the saved data */
/* ===================== end of editable section ===================== */

const APP_VERSION = '@@VERSION@@';
const REQUIRE_PIN = true; // the blank copy sets this to false: no PIN until you choose one
const LS_KEY = 'lightofadvent-data',
  THEME_KEY = 'lightofadvent-theme',
  PIN_KEY = 'lightofadvent-pin';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const uidGen = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const ANDREW_N = 15,
  ADVENT_PRAYED_MIN = 7; // an Advent counts toward "Advents in a row" with at least 7 days prayed

function blankState() {
  return { v: 1, days: {}, lit: {}, andrew: {}, reflections: {}, intention: '', journal: [], badges: {}, updatedAt: 0 };
}
/** @type {AppState} */
let state = blankState();
try {
  const raw = localStorage.getItem(LS_KEY);
  if (raw) {
    const s = JSON.parse(raw);
    if (s && s.days && typeof s.days === 'object') state = Object.assign(blankState(), s);
  }
} catch (e) {}
