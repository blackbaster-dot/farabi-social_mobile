/* Homepage lab: chat-list variations on the v0.3 (Clinic Calm) base.
   iOS ×6 and Android ×3. Uses app.js data/helpers (convos, CH, AV, statusBar) and ph-icons.js (Phosphor). */
(() => {
  // ---------- small helpers ----------
  const ava = (cv, s = 40, b = 16, ring = '#fff', sq = false) =>
    `<div class="ava ${sq ? 'sq' : ''}" style="--s:${s}px;--b:${b}px;--ring:${ring};background:${AV[cv.av]}"><span>${cv.i}</span><span class="chb" style="background:${CH[cv.c].color}">${CH[cv.c].svg}</span></div>`;
  const chb = c => `<span class="chb" style="background:${CH[c].color}">${CH[c].svg}</span>`;
  const pre = cv => cv.you ? '<em>You:</em> ' : '';
  const meta = cv => cv.st === 'unassigned'
    ? `<span class="meta warn">${ph('users-three', 13)}Unassigned · <span dir="auto">${cv.to}</span></span>`
    : `<span class="meta">${ph('user-circle', 13)}<span dir="auto">${cv.to}</span></span>`;
  const status = cv => cv.st === 'unassigned' ? '<span class="pill amber">Unassigned</span>' : cv.st === 'open' ? '<span class="pill green">Open</span>' : '<span class="pill gray">Closed</span>';
  const ub = cv => cv.un ? `<i class="ub">${cv.un}</i>` : '';
  const opt = cv => cv.opt ? '<span class="opt">Opted out</span>' : '';
  const ticks = cv => cv.you ? `<span class="rd">${ph('checks', 14)}</span>` : '';
  const tap = 'data-row';

  const chips = (cls = '') => `<div class="hs chips ${cls}">
    <span class="chip on">All <b>30</b></span><span class="chip">Unread <b>3</b></span><span class="chip">Mine <b>12</b></span><span class="chip">Unassigned <b>53</b></span>
    <span class="chip">${chb('wa')}WhatsApp</span><span class="chip">${chb('ig')}Instagram</span><span class="chip">${chb('web')}Web chat</span><span class="chip">${chb('fb')}Messenger</span></div>`;

  const TABS = [['chats-circle', 'Inbox', 53], ['users-three', 'Contacts'], ['megaphone-simple', 'Campaigns'], ['sparkle', 'Automations'], ['chart-line-up', 'Insights']];
  const iTabbar = () => `<div class="i-tabbar">${TABS.map(([icn, l, b], i) => `<div class="i-tab ${i === 0 ? 'on' : ''}" data-ic="${icn}">${ph(icn, 27, i === 0)}${b ? `<b>${b}</b>` : ''}<span>${l}</span></div>`).join('')}</div>`;
  const aNav = () => `<div class="a-nav">${TABS.map(([icn, l, b], i) => `<div class="a-tab ${i === 0 ? 'on' : ''}" data-ic="${icn}"><span class="ind">${ph(icn, 24, i === 0)}</span>${b ? `<b>${b}</b>` : ''}<span>${l}</span></div>`).join('')}</div>`;
  const aSb = () => `<div class="a-sb"><span class="tnum">9:41</span><span class="r">${ph('bell', 15)}<svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 2.4c2.4 0 4.6.9 6.3 2.5L16 3.2A10.6 10.6 0 0 0 8 0 10.6 10.6 0 0 0 0 3.2l1.7 1.7A9 9 0 0 1 8 2.4zm0 3.6c1.4 0 2.7.5 3.7 1.4l1.7-1.7a7.8 7.8 0 0 0-10.8 0l1.7 1.7C5.3 6.5 6.6 6 8 6zm0 3.6c.6 0 1.1.2 1.5.6L8 12l-1.5-1.8c.4-.4.9-.6 1.5-.6z"/></svg><svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M14 0v14H0z"/></svg><svg width="9" height="14" viewBox="0 0 9 14" fill="currentColor"><rect x="2.5" y="0" width="4" height="2" rx=".6"/><rect x="0" y="1.5" width="9" height="12.5" rx="1.6"/></svg></span></div>`;
  const me = () => `<div class="me">S<i></i></div>`;
  const search = (txt = 'Search') => `<div class="i-search">${ph('magnifying-glass', 17)}<span>${txt}</span>${ph('microphone', 17)}</div>`;
  const home = () => `<div class="home-ind"></div>`;

  // ---------- iOS variants ----------
  const v1 = () => `${statusBar()}
    <div class="i-nav">${me()}<span class="i-title">Inbox</span><div class="acts">${ph('pencil-simple-line', 23)}</div></div>
    ${search('Search conversations')}${chips()}
    <div class="scroll"><div class="list">${convos.map(cv => `
      <div class="row" ${tap}>${ava(cv, 44, 17)}
        <div class="rm"><div class="r1"><span class="nm" dir="auto">${cv.n}</span>${opt(cv)}<span class="tm">${cv.t}</span></div>
          <div class="r2"><span class="pv" dir="auto">${pre(cv)}${cv.msg}</span>${ub(cv)}</div>
          <div class="r3">${meta(cv)}</div></div></div>`).join('')}</div></div>
    ${iTabbar()}${home()}`;

  const v2 = () => `${statusBar()}
    <div class="i-nav"><span style="color:var(--brand);font-size:17px">Edit</span><span class="i-title">Inbox</span><div class="acts">${ph('note-pencil', 24)}</div></div>
    ${search('Search')}
    <div class="hs folders"><span class="f on">All <b>30</b></span><span class="f">Mine <b>12</b></span><span class="f">Unassigned <b>53</b></span><span class="f">WhatsApp</span><span class="f">Instagram</span><span class="f">Web chat</span><span class="f">Messenger</span></div>
    <div class="scroll"><div class="list">${convos.map((cv, i) => `
      <div class="row ${i === 0 ? 'pin' : ''}" ${tap}>${ava(cv, 46, 0)}
        <div class="rm"><div class="r1"><span class="nm" dir="auto">${cv.n}</span>${chb(cv.c)}${opt(cv)}<span class="sp"></span>${ticks(cv)}<span class="tm">${cv.t}</span></div>
          <div class="r2"><span class="pv" dir="auto">${pre(cv)}${cv.msg}</span><span class="end">${cv.un ? ub(cv) : i === 0 ? ph('push-pin', 15, true) : ''}</span></div>
          <div>${meta(cv)}</div></div></div>`).join('')}</div></div>
    ${iTabbar()}${home()}`;

  const v3 = () => {
    const pins = [convos[0], convos[3], convos[2]];
    const rest = convos.filter(c => !pins.includes(c));
    return `${statusBar()}
    <div class="i-nav"><span style="color:var(--brand);font-size:17px">Filter</span><div class="acts">${ph('pencil-simple-line', 23)}</div></div>
    <div class="scroll">
      <div class="i-lt">Inbox <small>53 waiting</small></div>
      ${search('Search')}
      <div class="pins">${pins.map(cv => `<div class="p" ${tap}>${cv.un ? `<span class="dot"></span><span class="bubble" dir="auto">${cv.msg}</span>` : ''}${ava(cv, 64, 22)}<span dir="auto">${cv.n}</span></div>`).join('')}</div>
      <div class="sec">Assigned to you are pinned</div>
      <div class="list">${rest.map(cv => `
        <div class="row" ${tap}><span class="ud ${cv.un ? 'on' : ''}"></span>${ava(cv, 42, 16)}
          <div class="rm"><div class="r1"><span class="nm" dir="auto">${cv.n}</span>${opt(cv)}<span class="tm">${cv.t} ${ph('caret-right', 12)}</span></div>
            <span class="pv two" dir="auto">${pre(cv)}${cv.msg}</span>
            <div>${meta(cv)}</div></div></div>`).join('')}</div>
    </div>
    ${iTabbar()}${home()}`;
  };

  const v4 = () => `${statusBar()}
    <div class="i-nav">${me()}<div class="acts">${ph('funnel-simple', 22)}${ph('pencil-simple-line', 23)}</div></div>
    <div class="scroll">
      <div class="i-lt">Inbox <small>53 waiting</small></div>
      ${search('Search conversations')}${chips()}
      <div class="list">${convos.map(cv => `
        <div class="card" ${tap}>
          <div class="ct">${ava(cv, 40, 16)}<div class="who"><span class="nm" dir="auto">${cv.n}</span>${meta(cv)}</div><span class="tm">${cv.t}</span></div>
          <span class="pv" dir="auto">${pre(cv)}${cv.msg}</span>
          <div class="cb">${status(cv)}${opt(cv)}${ub(cv)}</div>
        </div>`).join('')}</div>
    </div>
    ${iTabbar()}${home()}`;

  const v5 = () => {
    const un = convos.filter(c => c.st === 'unassigned'), mine = convos.filter(c => c.to === 'ساره زيد'), rest = convos.filter(c => !un.includes(c) && !mine.includes(c));
    const r = cv => `<div class="row" ${tap}>${ava(cv, 38, 15)}<div class="rm"><div class="r1"><span class="nm" dir="auto">${cv.n}</span>${opt(cv)}<span class="tm">${cv.t}</span></div><div class="r2"><span class="pv" dir="auto">${pre(cv)}${cv.msg}</span>${ub(cv)}</div></div></div>`;
    return `${statusBar()}
    <div class="i-nav">${me()}<div class="acts">${ph('pencil-simple-line', 23)}</div></div>
    <div class="scroll">
      <div class="i-lt">Inbox</div>
      ${search('Search conversations')}
      <div class="gl"><span>Waiting for a reply · ${un.length}</span><a>Take next</a></div><div class="grp">${un.map(r).join('')}</div>
      <div class="gl"><span>Assigned to you · ${mine.length}</span></div><div class="grp">${mine.map(r).join('')}</div>
      <div class="gl"><span>Your teams · ${rest.length}</span></div><div class="grp">${rest.map(r).join('')}</div>
      <div style="height:110px"></div>
    </div>
    ${iTabbar()}${home()}`;
  };

  const v6 = () => `${statusBar()}
    <div class="i-nav">${me()}<span class="i-title">Inbox</span><div class="acts">${ph('funnel-simple', 22)}${ph('pencil-simple-line', 23)}</div></div>
    ${search('Search')}${chips()}
    <div class="legend"><span><i style="background:#F5A524"></i>Unassigned</span><span><i style="background:#34C759"></i>Open</span><span><i style="background:#D1D1D6"></i>Closed</span></div>
    <div class="scroll"><div class="list">${convos.map(cv => `
      <div class="row st-${cv.st}" ${tap}><span class="rail"></span>${ava(cv, 34, 14)}
        <div class="rm"><div class="r1"><span class="nm" dir="auto">${cv.n}</span>${meta(cv)}</div><span class="pv" dir="auto">${pre(cv)}${cv.msg}</span></div>
        <div class="end"><span class="tm">${cv.t}</span>${cv.un ? ub(cv) : opt(cv) || '<span style="height:20px"></span>'}</div></div>`).join('')}</div></div>
    ${iTabbar()}${home()}`;

  // ---------- Android (Material 3) variants ----------
  const a1 = () => `${aSb()}
    <div class="a-top"><span class="a-ib">${me()}</span><h1>Inbox</h1><span class="a-ib">${ph('magnifying-glass', 24)}</span><span class="a-ib">${ph('dots-three-outline', 22)}</span></div>
    ${chips()}
    <div class="scroll"><div class="list">${convos.map(cv => `
      <div class="row ${cv.un ? 'is-unread' : ''}" ${tap}>${ava(cv, 44, 17, 'var(--surface)')}
        <div class="rm"><div class="r1"><span class="nm" dir="auto">${cv.n}</span>${opt(cv)}<span class="tm">${cv.t}</span></div>
          <div class="r2"><span class="pv" dir="auto">${pre(cv)}${cv.msg}</span>${ub(cv)}</div>
          <div>${meta(cv)}</div></div></div>`).join('')}</div></div>
    <div class="a-fab" ${tap}>${ph('pencil-simple-line', 22)}New chat</div>
    ${aNav()}<div class="a-gest"></div>`;

  const a2 = () => `${aSb()}
    <div class="a-top"><span class="a-ib">${ph('list', 24)}</span><h1>Farabi Social</h1><span class="a-ib">${ph('magnifying-glass', 24)}</span></div>
    <div class="a-tabs hs"><span class="f on">All <b>30</b></span><span class="f">Mine <b>12</b></span><span class="f">Unassigned <b>53</b></span><span class="f">WhatsApp</span><span class="f">Instagram</span><span class="f">Web chat</span><span class="f">Messenger</span></div>
    <div class="scroll"><div class="list">${convos.map(cv => `
      <div class="row" ${tap}>${ava(cv, 46, 17, 'var(--surface)')}
        <div class="rm"><div class="r1"><span class="nm" dir="auto">${cv.n}</span>${opt(cv)}<span class="tm">${cv.you ? ph('checks', 14) : ''}</span><span class="tm">${cv.t}</span></div>
          <div class="r2"><span class="pv" dir="auto">${pre(cv)}${cv.msg}</span>${ub(cv)}</div>
          <div>${meta(cv)}</div></div></div>`).join('')}</div></div>
    <div class="a-fab round" ${tap}>${ph('pencil-simple-line', 24)}</div>
    ${aNav()}<div class="a-gest"></div>`;

  const a3 = () => `${aSb()}
    <div class="a-search">${ph('magnifying-glass', 22)}<span>Search conversations</span>${me()}</div>
    ${chips()}
    <div class="scroll"><div class="list">${convos.map(cv => `
      <div class="card" ${tap}>
        <div class="ct">${ava(cv, 40, 16, 'var(--sc)')}<div class="who"><span class="nm" dir="auto">${cv.n}</span>${meta(cv)}</div><span class="tm">${cv.t}</span></div>
        <span class="pv" dir="auto">${pre(cv)}${cv.msg}</span>
        <div class="cb">${status(cv)}${opt(cv)}${ub(cv)}</div>
      </div>`).join('')}</div></div>
    <div class="a-fab" ${tap}>${ph('chats-circle', 22)}Start chat</div>
    ${aNav()}<div class="a-gest"></div>`;

  // ---------- registry ----------
  const V = [
    { id: 'ios-1', os: 'ios', cls: 'v1', name: 'Plain rows', ref: 'Signal', fn: v1,
      d: 'The quietest option. No dividers, generous spacing, small centred title. Channel and team filters sit in one sideways-scrolling row of chips.',
      b: ['Avatar 44 px, name 15 px', 'Assignee on a small third line', 'Unread count on the right'] },
    { id: 'ios-2', os: 'ios', cls: 'v2', name: 'Folder tabs', ref: 'Telegram', fn: v2,
      d: 'Folder tabs under the search (All, Mine, Unassigned and each channel) that scroll sideways. Rows are compact, with hairline dividers, read ticks and a pinned chat on top.',
      b: ['Channel icon beside the name', '“You:” in brand red', 'Pinned row with a grey tint'] },
    { id: 'ios-3', os: 'ios', cls: 'v3', name: 'Pinned on top', ref: 'Apple Messages', fn: v3,
      d: 'Your assigned chats appear as large pinned avatars at the top, with a preview bubble when unread. Below, a red dot column marks unread chats and previews show two lines.',
      b: ['Large title with “53 waiting”', 'Unread dot column on the left', 'Chevron shows rows open'] },
    { id: 'ios-4', os: 'ios', cls: 'v4', name: 'Cards', ref: 'v0.3 + cards', fn: v4,
      d: 'Each conversation is a white card on grey, so status (Unassigned, Open, Closed) gets its own chip row. Easy to scan when chats need different actions.',
      b: ['Status chip per card', 'Assignee under the name', 'Slightly more space per chat'] },
    { id: 'ios-5', os: 'ios', cls: 'v5', name: 'Grouped by what needs you', ref: 'iOS Settings style', fn: v5,
      d: 'The list is split into sections: Waiting for a reply (with Take next), Assigned to you, and Your teams. No filters needed, because the order already answers “what now?”.',
      b: ['Inset grouped sections', 'Avatar 38 px', '“Take next” on the first section'] },
    { id: 'ios-6', os: 'ios', cls: 'v6', name: 'Compact with status rail', ref: 'Power-user list', fn: v6,
      d: 'The densest list: a 3 px coloured rail shows status (amber unassigned, green open, grey closed), with assignee inline next to the name. Fits the most chats per screen.',
      b: ['Avatar 34 px, name 14.5 px', 'Status rail + legend', 'Time and unread stacked on the right'] },
    { id: 'and-1', os: 'and', cls: 'a1', name: 'Material list', ref: 'Signal for Android', fn: a1,
      d: 'Material 3 list with a small top bar, filter chips that scroll, bold names for unread chats and an extended “New chat” button. Navigation bar with the pill indicator.',
      b: ['Unread rows in bold', 'Extended FAB', 'M3 navigation bar'] },
    { id: 'and-2', os: 'and', cls: 'a2', name: 'Tabs', ref: 'Telegram for Android', fn: a2,
      d: 'Scrollable Material tabs (All, Mine, Unassigned, channels) with counts, divided rows and a round compose button.',
      b: ['Tabs scroll sideways', 'Round FAB', 'Read ticks on your replies'] },
    { id: 'and-3', os: 'and', cls: 'a3', name: 'Search bar + cards', ref: 'Google Messages', fn: a3,
      d: 'A large rounded search bar holds your avatar, and conversations are soft tonal cards with status chips. The friendliest of the three.',
      b: ['Search bar with avatar', 'Tonal cards', '“Start chat” FAB'] },
    { id: 'chat-ios', os: 'ios', grp: 'chat', cls: 'v1', name: 'Conversation · iOS', ref: 'iMessage + Signal', fn: () => CHAT.html('ios'), chat: true,
      d: 'Redesigned conversation. Type a message and press Enter (or the send button): it goes sending → sent → delivered → read, then the customer shows “typing…” and replies. Translate shows English under every Arabic message. Type / for quick replies, or tap Suggest reply.',
      b: ['Bubbles grouped by sender, time and ticks inside', 'Bot messages look different from agent messages', 'Close / Reopen and private Note work', 'Header shows “typing…” live'] },
    { id: 'chat-and', os: 'and', grp: 'chat', cls: 'a1', name: 'Conversation · Android', ref: 'Google Messages', fn: () => CHAT.html('and'), chat: true,
      d: 'The same working conversation with Material 3 chrome: top app bar, tonal bubbles, pill text field and a squared send button.',
      b: ['Same typing, sending and translate behaviour', 'Material 3 shapes and colours'] },
  ];
  V.forEach(v => { v.grp = v.grp || v.os; });

  // ---------- viewer ----------
  const root = document.getElementById('lab');
  let cur = 0;
  const PHONE = () => window.matchMedia('(max-width: 600px)').matches;
  function render(i) {
    cur = i; const v = V[i];
    const isA = v.os === 'and';
    document.body.classList.toggle('m', PHONE());
    if (PHONE()) {
      // On a real phone: the design fills the screen; a small button switches designs
      root.innerHTML = `<div class="phone hx mfull ${isA ? 'and android' : ''} ${v.cls}"><div class="screen" id="scr">${v.fn()}</div></div>
        <button class="m-sw" data-msw>${i + 1}<span>/${V.length}</span></button>
        <div class="m-sheet hide" data-msheet><div class="m-scrim" data-mclose></div><div class="m-panel"><div class="m-grab"></div><b>Designs</b>
          ${V.map((x, j) => `<button class="m-opt ${j === i ? 'on' : ''}" data-i="${j}"><span>${j + 1}</span><div><b>${x.name}</b><small>${x.os === 'and' ? 'Android' : 'iOS'} · ${x.ref}</small></div></button>`).join('')}</div></div>`;
      history.replaceState(null, '', '#' + v.id);
      const scr = root.querySelector('#scr');
      if (v.chat) CHAT.init(scr, () => { const li = v.os === 'and' ? V.findIndex(x => x.id === 'and-1') : lastList; openList(scr, V[li]); });
      else lastList = i;
      return;
    }
    root.innerHTML = `
      <aside class="lab-nav">
        <div><div class="grp-h">${ph('chats-circle', 15)} iOS · 6 list designs</div>${V.map((x, j) => x.grp === 'ios' ? `<button class="${j === i ? 'on' : ''}" data-i="${j}"><b>${j + 1}. ${x.name}</b><small>Inspired by ${x.ref}</small></button>` : '').join('')}</div>
        <div><div class="grp-h">${ph('chats-circle', 15)} Android · Material 3</div>${V.map((x, j) => x.grp === 'and' ? `<button class="${j === i ? 'on' : ''}" data-i="${j}"><b>A${j - 5}. ${x.name}</b><small>Inspired by ${x.ref}</small></button>` : '').join('')}</div>
        <div><div class="grp-h">${ph('note', 15)} Conversation (redesigned)</div>${V.map((x, j) => x.grp === 'chat' ? `<button class="${j === i ? 'on' : ''}" data-i="${j}"><b>${x.name}</b><small>Type, send, translate, quick replies</small></button>` : '').join('')}</div>
      </aside>
      <div class="lab-stage">
        <button class="nav-arrow" data-step="-1">${ph('caret-right', 22).replace('class="ph"', 'class="ph" style="transform:scaleX(-1)"')}</button>
        <div class="phone hx ${isA ? 'and android' : ''} ${v.cls} big-phone2">${isA ? '<div class="punch"></div>' : '<div class="island"></div>'}<div class="screen" id="scr">${v.fn()}</div></div>
        <button class="nav-arrow" data-step="1">${ph('caret-right', 22)}</button>
      </div>
      <aside class="lab-notes">
        <span class="k">${isA ? 'Android' : 'iOS'} · ${i + 1} / ${V.length}</span>
        <h2>${v.name}</h2>
        <div class="ref">${ph('sparkle', 20)}<div><b>Inspired by ${v.ref}</b><small>Pattern only, in Farabi’s own style</small></div></div>
        <p>${v.d}</p>
        <div class="sub">Details</div><ul>${v.b.map(x => `<li>${x}</li>`).join('')}</ul>
      </aside>`;
    history.replaceState(null, '', '#' + v.id);
    const scr = root.querySelector('#scr');
    if (v.chat) { CHAT.init(scr, () => { const li = v.os === 'and' ? V.findIndex(x => x.id === 'and-1') : lastList; openList(scr, V[li]); }); }
    else lastList = i;
  }
  let lastList = 0;
  function openList(scr, lv) { scr.className = 'screen pop-in'; scr.innerHTML = lv.fn(); }
  function openChat(scr, os, back) { scr.className = 'screen push-in'; scr.innerHTML = CHAT.html(os); CHAT.init(scr, back); }
  const toast = (msg) => {
    const scr = root.querySelector('#scr'); scr.querySelectorAll('.lab-toast').forEach(t => t.remove());
    const t = document.createElement('div'); t.className = 'lab-toast'; t.textContent = msg; scr.appendChild(t);
    setTimeout(() => t.classList.add('out'), 1500); setTimeout(() => t.remove(), 1850);
  };
  root.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-msw]')) { root.querySelector('[data-msheet]').classList.remove('hide'); return; }
    if (t.closest('[data-mclose]')) { root.querySelector('[data-msheet]').classList.add('hide'); return; }
    const n = t.closest('[data-i]'); if (n) return render(+n.dataset.i);
    const st = t.closest('[data-step]'); if (st) return render((cur + +st.dataset.step + V.length) % V.length);
    const hs = t.closest('.hs'); if (hs && hs.dataset.dragged) return;
    if (t.closest('.chat')) return;
    const chip = t.closest('.chips .chip, .folders .f, .a-tabs .f');
    if (chip) { [...chip.parentElement.children].forEach(c => c.classList.toggle('on', c === chip)); chip.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' }); return; }
    const tab = t.closest('.i-tab, .a-tab');
    if (tab) {
      [...tab.parentElement.children].forEach(c => {
        const on = c === tab; c.classList.toggle('on', on);
        const holder = c.querySelector('.ind') || c; const svg = holder.querySelector('.ph');
        const size = svg.getAttribute('width'); svg.outerHTML = ph(c.dataset.ic, +size, on);
      });
      if (tab !== tab.parentElement.children[0]) toast(`${tab.textContent.replace(/\d+/g, '').trim()} comes in the next step`);
      return;
    }
    if (t.closest('[data-row]')) {
      const v = V[cur]; const scr = root.querySelector('#scr');
      openChat(scr, v.os, () => openList(scr, v));
    }
  });
  // drag-to-scroll + wheel → horizontal on chip rows (desktop); touch scrolls natively
  let drag = null;
  root.addEventListener('mousedown', e => { const h = e.target.closest('.hs'); if (h) { drag = { h, x: e.clientX, l: h.scrollLeft, moved: false }; h.style.scrollSnapType = 'none'; } });
  window.addEventListener('mousemove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 4) drag.moved = true; drag.h.scrollLeft = drag.l - dx; });
  window.addEventListener('mouseup', () => { if (!drag) return; const h = drag.h; if (drag.moved) { h.dataset.dragged = '1'; setTimeout(() => delete h.dataset.dragged, 40); } setTimeout(() => { h.style.scrollSnapType = ''; }, 50); drag = null; });
  root.addEventListener('wheel', e => { const h = e.target.closest('.hs'); if (h && h.scrollWidth > h.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { h.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); render((cur + 1) % V.length); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); render((cur + V.length - 1) % V.length); }
  });
  const h = location.hash.slice(1); const idx = V.findIndex(v => v.id === h);
  render(idx >= 0 ? idx : 0);
  let wasPhone = PHONE(); window.addEventListener('resize', () => { if (PHONE() !== wasPhone) { wasPhone = PHONE(); render(cur); } });
})();
