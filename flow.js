/* Login, Inbox & Chat build: only these screens open. Everything else shows a short note instead.
   Included only in the "login inbox chat" APK, after app5.js. */
(() => {
  const ALLOW = new Set(['login', 'reset', 'resetcode', 'resetnew', 'resetdone', 'inbox', 'search', 'compose', 'chat', 'chatinfo']);
  const note = () => window.APP_TOAST && APP_TOAST(window.I18N && I18N.lang === 'ar' ? 'غير متاح في هذه النسخة' : 'Not in this preview');
  document.body.classList.add('flow12');
  // taps on links, tabs and the avatar that lead outside the flow
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open], [data-tab5], [data-jump]'); if (!o) return;
    const id = o.dataset.open || o.dataset.tab5 || o.dataset.jump;
    if (!ALLOW.has(id)) { e.preventDefault(); e.stopImmediatePropagation(); note(); }
  }, true);
  // calls from sheets and other scripts
  const A = window.APP; if (!A) return;
  ['open', 'openFromSheet', 'replace', 'root', 'show'].forEach(k => { const f = A[k]; A[k] = id => { if (!ALLOW.has(id)) { if (window.SHEET && SHEET.isOpen && SHEET.isOpen()) SHEET.close(); return note(); } return f(id); }; });
})();
