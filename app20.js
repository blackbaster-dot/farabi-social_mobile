/* Farabi Social v2.0: one set of parts across the whole app (Phase 1 of the design plan).
   Runs after every screen renders and brings it to the shared rules:
   - Top bar: + icon to create, ⋯ menu for less common actions, Edit stays as text, no Save at the top.
   - Edit screens: one Save pinned to the bottom; small in-card Saves are folded into it.
   - Delete is a red text row above the pinned Save.
   - Inner screens: the 28px page title moves into the top bar when you scroll.
   - Settings: the back link names the tab you came from.
   Load after app19.js and before app5.js. */
(() => {
  const T = s => (window.I18N ? I18N.t(s) : s);
  const REV = {}; try { Object.entries(window.AR || {}).forEach(([en, ar]) => { REV[ar] = en; }); } catch (e) {}
  const KNOWN = ['Save', 'Add', 'New', 'Edit', 'Sync', 'Duplicate', 'Unpublish', 'Read all', 'Reset', 'Actions', 'Submit'];
  const en = s => KNOWN.find(k => k === s || T(k) === s) || REV[s] || s;
  const ROOTS = { inbox: 'Inbox', contacts: 'Contacts', campaigns: 'Campaigns', automations: 'Automations', insights: 'Insights' };
  let lastRoot = 'inbox';
  const DONE = new WeakSet();
  const MORE = { 'Sync': 'arrows-clockwise', 'Duplicate': 'copy', 'Unpublish': 'power', 'Read all': 'checks', 'Reset': 'arrow-counter-clockwise', 'Actions': 'lightning' };
  const CREATE = /^(Add|New)$/;

  // the ⋯ sheet lists the actions that used to sit in the top bar
  let moreList = [];
  if (window.SH7) window.SH7.more20 = () => ({ t: T('More'), ic: 'dots-three', body: `<div class="op7 mo20">${moreList.map((a, i) => `<button data-v="${i}" class="${a.red ? 'red20' : ''}"><span class="mo20-i">${ph(a.icon, 20)}</span><span class="ox7"><b>${T(a.label)}</b></span></button>`).join('')}</div>`,
    init: (el, close) => el.querySelector('.mo20').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; const a = moreList[+b.dataset.v]; close(); setTimeout(() => a.el && a.el.click(), 260); }) });

  const quietToast = fn => { const t = window.APP_TOAST; window.APP_TOAST = () => {}; try { fn(); } finally { window.APP_TOAST = t; } };

  const deco = () => {
    const scr = document.querySelector('#scr'); if (!scr) return;
    const id = (location.hash || '#inbox').slice(1);
    if (ROOTS[id]) lastRoot = id;
    const nav = scr.querySelector(':scope > .c5-nav'), sc = scr.querySelector(':scope > .scroll');
    const key = sc || nav; if (!key || DONE.has(key)) return; DONE.add(key);

    // Settings: back link names where it goes
    if (nav && id === 'settings') { const b = nav.querySelector('.c-back'); if (b) { const tn = [...b.childNodes].reverse().find(n => n.nodeType === 3 && n.textContent.trim()); if (tn) tn.textContent = T(ROOTS[lastRoot] || 'Inbox'); } }

    // AI agent: a normal title above the hero card
    const hero = sc && sc.querySelector(':scope > .ag6-hero:first-child'); if (hero && !sc.querySelector('.h7')) hero.insertAdjacentHTML('beforebegin', `<div class="h7"><h1>${T('AI agent')}</h1></div>`);

    // one pinned Save per edit screen
    const Q = sel => sc ? [...sc.querySelectorAll(sel)] : [];
    const primary = Q('.sv7 .cta6:not(.sec)').pop();
    const inCard = Q('.go15, .go16').filter(b => /save/i.test(en(b.textContent.trim())) || b.hasAttribute('data-save') || b.hasAttribute('data-tns16') || b.hasAttribute('data-tms16'));
    let bar = primary ? primary.closest('.sv7') : null;
    if (inCard.length) {
      inCard.forEach(b => b.classList.add('hid20'));
      if (!bar) {
        sc.insertAdjacentHTML('beforeend', `<div class="sv7"><button class="cta6" data-save20>${T('Save changes')}</button></div>`);
        bar = sc.lastElementChild;
        bar.querySelector('[data-save20]').addEventListener('click', e => {
          e.stopPropagation(); quietToast(() => inCard.forEach(b => b.click()));
          const btn = e.currentTarget; btn.classList.add('done20'); btn.textContent = T('Saved'); setTimeout(() => { btn.classList.remove('done20'); btn.textContent = T('Save changes'); }, 1400);
          window.APP_TOAST && APP_TOAST(T('Changes saved'));
        });
      } else if (primary) primary.addEventListener('click', () => quietToast(() => inCard.forEach(b => b.click())), { capture: true });
    }
    if (bar) {
      // Delete becomes a red text row above the pinned bar
      const dels = [...sc.querySelectorAll('.del15')];
      if (dels.length) { const wrap = document.createElement('div'); wrap.className = 'del20'; dels.forEach(d => wrap.appendChild(d)); bar.before(wrap); }
      // the bar is the last thing on the page, pinned to the bottom
      [...bar.parentElement.children].slice([...bar.parentElement.children].indexOf(bar) + 1).forEach(n => { if (n.matches('div[style*="height"]')) n.remove(); });
      if (bar.nextElementSibling) bar.parentElement.appendChild(bar);
      bar.classList.add('stk16', 'stk20');
    }

    // top bar actions
    if (nav) {
      moreList = [];
      const acts = [...nav.querySelectorAll('.edit5')];
      acts.forEach(b => {
        const label = en(b.textContent.trim());
        if (!label) return; // icon buttons stay
        if (label === 'Save' && bar) { b.classList.add('hid20'); return; }
        if (CREATE.test(label)) { b.classList.add('ib20'); b.setAttribute('aria-label', T(label === 'New' ? 'New' : 'Add')); b.innerHTML = ph('plus', 22); return; }
        if (MORE[label]) { moreList.push({ label, icon: MORE[label], el: b, red: label === 'Unpublish' }); b.classList.add('hid20'); }
      });
      // Templates: “New template” moves to the + in the top bar
      const tnew = sc && sc.querySelector('[data-tpnew16]');
      if (tnew) { tnew.closest('.tpt16') && tnew.classList.add('hid20'); nav.insertAdjacentHTML('beforeend', `<button class="edit5 ib20" aria-label="${T('New template')}" data-plus20>${ph('plus', 22)}</button>`); nav.querySelector('[data-plus20]').addEventListener('click', () => tnew.click()); }
      if (moreList.length) {
        const list = moreList.slice();
        nav.insertAdjacentHTML('beforeend', `<button class="edit5 ib20" aria-label="${T('More')}" data-more20>${ph('dots-three', 24)}</button>`);
        nav.querySelector('[data-more20]').addEventListener('click', () => { moreList = list; SHEET.open('more20'); });
      }
      // right-side buttons sit together at the end
      const right = [...nav.querySelectorAll(':scope > .edit5, :scope > .ib16')].filter(b => !b.classList.contains('hid20'));
      if (right.length > 1 && !nav.querySelector('.rt20')) { const g = document.createElement('div'); g.className = 'rt20'; right[0].before(g); right.forEach(r => g.appendChild(r)); }

      // the page title moves into the top bar on scroll
      const h1 = sc && sc.querySelector('.h7 h1, .rvhd13 h1');
      if (h1 && !nav.querySelector('.nt20')) {
        const t = document.createElement('span'); t.className = 'nt20'; t.setAttribute('aria-hidden', 'true'); t.textContent = h1.textContent; nav.appendChild(t);
        const lim = () => h1.offsetTop + h1.offsetHeight - 8;
        sc.addEventListener('scroll', () => nav.classList.toggle('tt20', sc.scrollTop > lim()), { passive: true });
      }
    }
  };
  const hook = () => { const scr = document.querySelector('#scr'); if (!scr || scr.dataset.o20) return; scr.dataset.o20 = 1; new MutationObserver(() => requestAnimationFrame(deco)).observe(scr, { childList: true }); deco(); };
  document.addEventListener('DOMContentLoaded', hook); window.addEventListener('load', hook); setTimeout(hook, 0);
  window.addEventListener('hashchange', () => { const id = location.hash.slice(1); if (ROOTS[id]) lastRoot = id; });
})();
