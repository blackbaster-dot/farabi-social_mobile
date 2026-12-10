/* Farabi Social v1.32: every bottom sheet gets an icon, then its title, then its body text.
   Questions that confirm an action (sign out, delete, unpublish, mark all read) are centred,
   with the main button on top and Cancel under it. Load after app17.js and before app5.js. */
(() => {
  const SH = window.SH7; if (!SH) return;
  // name: [icon, tone, confirm]   tone: '' neutral · 'brand' · 'danger' · 'ok'
  const MAP = {
    scope: ['users-three'], ifilter: ['funnel-simple'], markread: ['checks', 'brand', 1], assign: ['user-plus', 'brand'],
    tags: ['tag'], chatmore: ['dots-three'], attach: ['paperclip'], tplpick: ['file-text', 'ok'],
    csort: ['sort-ascending'], cexport: ['download-simple'], delcontact: ['trash', 'danger', 1], note: ['note-pencil'],
    cfilter: ['magnifying-glass'], viewtpl: ['file-text', 'ok'], status: ['circle-half'], range: ['calendar-blank'],
    teamfilter: ['users'], csv: ['download-simple'], invite: ['envelope-simple-open', 'brand'], team: ['users-three'],
    qr: ['lightning'], topic: ['tag'], rule: ['list-bullets'], kb: ['address-book'], step: ['chat-circle-text'],
    reason: ['arrow-bend-down-right'], pw: ['key'], signout: ['sign-out', 'danger', 1], unpublish: ['power', 'danger', 1],
    when: ['clock'], hours: ['clock'], lang: ['translate'], forgot: ['password', 'brand'],
    rvloc: ['map-pin'], rvstar: ['star'], rvsort: ['sort-ascending'], rvdel: ['trash', 'danger', 1], rvhelp: ['info'],
    rdel15: ['trash', 'danger', 1], kbscope: ['funnel-simple'], kbapply: ['buildings'], kbdel15: ['trash', 'danger', 1], team15: ['users-three'],
    tcact: ['lightning'], uf16: ['funnel-simple'], newteam: ['users-three', 'brand'], tf16: ['funnel-simple'],
    tpdel16: ['trash', 'danger', 1],
  };
  Object.keys(SH).forEach(k => {
    const orig = SH[k], m = MAP[k]; if (typeof orig !== 'function' || !m) return;
    SH[k] = arg => {
      const d = orig(arg); if (!d) return d;
      const out = Object.assign({ ic: m[0], tone: m[1] || '', confirm: !!m[2] }, d);
      // the old big icon block in the body is replaced by the header icon
      if (out.confirm && out.body) out.body = out.body.replace(/<div class="cf7[^"]*">[\s\S]*?<\/svg><\/div>/, '').trim();
      return out;
    };
  });
  // a11y: focus moves into the sheet; Escape closes it; focus returns to what opened it
  let opener = null;
  document.addEventListener('click', e => { const o = e.target.closest('[data-sheet]'); if (o) opener = o; }, true);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
    if (!(n instanceof HTMLElement) || !n.classList.contains('sh7-wrap')) return;
    const sh = n.querySelector('.sh7'); sh.setAttribute('tabindex', '-1');
    setTimeout(() => { if (!sh.contains(document.activeElement)) sh.focus({ preventScroll: true }); }, 60);
  }))).observe(document.body, { childList: true, subtree: true });
  new MutationObserver(ms => ms.forEach(m => m.removedNodes.forEach(n => {
    if (n instanceof HTMLElement && n.classList.contains('sh7-wrap') && opener && document.contains(opener)) { try { opener.focus({ preventScroll: true }); } catch (e) {} }
  }))).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && window.SHEET && SHEET.isOpen()) SHEET.close(); });
})();
