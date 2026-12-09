/* Farabi Social v2.1: Phase 3, lighter mobile screens and a faster daily flow.
   - Inbox: a “waiting” strip with Take next, and swipe on any chat (left: Assign to me or Close, right: Mark read).
   - Team settings: sections start folded and show their current value.
   Load after app20.js and before app5.js. */
(() => {
  const E = window.EXTRA, U = window.UI7; if (!E || !U) return;
  const { nav, head } = U;
  const T = s => (window.I18N ? I18N.t(s) : s);
  const toast = m => window.APP_TOAST && APP_TOAST(T(m));
  const parse = html => { const t = document.createElement('template'); t.innerHTML = html; return t.content; };
  const strip = (frag, sel) => frag.querySelectorAll(sel).forEach(n => n.remove());
  const outer = frag => { const d = document.createElement('div'); d.appendChild(frag); return d.innerHTML; };

  // ================= INBOX: waiting strip + swipe =================
  const inOrig = E.inbox || null; // the inbox lives in app5's own screens, so it is decorated after render
  const SW = { open: null };
  const closeSwipe = () => { if (SW.open) { SW.open.style.transform = ''; SW.open.parentElement.classList.remove('sw21-l', 'sw21-r'); SW.open = null; } };
  const decorateInbox = () => {
    const scr = document.querySelector('#scr'); if (!scr || location.hash.replace('#', '') !== 'inbox' && location.hash !== '') return;
    const sc = scr.querySelector(':scope > .scroll'); if (!sc || sc.dataset.i21) return; sc.dataset.i21 = 1;
    const seg = sc.querySelector('.seg5');
    if (seg && !sc.querySelector('.wt21')) seg.insertAdjacentHTML('beforebegin', `<div class="wt21"><span class="wt21-d"></span><div><b>${T('53 waiting for a reply')}</b><small>${T('Oldest has waited 11 h')}</small></div><button data-take21>${T('Answer oldest')}</button></div>`);
    const take = sc.querySelector('[data-take21]'); if (take) take.addEventListener('click', e => { e.stopPropagation(); APP.open('chat'); setTimeout(() => toast('Assigned to you'), 450); });
    wrapRows(sc);
  };
  const wrapRows = sc => sc.querySelectorAll('.row[data-open="chat"]:not(.sw21-in)').forEach(row => {
    if (row.closest('.sw21')) return;
    const w = document.createElement('div'); w.className = 'sw21';
    w.innerHTML = `<div class="sw21-a sw21-ar"><button data-sw="read">${ph('checks', 20)}<span>${T('Read')}</span></button></div><div class="sw21-a sw21-al"><button data-sw="me">${ph('user-plus', 20)}<span>${T('Assign to me')}</span></button><button data-sw="close" class="cl">${ph('check-circle', 20)}<span>${T('Close')}</span></button></div>`;
    row.before(w); w.appendChild(row); row.classList.add('sw21-in');
    let x0 = 0, y0 = 0, dx = 0, drag = false, lock = null;
    row.addEventListener('pointerdown', e => { if (SW.open && SW.open !== row) closeSwipe(); x0 = e.clientX; y0 = e.clientY; dx = 0; drag = true; lock = null; row.style.transition = 'none'; });
    row.addEventListener('pointermove', e => { if (!drag) return; const mx = e.clientX - x0, my = e.clientY - y0; if (lock === null && (Math.abs(mx) > 8 || Math.abs(my) > 8)) lock = Math.abs(mx) > Math.abs(my) ? 'x' : 'y'; if (lock !== 'x') return; const rtl = document.body.classList.contains('ar'); dx = Math.max(-170, Math.min(90, mx * (rtl ? -1 : 1))); row.style.transform = `translateX(${dx * (rtl ? -1 : 1)}px)`; w.classList.toggle('sw21-l', dx < 0); w.classList.toggle('sw21-r', dx > 0); });
    const end = () => { if (!drag) return; drag = false; row.style.transition = ''; const rtl = document.body.classList.contains('ar'), s = rtl ? -1 : 1;
      if (dx < -60) { row.style.transform = `translateX(${-164 * s}px)`; SW.open = row; } else if (dx > 50) { row.style.transform = `translateX(${84 * s}px)`; SW.open = row; } else { row.style.transform = ''; w.classList.remove('sw21-l', 'sw21-r'); }
      if (Math.abs(dx) > 8) { row.dataset.sw21moved = 1; setTimeout(() => delete row.dataset.sw21moved, 60); } };
    row.addEventListener('pointerup', end); row.addEventListener('pointercancel', end); row.addEventListener('pointerleave', end);
    row.addEventListener('click', e => { if (row.dataset.sw21moved || SW.open === row) { e.stopPropagation(); e.preventDefault(); if (SW.open === row && !row.dataset.sw21moved) closeSwipe(); } }, true);
    w.querySelectorAll('[data-sw]').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation(); const k = b.dataset.sw;
      if (k === 'read') { const ub = row.querySelector('.ub'); if (ub) ub.remove(); toast('Marked as read'); closeSwipe(); }
      if (k === 'me') { const m = row.querySelector('.r3'); if (m) m.innerHTML = `<span class="me21">${ph('user', 13)} ${T('You')}</span>`; toast('Assigned to you'); closeSwipe(); }
      if (k === 'close') { w.style.height = w.offsetHeight + 'px'; requestAnimationFrame(() => { w.classList.add('gone21'); w.style.height = '0px'; }); setTimeout(() => w.remove(), 320); toast('Chat closed'); }
    }));
  });
  document.addEventListener('pointerdown', e => { if (SW.open && !e.target.closest('.sw21')) closeSwipe(); }, true);
  const hook = () => { const scr = document.querySelector('#scr'); if (!scr || scr.dataset.o21) return; scr.dataset.o21 = 1; new MutationObserver(() => requestAnimationFrame(decorateInbox)).observe(scr, { childList: true, subtree: true }); decorateInbox(); };
  document.addEventListener('DOMContentLoaded', hook); window.addEventListener('load', hook); setTimeout(hook, 0);

  // ================= TEAM SETTINGS: folded sections with their value =================
  if (E.team16) {
    const tOrig = E.team16;
    const sum = t => ({
      topic: T(t.force ? 'Required before closing' : 'Optional'),
      access: T({ all: 'All conversations', mine: 'Assigned to them only', team: 'Team only', specific: 'Specific' }[t.access]),
      limit: t.limit === 'limited' ? `${T('Limited')} · ${t.max}` : T('Unlimited'),
      hours: (() => { const on = t.hours.filter(h => h.on); if (!on.length) return T('Closed every day'); const same = on.every(h => h.from === on[0].from && h.to === on[0].to); return `${on.length === 7 ? T('Every day') : `${on.length} ${T('days')}`}${same ? ` · ${on[0].from}–${on[0].to}` : ''}`; })(),
    });
    E.team16 = Object.assign({}, tOrig, { fn: () => {
      const t = (window.TEAMS16 || [])[window.T16cur || 0]; const f = parse(tOrig.fn()); const s = t ? sum(t) : {};
      f.querySelectorAll('.tc16').forEach(c => { c.classList.remove('open'); const id = c.dataset.tc16, h = c.querySelector('.tc16-h b'); if (h && s[id]) h.insertAdjacentHTML('afterend', `<span class="sm21" data-sm21="${id}">${s[id]}</span>`); });
      return outer(f);
    }, init: (scr, signal) => {
      tOrig.init(scr, signal);
      const upd = () => setTimeout(() => { const t = (window.TEAMS16 || [])[window.T16cur || 0]; if (!t) return; const s = sum(t); scr.querySelectorAll('[data-sm21]').forEach(x => { x.textContent = s[x.dataset.sm21]; }); }, 0);
      scr.addEventListener('click', upd, { signal }); scr.addEventListener('change', upd, { signal });
    } });
  }

})();
