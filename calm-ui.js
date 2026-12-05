/* Shared tap behaviour for Clinic Calm screens: toggles, segmented controls, chips, radios, checkboxes, swipe rows. */
window.CALM_UI = {
  wire(root, onGo) {
    root.addEventListener('click', e => {
      const t = e.target;
      const tg = t.closest('.toggle'); if (tg) { tg.classList.toggle('on'); return; }
      const g = t.closest('[data-go]');
      // tapping an open swipe row closes it instead of navigating
      const sw = t.closest('.swipe-wrap.open');
      if (sw && !t.closest('.swipe-acts')) { sw.classList.remove('open'); return; }
      if (t.closest('.swipe-acts span')) { const w = t.closest('.swipe-wrap'); w.style.transition = 'opacity .25s'; w.style.opacity = '0'; setTimeout(() => w.remove(), 250); return; }
      if (g) { onGo(g.dataset.go); return; }
      const seg = t.closest('.seg > span, .status-seg > span, .cmp-mode > span, .h-seg2 > span');
      if (seg) { [...seg.parentElement.children].forEach(c => c.classList.toggle('on', c === seg)); return; }
      const chip = t.closest('.chips > .chip');
      if (chip) { const p = chip.parentElement; if (p.classList.contains('wrap')) chip.classList.toggle('on'); else [...p.children].forEach(c => c.classList.toggle('on', c === chip)); return; }
      const cb = t.closest('.cell');
      if (cb && cb.querySelector('.cbox')) { const b = cb.querySelector('.cbox'); b.classList.toggle('on'); b.innerHTML = b.classList.contains('on') ? ic('check', 14, 3) : ''; return; }
      if (cb && cb.querySelector('.radio')) { const grp = cb.closest('.grp'); grp.querySelectorAll('.radio').forEach(r => r.classList.remove('on')); cb.querySelector('.radio').classList.add('on'); return; }
      const tp = t.closest('.tp'); if (tp) { tp.parentElement.querySelectorAll('.tp').forEach(x => { x.classList.toggle('on', x === tp); x.querySelector('.radio').classList.toggle('on', x === tp); }); }
    });
    // swipe left on inbox rows (touch + mouse drag)
    let sx = null, row = null, dx = 0;
    const start = (x, el) => { row = el; sx = x; dx = 0; };
    const move = x => { if (!row) return; dx = x - sx; if (dx < -10) { row.querySelector('.swipe-row').style.transition = 'none'; row.querySelector('.swipe-row').style.transform = `translateX(${Math.max(dx, -240)}px)`; } };
    const end = () => { if (!row) return; const r = row.querySelector('.swipe-row'); r.style.transition = ''; r.style.transform = ''; if (dx < -60) { root.querySelectorAll('.swipe-wrap.open').forEach(w => w !== row && w.classList.remove('open')); row.classList.add('open'); } if (Math.abs(dx) > 10) { row.dataset.swiped = '1'; setTimeout(() => row && delete row.dataset.swiped, 50); } row = null; sx = null; };
    root.addEventListener('touchstart', e => { const w = e.target.closest('.swipe-wrap'); if (w) start(e.touches[0].clientX, w); }, { passive: true });
    root.addEventListener('touchmove', e => move(e.touches[0].clientX), { passive: true });
    root.addEventListener('touchend', end);
    // swallow the click that follows a swipe
    root.addEventListener('click', e => { const w = e.target.closest('.swipe-wrap'); if (w && w.dataset.swiped) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  },
};

/* ---- v2 behaviours (HR design language): header tabs, panes, toasts, dismiss, pickers, drag-scroll ---- */
(() => {
  const base = window.CALM_UI.wire;
  const toast = (scr, msg) => {
    if (!scr) return;
    scr.querySelectorAll('.h-toast').forEach(t => t.remove());
    const t = document.createElement('div'); t.className = 'h-toast'; t.textContent = msg; scr.appendChild(t);
    setTimeout(() => t.classList.add('out'), 1700); setTimeout(() => t.remove(), 2100);
  };
  window.CALM_UI.toast = toast;
  window.CALM_UI.wire = (root, onGo) => {
    root.addEventListener('click', e => {
      const t = e.target, scr = t.closest('.screen');
      // header / segmented tabs that switch panes
      const tab = t.closest('[data-tab]');
      if (tab) {
        e.stopImmediatePropagation();
        const g = tab.closest('[data-tabs]').dataset.tabs;
        tab.closest('[data-tabs]').querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === tab));
        scr.querySelectorAll(`[data-pane-of="${g}"]`).forEach(p => p.classList.toggle('hide', p.dataset.pane !== tab.dataset.tab));
        tab.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' });
        const sc = scr.querySelector('.scroll'); if (sc && tab.closest('.h-hdr')) sc.scrollTop = 0;
        return;
      }
      // dropdown picker
      const dd = t.closest('[data-options]');
      if (dd && !t.closest('.h-pick')) {
        e.stopImmediatePropagation();
        const opts = dd.dataset.options.split('|'), cur = dd.querySelector('.dd-v').textContent;
        const pk = document.createElement('div'); pk.className = 'h-pick';
        pk.innerHTML = `<div class="pk-scrim"></div><div class="pk-sheet"><div class="pk-grab"></div><b>${dd.dataset.label || 'Choose'}</b>${opts.map(o => `<button class="pk-opt ${o === cur ? 'on' : ''}">${o}<span>${o === cur ? ic('check', 18, 2.6) : ''}</span></button>`).join('')}</div>`;
        scr.appendChild(pk);
        pk.addEventListener('click', ev => {
          const o = ev.target.closest('.pk-opt');
          if (o) { dd.querySelector('.dd-v').textContent = o.firstChild.textContent; dd.classList.toggle('set', o.firstChild.textContent !== opts[0]); }
          if (o || ev.target.closest('.pk-scrim')) { pk.classList.add('out'); setTimeout(() => pk.remove(), 260); }
          ev.stopPropagation();
        });
        return;
      }
      // dismiss a card (accept / assign / decline)
      const dm = t.closest('[data-dismiss]');
      if (dm) {
        e.stopImmediatePropagation();
        const card = dm.closest('.dismissable');
        if (card) { card.style.height = card.offsetHeight + 'px'; card.classList.add('gone'); requestAnimationFrame(() => { card.style.height = '0px'; }); setTimeout(() => card.remove(), 420); }
        if (dm.dataset.dismiss) toast(scr, dm.dataset.dismiss);
        return;
      }
      // swap text + state (Go online / offline, Like, Mark as read)
      const sw = t.closest('[data-swap]');
      if (sw) {
        e.stopImmediatePropagation();
        const [a, b] = sw.dataset.swap.split('|');
        const lbl = sw.querySelector('.sw-l') || sw;
        const on = !sw.classList.contains('on'); sw.classList.toggle('on', on); lbl.textContent = on ? b : a;
        const host = sw.dataset.host && sw.closest(sw.dataset.host); if (host) host.classList.toggle('alt', on);
        if (sw.dataset.say) toast(scr, sw.dataset.say.split('|')[on ? 0 : 1]);
        return;
      }
      const hr = t.closest('.h-radio');
      if (hr) { e.stopImmediatePropagation(); hr.parentElement.querySelectorAll('.h-radio').forEach(x => x.classList.toggle('on', x === hr)); return; }
      const ts = t.closest('[data-toast]');
      if (ts && !t.closest('[data-go]')) { e.stopImmediatePropagation(); toast(scr, ts.dataset.toast); }
    }, true);
    // drag-to-scroll + vertical wheel → horizontal on .hs rows (desktop)
    let drag = null;
    root.addEventListener('mousedown', e => { const h = e.target.closest('.hs'); if (h) { drag = { h, x: e.clientX, l: h.scrollLeft, moved: false }; h.style.scrollSnapType = 'none'; h.style.scrollBehavior = 'auto'; } });
    window.addEventListener('mousemove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 4) drag.moved = true; drag.h.scrollLeft = drag.l - dx; });
    window.addEventListener('mouseup', () => {
      if (!drag) return;
      const h = drag.h;
      if (drag.moved) { h.dataset.dragged = '1'; setTimeout(() => delete h.dataset.dragged, 30); }
      // settle on the nearest card, then restore snapping
      const kids = [...h.children]; const pad = parseFloat(getComputedStyle(h).paddingInlineStart) || 0;
      const hr0 = h.getBoundingClientRect().left; const pos = k => h.scrollLeft + k.getBoundingClientRect().left - hr0 - pad;
      const target = kids.reduce((best, k) => Math.abs(pos(k) - h.scrollLeft) < Math.abs(best - h.scrollLeft) ? pos(k) : best, 0);
      h.style.scrollBehavior = 'smooth'; h.scrollLeft = Math.max(0, Math.min(target, h.scrollWidth - h.clientWidth));
      setTimeout(() => { h.style.scrollSnapType = ''; h.style.scrollBehavior = ''; }, 380);
      drag = null;
    });
    root.addEventListener('click', e => { const h = e.target.closest('.hs'); if (h && h.dataset.dragged) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
    root.addEventListener('wheel', e => { const h = e.target.closest('.hs'); if (h && Math.abs(e.deltaY) > Math.abs(e.deltaX) && h.scrollWidth > h.clientWidth) { h.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    base(root, onGo);
  };
})();
