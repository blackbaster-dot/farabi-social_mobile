/* Farabi Social v2.1: Phase 3, lighter mobile screens and a faster daily flow.
   - Inbox: a “waiting” strip with Take next, and swipe on any chat (left: Assign to me or Close, right: Mark read).
   - Automations: three status rows say what answers new messages; the routing map moves one level down.
   - Insights: Right now, four key numbers and a list of reports; the long dashboard becomes the Conversations report.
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

  // ================= INSIGHTS =================
  const insOrig = E.insights;
  if (insOrig) {
    // the old dashboard lives on as the Conversations report
    E['rep-conv'] = { t: 'Conversation reports', g: 'Insights', p: 'insights', init: insOrig.init, d: 'Conversations opened over time with a draggable chart, opened vs closed, the AI gauge, where contacts come from and the busiest days.',
      fn: () => {
        const f = parse(insOrig.fn());
        strip(f, '.i-nav, .tb5, .rn7, .sb, .home-ind'); const lt = f.querySelector('.lt5'); if (lt) lt.outerHTML = '';
        const sc = f.querySelector('.scroll'); if (sc) sc.insertAdjacentHTML('afterbegin', head('Conversations'));
        return `${nav('Insights')}${outer(f)}<div class="home-ind"></div>`;
      } };
    const RANGE = { today: ['Today', 'vs yesterday', [['New chats', '41', '+12%', 'up'], ['Closed', '33', '+5%', 'up'], ['First reply', '6 min', '2 min faster', 'up'], ['Solved by AI', '54%', '+4 pts', 'up']]],
      d7: ['7 days', 'vs previous 7 days', [['New chats', '214', '+18%', 'up'], ['Closed', '171', '+9%', 'up'], ['First reply', '8 min', '1 min slower', 'down'], ['Solved by AI', '51%', '+2 pts', 'up']]],
      d30: ['30 days', 'vs previous 30 days', [['New chats', '528', '+87%', 'up'], ['Closed', '382', '+41%', 'up'], ['First reply', '9 min', '3 min faster', 'up'], ['Solved by AI', '50%', 'same', 'flat']]] };
    let rg = 'today';
    const kpis = () => RANGE[rg][2].map(([l, v, c, dir]) => `<div class="kp21"><span>${T(l)}</span><b class="tnum">${v}</b><small class="${dir}">${T(c)}</small></div>`).join('');
    const REPORTS = [['rep-conv', 'chats-circle', 'Conversations', '528 opened · 382 closed'], ['rep-camp', 'megaphone-simple', 'Campaigns', 'Last sent 12 Jul'], ['rep-cont', 'users-three', 'Contacts', '1,027 people · 44 new'], ['rep-ai', 'sparkle', 'AI agent', '50% solved without a person'], ['rep-cons', 'coins', 'Consumption', 'WhatsApp and AI messages']];
    E.insights = Object.assign({}, insOrig, { d: 'Right now: chats waiting and the oldest one. Four key numbers for today, 7 or 30 days with their change, then every report one tap away.',
      fn: () => {
        const f = parse(insOrig.fn());
        const sc = f.querySelector('.scroll'), lt = sc.querySelector('.lt5');
        [...sc.children].forEach(c => { if (c !== lt) c.remove(); });
        sc.insertAdjacentHTML('beforeend', `
          <div class="seg5 rg21" data-rg21>${Object.entries(RANGE).map(([k, r]) => `<button data-v="${k}" class="${k === rg ? 'on' : ''}">${T(r[0])}</button>`).join('')}</div>
          <div class="now21" data-open="inbox"><div class="now21-l"><span>${T('Waiting right now')}</span><b class="tnum">53</b><small>${T('Oldest 11 h · 12 are assigned to you')}</small></div><span class="now21-go">${T('Open')} ${ph('caret-right', 14)}</span></div>
          <div class="kg21" data-kg21>${kpis()}</div>
          <p class="cmp21" data-cmp21>${T(RANGE[rg][1])}</p>
          <div class="gl7">${T('Reports')}</div>
          <div class="g7">${REPORTS.map(([id, ic, t, s]) => `<div class="r7" data-open="${id}"><span class="ic7">${ph(ic, 19)}</span><div class="r7-m"><b>${T(t)}</b><small>${T(s)}</small></div>${ph('caret-right', 15)}</div>`).join('')}</div>
          <div style="height:120px"></div>`);
        return outer(f);
      },
      init: (scr, signal) => scr.addEventListener('click', e => { const b = e.target.closest('[data-rg21] > button'); if (!b) return; rg = b.dataset.v; b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); scr.querySelector('[data-kg21]').innerHTML = kpis(); scr.querySelector('[data-cmp21]').textContent = T(RANGE[rg][1]); }, { signal }) });
  }

  // ================= AUTOMATIONS =================
  const auOrig = E.automations;
  if (auOrig) {
    const mapCard = frag => [...frag.querySelectorAll('.card6')].find(c => /Routing map/.test(c.textContent));
    E.routing = { t: 'Routing map', g: 'Automations', p: 'automations', init: auOrig.init, d: 'The live routing map: tap a channel to turn its bot on or off and see where a new message goes.',
      fn: () => { const f = parse(auOrig.fn()); const c = mapCard(f); return `${nav('Automations')}<div class="scroll">${head('Routing map', 'Tap a channel to turn its bot on or off.')}${c ? (c.querySelector('.card6-h') && c.querySelector('.card6-h').remove(), c.outerHTML) : ''}<div style="height:40px"></div></div><div class="home-ind"></div>`; } };
    E.automations = Object.assign({}, auOrig, { d: 'What answers new messages, at a glance: the booking bot, the AI agent and auto-assign, each with its state. The routing map, flow and behaviors are one tap down.',
      fn: () => {
        const f = parse(auOrig.fn()); const c = mapCard(f);
        const on = c ? c.querySelectorAll('.nd6.chn.on').length : 1, all = c ? c.querySelectorAll('.nd6.chn').length || 4 : 4;
        const A = window.A6 || { mode: 'off' }, M = window.MODES6 || {}; const mode = (M[A.mode] || ['Off'])[0];
        const rows = [
          ['agent', 'sparkle', 'AI agent', `<span class="pill21 ok">${T('Live')}</span>`, '50% solved without a person'],
          ['flow', 'flow-arrow', 'Booking bot', `<span class="pill21 ${on ? 'ok' : ''}" dir="ltr">${on} / ${all}</span>`, on ? `On for ${on} ${on === 1 ? 'channel' : 'channels'}` : 'Off on every channel'],
          ['agentprofile', 'arrows-left-right', 'Auto-assign to AI', `<span class="pill21 ${A.mode === 'off' ? '' : 'ok'}">${T(mode)}</span>`, A.mode === 'off' ? 'New chats go to the menu bot' : 'New chats go to the AI agent'],
        ];
        const card = `<div class="gl7">${T('What answers new messages')}</div><div class="g7 st21">${rows.map(([id, ic, t, pill, s]) => `<div class="r7" data-open="${id}"><span class="ic7">${ph(ic, 19)}</span><div class="r7-m"><b>${T(t)}</b><small>${T(s)}</small></div>${pill}${ph('caret-right', 15)}</div>`).join('')}</div>
          <div class="gl7">${T('Set up')}</div><div class="g7"><div class="r7" data-open="routing"><span class="ic7">${ph('git-branch', 19)}</span><div class="r7-m"><b>${T('Routing map')}</b><small>${T('See where a new message goes, channel by channel')}</small></div>${ph('caret-right', 15)}</div></div>`;
        if (c) { c.insertAdjacentHTML('beforebegin', card); c.remove(); }
        strip(f, '.agent6'); // the AI agent now has its own row above
        const g = f.querySelector('.au7'); if (g) g.style.marginTop = '0';
        return outer(f);
      } });
  }

  // ================= INBOX: waiting strip + swipe =================
  const inOrig = E.inbox || null; // the inbox lives in app5's own screens, so it is decorated after render
  const SW = { open: null };
  const closeSwipe = () => { if (SW.open) { SW.open.style.transform = ''; SW.open.parentElement.classList.remove('sw21-l', 'sw21-r'); SW.open = null; } };
  const decorateInbox = () => {
    const scr = document.querySelector('#scr'); if (!scr || location.hash.replace('#', '') !== 'inbox' && location.hash !== '') return;
    const sc = scr.querySelector(':scope > .scroll'); if (!sc || sc.dataset.i21) return; sc.dataset.i21 = 1;
    const seg = sc.querySelector('.seg5');
    if (seg && !sc.querySelector('.wt21')) seg.insertAdjacentHTML('beforebegin', `<div class="wt21"><span class="wt21-d"></span><div><b>${T('53 waiting')}</b><small>${T('Oldest 11 h · Instagram')}</small></div><button data-take21>${T('Take next')}</button></div>`);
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

  // reports no longer need the chip row: the Insights home lists them
  const O = window.ORDER7; if (O) { const i = O.indexOf('insights'); if (i >= 0 && !O.includes('rep-conv')) O.splice(i + 1, 0, 'rep-conv'); const a = O.indexOf('automations'); if (a >= 0 && !O.includes('routing')) O.splice(a + 1, 0, 'routing'); }
  Object.assign(window.PARENT7 || {}, { 'rep-conv': 'insights', routing: 'automations' });
})();
