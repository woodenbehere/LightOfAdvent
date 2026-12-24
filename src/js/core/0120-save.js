/* Saving to the phone */
function save() {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch (e) {}
}
