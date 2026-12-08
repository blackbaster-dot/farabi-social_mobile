/* Farabi Social v1.15: pull to refresh with chat bubbles on every tab and on Reviews (chosen from five ideas).
   Inbox: chat bubbles · Contacts: avatar orbit · Campaigns: paper plane · Automations: flow pulse · Insights: growing bars.
   Pull down at the top of a tab screen; past the line, let go and it refreshes for about 3.5 s.
   Load after app5.js. */
(() => {
  const T = s => (window.I18N ? I18N.t(s) : s);
  const MAX = 150, LINE = 84, HOLD = 100, TIME = 3500;
  const DOT = (c, t) => `<i style="--c:${c}"><b>${t}</b></i>`;
  const VIEWS = {
    inbox: { name: 'Chat bubbles', html: `<div class="pv14 bub14"><span class="b1"></span><span class="b2"></span><span class="b3"><i></i><i></i><i></i><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span></div>` },
    contacts: { name: 'Avatar orbit', html: `<div class="pv14 orb14"><div class="ring">${DOT('#4F5BD5', 'L')}${DOT('#2F8F7E', 'M')}${DOT('#C07A2A', 'H')}${DOT('#B4232A', 'N')}${DOT('#6E56CF', 'R')}</div><span class="core"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span></div>` },
    campaigns: { name: 'Paper plane', html: `<div class="pv14 pln14"><svg class="trail" viewBox="0 0 160 64"><path d="M8 52 C 48 52, 60 14, 96 18 S 140 40, 152 10"/></svg><span class="plane"><svg viewBox="0 0 24 24"><path d="M3 11.5 21 3l-7.5 18-2.6-7.3z" fill="currentColor"/><path d="M10.9 13.7 21 3" stroke="#fff" stroke-width="1.4"/></svg></span><span class="ok"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span></div>` },
    automations: { name: 'Flow pulse', html: `<div class="pv14 flw14"><span class="n n1"></span><span class="l l1"></span><span class="n n2"></span><span class="l l2"></span><span class="n n3"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span><span class="pulse"></span></div>` },
    insights: { name: 'Growing bars', html: `<div class="pv14 bar14">${[.45, .8, .6, 1, .7].map((h, i) => `<span style="--h:${h};--i:${i}"></span>`).join('')}<svg class="ln" viewBox="0 0 100 50" preserveAspectRatio="none"><path d="M4 38 L26 22 L48 30 L70 10 L96 18"/></svg></div>` },
  };
  const label = st => T({ pull: 'Pull to refresh', ready: 'Release to refresh', busy: 'Refreshing…', done: 'Up to date' }[st]);

  let g = null, swallow = false; // current gesture; swallow the click that ends a pull
  document.addEventListener('click', e => { if (swallow) { swallow = false; e.stopPropagation(); e.preventDefault(); } }, true);
  const tabOf = scr => { const on = scr.querySelector('.tb5 .tb5-t.on'); return on ? on.dataset.tab5 : null; };
  function ensure(scr, sc, tab) {
    let el = scr.querySelector('.ptr14');
    if (!el || el.dataset.tab !== tab) {
      if (el) el.remove();
      el = document.createElement('div'); el.className = 'ptr14'; el.dataset.tab = tab;
      el.innerHTML = `${VIEWS[tab].html}<small class="cap14">${label('pull')}</small><em class="nm14">${VIEWS[tab].name}</em>`;
      scr.appendChild(el);
    }
    el.style.top = sc.offsetTop + 'px';
    return el;
  }
  const set = (h, el, sc) => { const p = Math.min(1, h / LINE); el.style.height = h + 'px'; el.style.setProperty('--p', p.toFixed(3)); sc.style.transform = h ? `translateY(${h}px)` : ''; };
  function begin(y, target) {
    if (!target || !target.closest) return;
    const scr = target.closest('#scr'), sc = target.closest('.scroll'); if (!scr || !sc || !scr.contains(sc)) return;
    // chosen design: chat bubbles on every tab screen and on Reviews
    const tab = (tabOf(scr) || location.hash === '#reviews') ? 'inbox' : null; if (!tab || sc.scrollTop > 0 || scr.querySelector('.ptr14.ld14, .sh7-wrap')) return;
    g = { y0: y, scr, sc, tab, h: 0, el: null, on: false };
  }
  function move(y, ev) {
    if (!g) return;
    const dy = y - g.y0;
    if (!g.on) { if (dy < 6 || g.sc.scrollTop > 0) { if (dy < -4) g = null; return; } g.on = true; g.el = ensure(g.scr, g.sc, g.tab); g.el.classList.remove('done', 'ld14', 'out'); document.body.classList.add('pulling14'); g.sc.style.transition = 'none'; g.sc.style.animation = 'none'; g.el.style.transition = 'none'; }
    if (ev && ev.cancelable) ev.preventDefault(); try { getSelection().removeAllRanges(); } catch (e) {}
    const h = Math.min(MAX, dy * .55 * (1 - Math.min(dy, 400) / 1400));
    g.h = Math.max(0, h); set(g.h, g.el, g.sc);
    const ready = g.h >= LINE; if (ready !== g.ready) { g.ready = ready; g.el.classList.toggle('ready', ready); g.el.querySelector('.cap14').textContent = label(ready ? 'ready' : 'pull'); if (ready) try { navigator.vibrate && navigator.vibrate(8); } catch (e) {} }
  }
  function end() {
    if (!g) return; const { el, sc, scr, h, on } = g; g = null; if (!on) return; swallow = true; setTimeout(() => swallow = false, 50); document.body.classList.remove('pulling14');
    el.style.transition = sc.style.transition = 'height .35s cubic-bezier(.2,.9,.3,1), transform .35s cubic-bezier(.2,.9,.3,1)';
    if (h < LINE) { set(0, el, sc); return; }
    set(HOLD, el, sc); el.classList.remove('ready'); el.classList.add('ld14'); el.style.setProperty('--p', 1);
    el.querySelector('.cap14').textContent = label('busy');
    setTimeout(() => {
      el.classList.remove('ld14'); el.classList.add('done'); el.querySelector('.cap14').textContent = label('done');
      setTimeout(() => {
        set(0, el, sc); el.classList.add('out');
        sc.querySelectorAll('.row, .rc13, .r7, .cp6, .card6, .sv6').forEach((r, i) => { if (i > 7) return; r.animate([{ opacity: .3, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 60 + i * 45, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' }); });
        setTimeout(() => { el.classList.remove('done', 'out'); el.querySelector('.cap14').textContent = label('pull'); }, 400);
      }, 700);
    }, TIME);
  }
  // touch (phones) and mouse (desktop preview)
  document.addEventListener('touchstart', e => { if (e.touches.length === 1) begin(e.touches[0].clientY, e.target); }, { passive: true });
  document.addEventListener('touchmove', e => { if (g) move(e.touches[0].clientY, e); }, { passive: false });
  document.addEventListener('touchend', end); document.addEventListener('touchcancel', end);
  document.addEventListener('mousedown', e => { if (e.button === 0) begin(e.clientY, e.target); });
  document.addEventListener('mousemove', e => { if (g) move(e.clientY, e); });
  document.addEventListener('mouseup', end);
  window.PTR14 = { VIEWS };
})();
