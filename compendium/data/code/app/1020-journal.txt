/* Intentions journal */
/* ---------- intentions journal ---------- */
function journal() {
  if (!Array.isArray(state.journal)) state.journal = [];
  return state.journal;
}
let jEdit = null,
  jDel = null;
function drawJournal() {
  const all = [...journal()].sort((a, b) => b.createdAt - a.createdAt),
    open = all.filter(j => !j.usedAt),
    done = all.filter(j => j.usedAt);
  const item = j => {
    const meta =
      `Added ${fmtShort(new Date(j.createdAt))}` +
      (j.usedAt ? ` · Brought to the wreath ${fmtShort(j.usedAt)}` : '') +
      (j.text === state.intention ? ' · Today’s intention' : '');
    if (jEdit === j.id)
      return `<li class="j-item" data-id="${j.id}"><label class="label" for="jEditBox">Edit intention</label><textarea id="jEditBox">${esc(j.text)}</textarea>
      <div class="j-actions"><button class="link-btn" data-act="save">Save</button><button class="link-btn" data-act="cancel">Cancel</button></div></li>`;
    const acts =
      jDel === j.id
        ? `<span class="meta" style="align-self:center">Delete this entry?</span><button class="link-btn" data-act="cancel">Keep it</button><button class="link-btn" data-act="confirm" style="color:var(--rose)">Delete</button>`
        : `<button class="link-btn" data-act="today">${j.usedAt ? 'Pray for this again' : 'Pray for this today'}</button><button class="link-btn" data-act="edit">Edit</button><button class="link-btn" data-act="del" style="color:var(--rose)">Delete</button>`;
    return `<li class="j-item${j.usedAt ? ' done' : ''}" data-id="${j.id}"><p class="j-text">${esc(j.text)}</p><div class="meta">${meta}</div><div class="j-actions">${acts}</div></li>`;
  };
  $('journalList').innerHTML =
    `<div class="j-head">Waiting to be prayed (${open.length})</div>` +
    (open.length
      ? `<ul class="j-list">${open.map(item).join('')}</ul>`
      : `<p class="j-empty">Nothing saved yet. Intentions you add will wait here until you pray them.</p>`) +
    (done.length
      ? `<div class="j-head" style="margin-top:20px">Brought to the wreath (${done.length})</div><ul class="j-list">${done.map(item).join('')}</ul>`
      : '');
}
$('journalBtn').onclick = () => {
  jEdit = null;
  jDel = null;
  drawJournal();
  show('journalOverlay');
};
$('journalClose').onclick = () => hide('journalOverlay');
$('journalAdd').onclick = () => {
  const t = $('journalInput').value.trim();
  if (!t) {
    $('journalInput').focus();
    return;
  }
  journal().push({ id: uidGen(), text: t, createdAt: Date.now() });
  $('journalInput').value = '';
  save();
  drawJournal();
  toast('Added to your journal');
};
$('journalList').addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const id = b.closest('.j-item').dataset.id,
    j = journal().find(x => x.id === id);
  if (!j) return;
  const a = b.dataset.act;
  if (a === 'today') {
    state.intention = j.text;
    j.usedAt = new Date().toISOString();
    save();
    hide('journalOverlay');
    render();
    toast('Today’s intention set');
    return;
  }
  if (a === 'edit') {
    jEdit = id;
    jDel = null;
    drawJournal();
    $('jEditBox').focus();
    return;
  }
  if (a === 'save') {
    const t = $('jEditBox').value.trim();
    if (t) {
      j.text = t;
      save();
    }
    jEdit = null;
    drawJournal();
    return;
  }
  if (a === 'del') {
    jDel = id;
    jEdit = null;
    drawJournal();
    return;
  }
  if (a === 'confirm') {
    state.journal = journal().filter(x => x.id !== id);
    jDel = null;
    save();
    drawJournal();
    toast('Entry deleted');
    return;
  }
  if (a === 'cancel') {
    jEdit = null;
    jDel = null;
    drawJournal();
  }
});
