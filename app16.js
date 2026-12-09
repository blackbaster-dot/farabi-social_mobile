/* Farabi Social v1.22: Settings › Users, Teams and Templates matched to the web.
   Users: Active / Inactive / Pending, search, role, status and team filters, edit a user, Invite teammate (email + User/Admin).
   Teams: New team (emoji + name), team page with name, members, topic selection, conversations access,
   assignment limit and working hours. Templates: search, language / status / category filters, Sync with Meta,
   view, edit, duplicate and delete. Load after app15.js and before app5.js. */
(() => {
  const E = window.EXTRA, SH = window.SH7 || {}, U = window.UI7;
  if (!U) return;
  const { nav, head, esc } = U;
  const T = s => (window.I18N ? I18N.t(s) : s);
  const toast = m => window.APP_TOAST && APP_TOAST(T(m));
  const tg = (on, attr) => `<span class="toggle ${on ? 'on' : ''}" ${attr}><i></i></span>`;
  const ini = n => { const w = n.trim().replace(/^ال/, '').split(/\s+/); return (w[0][0] + (w[1] ? w[1][0] : '')).toUpperCase(); };

  // ================= USERS =================
  const TEAMS = window.TEAMS16 = window.TEAMS16 || [
    { id: 'support', e: 'phone', n: 'Support', m: ['Mubashir Khan', 'Shoaib'], force: false, access: 'all', limit: 'unlimited', max: 10, hours: null },
    { id: 'call', e: 'headset', n: 'Call Canter', m: ['العنود', 'Mona Albalawi', 'Ahmed Alharbi', 'Noura Alqahtani'], force: true, access: 'team', limit: 'limited', max: 8, hours: null },
    { id: 'branches', e: 'first-aid-kit', n: 'Farabi Medical Branches', m: ['Reem Alshehri', 'Lama Alharbi', 'Fahad Alqahtani'], force: false, access: 'mine', limit: 'unlimited', max: 10, hours: null },
  ];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  TEAMS.forEach(t => { t.hours = t.hours || DAYS.map(d => ({ d, on: true, from: '08:00', to: '23:00' })); });
  const U16 = window.USERS16 = window.USERS16 || [
    { n: 'Mubashir Khan', e: 'mubashir@farabiclinics.com', r: 'Owner', on: false, tm: ['Support'], at: '24 May 2026, 20:39', st: 'active' },
    { n: 'Shoaib', e: 'shoaib@farabiclinics.com', r: 'Owner', on: false, tm: ['Support'], at: '13 Jun 2026, 14:10', st: 'active', me: true },
    { n: 'Baraa Bendary', e: 'baraa@farabiclinics.com', r: 'Owner', on: false, tm: [], at: '17 Jun 2026, 18:43', st: 'active' },
    { n: 'Wali saeed', e: 'wali@farabiclinics.com', r: 'Owner', on: false, tm: [], at: '26 Jul 2026, 13:18', st: 'active' },
    { n: 'العنود', e: 'alanoud@farabiclinics.com', r: 'User', on: false, tm: ['Call Canter'], at: '15 Sep 2026, 18:57', st: 'active' },
    { n: 'Mona Albalawi', e: 'mona@farabiclinics.com', r: 'Admin', on: true, tm: ['Call Canter'], at: '2 Oct 2026, 10:05', st: 'active' },
    { n: 'Ahmed Alharbi', e: 'ahmed@farabiclinics.com', r: 'User', on: true, tm: ['Call Canter'], at: '5 Oct 2026, 09:12', st: 'active' },
    { n: 'Noura Alqahtani', e: 'noura@farabiclinics.com', r: 'User', on: true, tm: ['Call Canter'], at: '11 Oct 2026, 16:40', st: 'active' },
    { n: 'Reem Alshehri', e: 'reem@farabiclinics.com', r: 'User', on: false, tm: ['Farabi Medical Branches'], at: '20 Oct 2026, 12:22', st: 'active' },
    { n: 'Lama Alharbi', e: 'lama@farabiclinics.com', r: 'User', on: true, tm: ['Farabi Medical Branches'], at: '28 Oct 2026, 08:50', st: 'active' },
    { n: 'Fahad Alqahtani', e: 'fahad@farabiclinics.com', r: 'User', on: false, tm: ['Farabi Medical Branches'], at: '3 Nov 2026, 14:31', st: 'active' },
    { n: 'Majed Alshehri', e: 'majed@farabiclinics.com', r: 'Admin', on: false, tm: ['Support'], at: '9 Nov 2026, 11:03', st: 'active' },
    { n: 'Yara Alotaibi', e: 'yara@farabiclinics.com', r: 'User', on: true, tm: ['Support'], at: '21 Nov 2026, 19:15', st: 'active' },
    { n: 'Khalid Omar', e: 'khalid@farabiclinics.com', r: 'User', on: false, tm: [], at: '4 Aug 2026, 10:00', st: 'inactive' },
    { n: 'Hind Alsubaie', e: 'hind@farabiclinics.com', r: 'User', on: false, tm: ['Support'], at: '12 Aug 2026, 15:45', st: 'inactive' },
  ];
  const UF = window.UF16 = { tab: 'active', q: '', role: 'all', status: 'all', team: 'all' };
  const cnt = s => U16.filter(u => u.st === s).length;
  const uList = () => { const q = UF.q.toLowerCase();
    return U16.map((u, i) => [u, i]).filter(([u]) => u.st === UF.tab && (UF.role === 'all' || u.r === UF.role) && (UF.status === 'all' || (UF.status === 'online') === u.on) && (UF.team === 'all' || (UF.team === 'none' ? !u.tm.length : u.tm.includes(UF.team))) && (!q || (u.n + ' ' + u.e).toLowerCase().includes(q))); };
  const uRow = ([u, i]) => `<div class="us16" data-u16="${i}">
      <span class="us16-av">${esc(ini(u.n))}</span>
      <div class="us16-m"><div class="us16-n"><b dir="auto">${esc(u.n)}</b>${u.me ? `<em>(${T('you')})</em>` : ''}</div><small dir="ltr">${esc(u.st === 'pending' ? u.e : u.e)}</small>
        <div class="us16-t"><span class="rl16 ${u.r.toLowerCase()}">${T(u.r).toUpperCase()}</span>${u.st === 'pending' ? `<span class="on16"><i></i>${T('Invite sent')}</span>` : `<span class="on16 ${u.on ? 'on' : ''}"><i></i>${T(u.on ? 'Online' : 'Offline')}</span>`}${u.tm.map(t => `<span class="tg16">${esc(t)}</span>`).join('')}</div>
        <small class="us16-d"><span>${T(u.st === 'pending' ? 'Invited' : 'Activated')}</span> <bdi>${u.at}</bdi></small></div>
      <div class="us16-r"><span class="ac16 ${u.st}">${T({ active: 'Active', inactive: 'Inactive', pending: 'Pending' }[u.st])}</span>${ph('caret-right', 15)}</div></div>`;
  const uRows = () => { const l = uList(); return l.length ? l.map(uRow).join('') : `<div class="empty5">${ph('users', 28)}<b>${T(UF.tab === 'pending' ? 'No pending invites' : 'No users here')}</b><small>${T(UF.tab === 'pending' ? 'Invites you send show here until they’re accepted.' : 'Try another filter or clear the search')}</small>${UF.tab === 'pending' ? `<button class="go16" data-sheet="invite">${ph('user-plus', 16)} ${T('Invite teammate')}</button>` : ''}</div>`; };
  const fLabel = { role: () => UF.role === 'all' ? 'All Roles' : UF.role, status: () => UF.status === 'all' ? 'All Status' : UF.status === 'online' ? 'Online' : 'Offline', team: () => UF.team === 'all' ? 'All Teams' : UF.team === 'none' ? 'No team' : UF.team };
  const uChips = () => ['role', 'status', 'team'].map(k => `<button class="chip fc13 ${UF[k] !== 'all' ? 'on' : ''}" data-sheet="uf16" data-arg="${k}"><span dir="auto">${esc(T(fLabel[k]()))}</span>${ph('caret-down', 13)}</button>`).join('');
  const uRefresh = () => { const s = document.querySelector('#scr'); if (!s || !s.querySelector('[data-ul16]')) return; s.querySelector('[data-ul16]').innerHTML = uRows(); s.querySelector('[data-uc16]').innerHTML = uChips(); s.querySelectorAll('[data-ut16] b').forEach(b => b.textContent = cnt(b.dataset.k)); };
  E.users = { t: 'Users', g: 'Settings & account', p: 'settings', d: 'As on the web: Active, Inactive and Pending tabs with counts, search by name or email, role, status and team filters. Each person shows role, online status, teams and when they were activated. Tap to edit; Add opens Invite teammate.',
    fn: () => `${nav('Settings', `<button class="edit5" data-sheet="invite">Add</button>`)}
      <div class="scroll">${head('Users', 'Everyone who can sign in to Farabi Social.')}
        <div class="seg5 ut16" data-ut16>${[['active', 'Active'], ['inactive', 'Inactive'], ['pending', 'Pending']].map(([k, l]) => `<button data-v="${k}" class="${UF.tab === k ? 'on' : ''}">${l} <b class="tnum ${k === 'active' ? 'hot' : ''}" data-k="${k}">${cnt(k)}</b></button>`).join('')}</div>
        <label class="i-search rv13-s">${ph('magnifying-glass', 17)}<input type="search" placeholder="${T('Search name or email…')}" value="${esc(UF.q)}" data-uq16></label>
        <div class="hs chips fc13w" data-uc16>${uChips()}</div>
        <div class="g7 ul16" data-ul16>${uRows()}</div>
        <div class="sv7"><button class="cta6 sec" data-sheet="invite">${ph('user-plus', 18)} Invite teammate</button></div><div style="height:30px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => {
      scr.querySelector('[data-uq16]').addEventListener('input', e => { UF.q = e.target.value.trim(); uRefresh(); }, { signal });
      scr.addEventListener('click', e => {
        const t = e.target.closest('[data-ut16] > button'); if (t) { UF.tab = t.dataset.v; t.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === t)); uRefresh(); return; }
        const r = e.target.closest('[data-u16]'); if (r) { window.U16cur = +r.dataset.u16; APP.open('useredit'); }
      }, { signal });
    } };
  SH.uf16 = k => { const L = { role: [['all', 'All Roles'], ['Owner', 'Owner'], ['Admin', 'Admin'], ['User', 'User']], status: [['all', 'All Status'], ['online', 'Online'], ['offline', 'Offline']], team: [['all', 'All Teams'], ...TEAMS.map(t => [t.n, t.n]), ['none', 'No team']] }[k];
    return { t: T({ role: 'Role', status: 'Status', team: 'Team' }[k]), body: `<div class="op7">${L.map(([v, l]) => `<button data-v="${esc(v)}" class="${UF[k] === v ? 'on' : ''}"><span class="ox7"><b dir="auto">${esc(T(l))}</b></span><i class="ck7">${ph('check', 13)}</i></button>`).join('')}</div>`,
      init: (el, close) => el.querySelector('.op7').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; UF[k] = b.dataset.v; uRefresh(); setTimeout(close, 150); }) }; };
  SH.invite = () => ({ t: 'Invite teammate', body: `<div class="iv16"><label class="f7"><span>${T('Email')}</span><input type="email" dir="ltr" inputmode="email" autocomplete="off" placeholder="teammate@example.com" data-iv16></label>
      <div class="f7"><span>${T('Role')}</span></div><div class="sg7 rs16" data-ivr16><button data-v="User" class="on">${T('User')}</button><button data-v="Admin">${T('Admin')}</button></div>
      <small class="ivh16" data-ivh16>${T('Users answer chats in their teams. Admins can also change settings.')}</small><p class="ive16" data-ive16></p></div>`,
    foot: `<button class="sh7-go" data-ivgo16>${T('Send invite')}</button>`,
    init: (el, close) => {
      const inp = el.querySelector('[data-iv16]'), er = el.querySelector('[data-ive16]');
      setTimeout(() => inp.focus(), 250);
      el.querySelector('[data-ivr16]').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); el.querySelector('[data-ivh16]').textContent = T(b.dataset.v === 'Admin' ? 'Admins can change settings, teams and the AI agent.' : 'Users answer chats in their teams. Admins can also change settings.'); });
      inp.addEventListener('input', () => { er.textContent = ''; inp.classList.remove('bad16'); });
      el.querySelector('[data-ivgo16]').addEventListener('click', () => {
        const v = inp.value.trim(); if (!/^\S+@\S+\.\S+$/.test(v)) { er.textContent = T(v ? 'That email doesn’t look right.' : 'Enter their email.'); inp.classList.add('bad16'); inp.focus(); return; }
        if (U16.some(u => u.e.toLowerCase() === v.toLowerCase())) { er.textContent = T('This person is already in the workspace.'); return; }
        const role = el.querySelector('[data-ivr16] .on').dataset.v;
        U16.push({ n: v.split('@')[0], e: v, r: role, on: false, tm: [], at: 'just now', st: 'pending' });
        close(); toast('Invite sent'); UF.tab = 'pending'; setTimeout(() => { if (location.hash === '#users') APP.replace('users'); }, 200);
      });
    } });
  E.useredit = { t: 'User', g: 'Settings & account', p: 'users', d: 'Edit one person: role, teams and whether their account is active. Remove them from the workspace at the bottom.',
    fn: () => { const u = U16[window.U16cur || 0];
      return `${nav('Users', `<button class="edit5" data-ues16>Save</button>`)}
      <div class="scroll fm7">
        <div class="ue16"><span class="us16-av lg">${esc(ini(u.n))}</span><b dir="auto">${esc(u.n)}${u.me ? ` <em>(${T('you')})</em>` : ''}</b><small dir="ltr">${esc(u.e)}</small><span class="on16 ${u.on ? 'on' : ''}"><i></i>${T(u.on ? 'Online' : 'Offline')}</span></div>
        <div class="f7"><span>${T('Role')}</span></div><div class="pd7 mb7"><div class="sg7" data-uer16>${['User', 'Admin', 'Owner'].map(r => `<button data-v="${r}" class="${u.r === r ? 'on' : ''}">${T(r)}</button>`).join('')}</div></div>
        <div class="f7"><span>${T('Teams')}</span></div><div class="pd7 mb7"><div class="pl7" data-uet16>${TEAMS.map(t => `<button data-v="${esc(t.n)}" class="${u.tm.includes(t.n) ? 'on' : ''}">${ti(t.e, 16)} ${esc(t.n)}</button>`).join('')}</div></div>
        ${u.st === 'pending' ? '' : `<div class="g7"><div class="r7"><div class="r7-m"><b>${T('Account active')}</b><small>${T('Inactive people can’t sign in. Their chats stay.')}</small></div>${tg(u.st !== 'inactive', 'data-uea16')}</div></div>`}
        ${u.st === 'active' || u.st === 'inactive' ? `<div class="gf7"><span>${T('Activated')}</span> <bdi>${u.at}</bdi></div>` : ''}
        <div class="sv7"><button class="cta6" data-ues16>${T('Save changes')}</button>${u.me ? '' : `<button class="del15" data-uedel16>${ph('trash', 16)} ${T(u.st === 'pending' ? 'Cancel invite' : 'Remove from workspace')}</button>`}</div><div style="height:30px"></div></div><div class="home-ind"></div>`; },
    init: (scr, signal) => {
      const u = U16[window.U16cur || 0];
      scr.addEventListener('click', e => {
        const r = e.target.closest('[data-uer16] > button'); if (r) { r.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === r)); return; }
        const t = e.target.closest('[data-uet16] > button'); if (t) { t.classList.toggle('on'); return; }
        const a = e.target.closest('[data-uea16]'); if (a) { a.classList.toggle('on'); return; }
        if (e.target.closest('[data-ues16]')) {
          u.r = scr.querySelector('[data-uer16] .on').dataset.v; u.tm = [...scr.querySelectorAll('[data-uet16] .on')].map(b => b.dataset.v);
          if (u.st !== 'pending') u.st = scr.querySelector('[data-uea16]').classList.contains('on') ? 'active' : 'inactive';
          toast('Saved'); return APP.goBack();
        }
        if (e.target.closest('[data-uedel16]')) { U16.splice(window.U16cur, 1); toast(u.st === 'pending' ? 'Invite cancelled' : 'Removed from workspace'); APP.goBack(); }
      }, { signal });
    } };

  // ================= TEAMS =================
  const EMOJI = ['users-three', 'phone', 'headset', 'first-aid-kit', 'tooth', 'chat-circle-text', 'star', 'stethoscope', 'briefcase', 'bell-ringing', 'calendar-check', 'credit-card', 'leaf', 'user-circle', 'buildings', 'megaphone-simple'];
  const ti = (n, sz) => ph(EMOJI.includes(n) || /^[a-z-]+$/.test(n) ? n : 'users-three', sz || 18);
  E.teams = { t: 'Teams', g: 'Settings & account', p: 'settings', d: 'Teams with members; New team asks for an emoji and a name. Tap a team to set its members, topic selection, access, assignment limit and working hours.',
    fn: () => `${nav('Settings', `<button class="edit5" data-sheet="newteam">New</button>`)}
      <div class="scroll">${head('Teams', 'Group people so chats go to the right place.')}
        <div class="g7">${TEAMS.map((t, i) => `<div class="r7 tm16" data-t16="${i}"><span class="tm16-e">${ti(t.e, 20)}</span><div class="r7-m"><b dir="auto">${esc(t.n)}</b><small>${t.m.length} ${T(t.m.length === 1 ? 'member' : 'members')} · ${T({ all: 'All conversations', mine: 'Assigned to them only', team: 'Team only', specific: 'Specific' }[t.access])}</small></div>${ph('caret-right', 15)}</div>`).join('')}</div>
        <div class="sv7"><button class="cta6 sec" data-sheet="newteam">${ph('plus', 18)} ${T('New team')}</button></div><div style="height:30px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => scr.addEventListener('click', e => { const r = e.target.closest('[data-t16]'); if (r) { window.T16cur = +r.dataset.t16; APP.open('team16'); } }, { signal }) };
  SH.newteam = () => ({ t: 'New Team', body: `<div class="nt16"><div class="f7"><span>${T('Team')}</span></div><div class="nt16-r"><button class="nt16-e" data-nte16 data-ic="users-three" aria-label="${T('Team icon')}">${ph('users-three', 22)}</button><input placeholder="${T('e.g. Support')}" dir="auto" data-ntn16 maxlength="40"></div><div class="emj16 hide" data-ntg16>${EMOJI.map(e => `<button data-v="${e}" aria-label="${e}">${ph(e, 20)}</button>`).join('')}</div></div>`,
    foot: `<button class="sh7-sec" data-shx>${T('Cancel')}</button><button class="sh7-go" data-ntgo16 disabled>${T('Create')}</button>`,
    init: (el, close) => {
      const n = el.querySelector('[data-ntn16]'), go = el.querySelector('[data-ntgo16]'), eb = el.querySelector('[data-nte16]'), grid = el.querySelector('[data-ntg16]');
      setTimeout(() => n.focus(), 250);
      n.addEventListener('input', () => { go.disabled = !n.value.trim(); });
      eb.addEventListener('click', () => grid.classList.toggle('hide'));
      grid.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; eb.dataset.ic = b.dataset.v; eb.innerHTML = ph(b.dataset.v, 22); grid.classList.add('hide'); });
      go.addEventListener('click', () => { const v = n.value.trim(); if (!v) return; if (TEAMS.some(t => t.n.toLowerCase() === v.toLowerCase())) { toast('A team with this name already exists'); return; }
        TEAMS.push({ id: 't' + Date.now(), e: eb.dataset.ic, n: v, m: [], force: false, access: 'all', limit: 'unlimited', max: 10, hours: DAYS.map(d => ({ d, on: !['Friday'].includes(d), from: '08:00', to: '23:00' })) });
        close(); toast('Team created'); window.T16cur = TEAMS.length - 1; setTimeout(() => APP.open('team16'), 220); });
    } });
  const sec16 = (id, title, desc, body, open = true) => `<div class="tc16 ${open ? 'open' : ''}" data-tc16="${id}"><button class="tc16-h" data-tch16><b>${T(title)}</b>${ph('caret-down', 16)}</button><div class="tc16-b"><p>${T(desc)}</p>${body}<button class="go16" data-label="${T('Save')}" data-save="${esc(T(title))} ${T('saved')}">${T('Save')}</button></div></div>`;
  const radio16 = (key, list, cur) => `<div class="rd15" data-r16="${key}">${list.map(([v, l]) => `<button class="${cur === v ? 'on' : ''}" data-v="${v}"><i></i><span><b>${T(l)}</b></span></button>`).join('')}</div>`;
  const fmt12 = t => { const [h, m] = t.split(':').map(Number); return `${String(((h + 11) % 12) + 1).padStart(2, '0')}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
  E.team16 = { t: 'Team', g: 'Settings & account', p: 'teams', d: 'One team as on the web: emoji and name, members, Topic Selection (force a topic before closing), Conversations Access, Assignment Limit and Working Hours per day with Copy to all.',
    fn: () => { const t = TEAMS[window.T16cur || 0];
      return `${nav('Teams')}
      <div class="scroll ai15">
        <div class="h7 th16"><h1><span class="thi16">${ti(t.e, 22)}</span> <bdi>${esc(t.n)}</bdi></h1></div>
        <div class="cd15"><div class="cd15-h"><div><b>${T('Team Name')}</b></div></div><div class="pd15"><div class="nt16-r"><button class="nt16-e" data-te16 data-ic="${t.e}" aria-label="${T('Team icon')}">${ti(t.e, 22)}</button><input value="${esc(t.n)}" dir="auto" data-tn16></div><div class="emj16 hide" data-tg16>${EMOJI.map(e => `<button data-v="${e}" aria-label="${e}">${ph(e, 20)}</button>`).join('')}</div></div><div class="ft15"><span></span><button class="go15" data-tns16>${T('Save')}</button></div></div>
        <div class="cd15"><div class="cd15-h"><div><b>${T('Members')}</b><small data-tmc16>${t.m.length ? t.m.join(', ') : T('No members yet')}</small></div></div><div class="pd15"><div class="pl7 tmm16" data-tm16>${U16.filter(u => u.st === 'active').map(u => `<button data-v="${esc(u.n)}" class="${t.m.includes(u.n) ? 'on' : ''}"><span class="us16-av xs">${esc(ini(u.n))}</span>${esc(u.n)}</button>`).join('')}</div></div><div class="ft15"><span></span><button class="go15" data-tms16>${T('Save')}</button></div></div>
        ${sec16('topic', 'Topic Selection', 'Prevent conversations from being closed without a specified topic.', `<div class="g7 ft16"><div class="r7"><div class="r7-m"><b>${T('Force Topic Selection')}</b></div>${tg(t.force, 'data-tf16')}</div></div>`)}
        ${sec16('access', 'Conversations Access', 'Control which conversations team members can access.', radio16('access', [['all', 'All conversations'], ['mine', 'Conversations assigned to them only'], ['team', 'Conversations assigned to the team only'], ['specific', 'Conversations assigned to specific']], t.access))}
        ${sec16('limit', 'Assignment Limit', 'Limit conversation assignments to team members based on their workload capacity.', radio16('limit', [['unlimited', 'Unlimited'], ['limited', 'Limited']], t.limit) + `<div class="lm16 ${t.limit === 'limited' ? '' : 'hide'}" data-lm16><span>${T('Max open chats per person')}</span><div class="stp15" data-tmax16><button data-d="-1" aria-label="Less">${ph('minus', 18)}</button><b class="tnum">${t.max}</b><button data-d="1" aria-label="More">${ph('plus', 18)}</button></div></div><small class="hn15" data-lmh16>${T(t.limit === 'limited' ? 'New chats skip people who already have this many open.' : 'Unlimited means conversation will be assigned to online users without considering work load.')}</small>`)}
        ${sec16('hours', 'Working Hours', 'Define your team’s working hours to control availability.', `<div class="wh16">${t.hours.map((h, i) => `<div class="wh16-r ${h.on ? '' : 'off'}" data-wh16="${i}">${tg(h.on, `data-whon16="${i}"`)}<b>${T(h.d)}</b><div class="wh16-t"><label><input type="time" value="${h.from}" data-whf16="${i}"><span>${fmt12(h.from)}</span></label><em>${T('to')}</em><label><input type="time" value="${h.to}" data-wht16="${i}"><span>${fmt12(h.to)}</span></label></div></div>`).join('')}</div>
          <div class="whf16"><span class="tz16">${ph('globe', 14)} GMT +3 · Riyadh</span><button class="ghost16" data-whcopy16>${ph('copy', 15)} ${T('Copy Sunday to all days')}</button></div>`)}
        <div style="height:40px"></div></div><div class="home-ind"></div>`; },
    init: (scr, signal) => {
      const t = TEAMS[window.T16cur || 0];
      scr.addEventListener('change', e => {
        const f = e.target.dataset.whf16, to = e.target.dataset.wht16;
        if (f != null) { t.hours[+f].from = e.target.value; e.target.nextElementSibling.textContent = fmt12(e.target.value); }
        if (to != null) { t.hours[+to].to = e.target.value; e.target.nextElementSibling.textContent = fmt12(e.target.value); }
      }, { signal });
      scr.addEventListener('click', e => {
        const h = e.target.closest('[data-tch16]'); if (h) { h.parentElement.classList.toggle('open'); return; }
        if (e.target.closest('[data-te16]')) { scr.querySelector('[data-tg16]').classList.toggle('hide'); return; }
        const em = e.target.closest('[data-tg16] [data-v]'); if (em) { { const tb = scr.querySelector('[data-te16]'); tb.dataset.ic = em.dataset.v; tb.innerHTML = ph(em.dataset.v, 22); } scr.querySelector('[data-tg16]').classList.add('hide'); return; }
        if (e.target.closest('[data-tns16]')) { const v = scr.querySelector('[data-tn16]').value.trim(); if (!v) return toast('Give the team a name'); t.n = v; t.e = scr.querySelector('[data-te16]').dataset.ic; scr.querySelector('.th16 h1').innerHTML = `<span class="thi16">${ti(t.e, 22)}</span> <bdi>${esc(t.n)}</bdi>`; return toast('Team name saved'); }
        const mb = e.target.closest('[data-tm16] > button'); if (mb) { mb.classList.toggle('on'); const sel = [...scr.querySelectorAll('[data-tm16] .on')].map(b => b.dataset.v); scr.querySelector('[data-tmc16]').textContent = sel.length ? sel.join(', ') : T('No members yet'); return; }
        if (e.target.closest('[data-tms16]')) { t.m = [...scr.querySelectorAll('[data-tm16] .on')].map(b => b.dataset.v); U16.forEach(u => { const has = t.m.includes(u.n); if (has && !u.tm.includes(t.n)) u.tm.push(t.n); if (!has) u.tm = u.tm.filter(x => x !== t.n); }); return toast('Members saved'); }
        const tf = e.target.closest('[data-tf16]'); if (tf) { t.force = !t.force; tf.classList.toggle('on', t.force); return; }
        const rd = e.target.closest('[data-r16] > button'); if (rd) { const k = rd.parentElement.dataset.r16; rd.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === rd)); t[k] = rd.dataset.v;
          if (k === 'limit') { scr.querySelector('[data-lm16]').classList.toggle('hide', t.limit !== 'limited'); scr.querySelector('[data-lmh16]').textContent = T(t.limit === 'limited' ? 'New chats skip people who already have this many open.' : 'Unlimited means conversation will be assigned to online users without considering work load.'); } return; }
        const mx = e.target.closest('[data-tmax16] button'); if (mx) { t.max = Math.max(1, Math.min(50, t.max + +mx.dataset.d)); mx.parentElement.querySelector('b').textContent = t.max; return; }
        const wo = e.target.closest('[data-whon16]'); if (wo) { const i = +wo.dataset.whon16; t.hours[i].on = !t.hours[i].on; wo.classList.toggle('on', t.hours[i].on); wo.closest('.wh16-r').classList.toggle('off', !t.hours[i].on); return; }
        if (e.target.closest('[data-whcopy16]')) { const s = t.hours[0]; t.hours.forEach(h => { h.from = s.from; h.to = s.to; h.on = s.on; }); APP.replace('team16'); toast('Sunday copied to all days'); }
      }, { signal });
    } };

  // ================= TEMPLATES =================
  const TP = window.TPLS7 || [];
  [{ k: 'appointment_cancel', cat: 'Utility', lang: 'English (US)', st: 'Approved', b: 'Your appointment on {{1}} at {{2}} has been cancelled. Reply to book a new time.', used: 2 },
   { k: 'test_image', cat: 'Marketing', lang: 'English', st: 'Approved', img: true, b: 'Smile brighter this season ✨ Book your whitening session at Farabi Clinics.', used: 1 },
   { k: 'test', cat: 'Marketing', lang: 'English', st: 'Pending', b: 'This is a test message from Farabi Clinics.', used: 0 }].forEach(t => { if (!TP.some(x => x.k === t.k)) TP.push(t); });
  const code = l => ({ English: 'EN', 'English (US)': 'EN_US', Arabic: 'AR' }[l] || l);
  const TF = window.TF16 = { q: '', lang: 'all', st: 'all', cat: 'all' };
  const tList = () => { const q = TF.q.toLowerCase(); return TP.map((t, i) => [t, i]).filter(([t]) => (TF.lang === 'all' || code(t.lang).startsWith(TF.lang)) && (TF.st === 'all' || t.st === TF.st) && (TF.cat === 'all' || t.cat === TF.cat) && (!q || (t.k + ' ' + t.b).toLowerCase().includes(q))); };
  const tRow = ([t, i]) => `<div class="tp16"><div class="tp16-h"><span class="tp16-ic">${ph('file-text', 18)}</span><div class="tp16-m"><b>${esc(t.k)}</b><small><span>${code(t.lang)}</span><span class="st16 ${t.st.toLowerCase()}"><i></i>${T(t.st)}</span><span>${T(t.cat)}</span></small></div></div>
      <p ${t.rtl ? 'dir="rtl"' : 'dir="auto"'}>${esc(t.b)}</p>${t.why ? `<div class="why16">${ph('warning', 14)} ${esc(t.why)}</div>` : ''}
      <div class="tp16-a"><button data-sheet="viewtpl" data-arg="${esc(t.k)}">${ph('eye', 17)}<span>${T('View')}</span></button><button data-tpe16="${i}">${ph('pencil-simple', 17)}<span>${T('Edit')}</span></button><button data-tpc16="${i}">${ph('copy', 17)}<span>${T('Duplicate')}</span></button><button class="del" data-sheet="tpdel16" data-arg="${i}">${ph('trash', 17)}<span>${T('Delete')}</span></button></div></div>`;
  const tRows = () => { const l = tList(); return l.length ? l.map(tRow).join('') : `<div class="empty5">${ph('file-text', 28)}<b>${T('No templates here')}</b><small>${T('Try another filter or clear the search')}</small></div>`; };
  const tLab = { lang: () => TF.lang === 'all' ? 'Language' : TF.lang, st: () => TF.st === 'all' ? 'Status' : TF.st, cat: () => TF.cat === 'all' ? 'Category' : TF.cat };
  const tChips = () => ['lang', 'st', 'cat'].map(k => `<button class="chip fc13 ${TF[k] !== 'all' ? 'on' : ''}" data-sheet="tf16" data-arg="${k}">${esc(T(tLab[k]()))}${ph('caret-down', 13)}</button>`).join('');
  const tRefresh = () => { const s = document.querySelector('#scr'); if (!s || !s.querySelector('[data-tl16]')) return; s.querySelector('[data-tl16]').innerHTML = tRows(); s.querySelector('[data-tc16x]').innerHTML = tChips(); s.querySelector('[data-tn16x]').textContent = TP.length; };
  E.templates = { t: 'Templates', g: 'Settings & account', p: 'settings', d: 'WhatsApp templates as on the web: search, Language, Status and Category filters, Sync with Meta and New template. Each one can be viewed, edited (opens the template editor), duplicated or deleted.',
    fn: () => `${nav('Settings', `<button class="edit5" data-sync16>Sync</button>`)}
      <div class="scroll">${head('WhatsApp templates', 'Pre-approved messages you can send outside the 24h customer-service window. Meta reviews each one; refresh to check status.')}
        <div class="tpt16"><b>${T('Templates')} <span class="tnum" data-tn16x>${TP.length}</span></b><button class="go16" data-tpnew16>${ph('plus', 16)} ${T('New template')}</button></div>
        <label class="i-search rv13-s">${ph('magnifying-glass', 17)}<input type="search" placeholder="${T('Search…')}" value="${esc(TF.q)}" data-tq16></label>
        <div class="hs chips fc13w" data-tc16x>${tChips()}</div>
        <div class="tpl16" data-tl16>${tRows()}</div><div style="height:30px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => {
      scr.querySelector('[data-tq16]').addEventListener('input', e => { TF.q = e.target.value.trim(); tRefresh(); }, { signal });
      scr.addEventListener('click', e => {
        if (e.target.closest('[data-tpnew16]')) { window.TPL_EDIT = null; return APP.open('newtpl'); }
        const ed = e.target.closest('[data-tpe16]'); if (ed) { window.TPL_EDIT = { k: TP[+ed.dataset.tpe16].k }; return APP.open('newtpl'); }
        const cp = e.target.closest('[data-tpc16]'); if (cp) { window.TPL_EDIT = { k: TP[+cp.dataset.tpc16].k, copy: true }; return APP.open('newtpl'); }
        const sy = e.target.closest('[data-sync16]'); if (sy) { if (sy.disabled) return; const l0 = sy.textContent; sy.disabled = true; sy.textContent = T('Syncing…'); setTimeout(() => { sy.disabled = false; sy.textContent = l0; toast(`${T('Synced with Meta')} · ${TP.length} ${T('templates')}`); }, 1100); }
      }, { signal });
    } };
  SH.tf16 = k => { const L = { lang: [['all', 'Language'], ['EN', 'English'], ['AR', 'Arabic']], st: [['all', 'Status'], ['Approved', 'Approved'], ['Pending', 'Pending'], ['Rejected', 'Rejected']], cat: [['all', 'Category'], ['Marketing', 'Marketing'], ['Utility', 'Utility'], ['Authentication', 'Authentication']] }[k];
    return { t: T(L[0][1]), body: `<div class="op7">${L.map(([v, l], i) => `<button data-v="${v}" class="${TF[k] === v ? 'on' : ''}"><span class="ox7"><b>${T(i ? l : 'All')}</b></span><i class="ck7">${ph('check', 13)}</i></button>`).join('')}</div>`,
      init: (el, close) => el.querySelector('.op7').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; TF[k] = b.dataset.v; tRefresh(); setTimeout(close, 150); }) }; };
  SH.tpdel16 = i => ({ t: 'Delete this template?', s: `${TP[+i] ? TP[+i].k : ''} is also deleted from Meta. Campaigns that used it keep their history.`, danger: true,
    foot: `<button class="sh7-sec" data-shx>${T('Cancel')}</button><button class="sh7-go red" data-tpdgo16>${T('Delete template')}</button>`,
    init: (el, close) => el.querySelector('[data-tpdgo16]').addEventListener('click', () => { TP.splice(+i, 1); close(); tRefresh(); toast('Template deleted'); }) });

  const O = window.ORDER7; if (O) { const u = O.indexOf('users'); if (u >= 0) O.splice(u + 1, 0, 'useredit'); const t = O.indexOf('teams'); if (t >= 0) O.splice(t + 1, 0, 'team16'); }
  Object.assign(window.PARENT7 || {}, { useredit: 'users', team16: 'teams' });
})();
