/* Farabi Social v0.5 engine, extended in v0.7 (iOS): Inbox (v0.3 top + Signal-style plain rows), Conversation (chat-lab), Contacts, Contact.
   Works as a desktop showcase (#lab) or full screen on a phone / in the APK (#app). */
(() => {
  // ---------- helpers ----------
  const ava = (p, s = 44, b = 17) => { const f = window.AVFACE && AVFACE(p.n, s); return `<div class="ava ${f ? 'av-' + f.k : ''}" style="--s:${s}px;--b:${b}px;background:${f ? f.bg : AV[p.av]}">${f ? f.h : `<span>${p.i}</span>`}<span class="chb" style="background:${CH[p.c].color}">${CH[p.c].svg}</span></div>`; };
  const chb = c => `<span class="chb" style="background:${CH[c].color}">${CH[c].svg}</span>`;
  const meta = cv => cv.st === 'unassigned'
    ? `<span class="meta warn">${ph('users-three', 13)}Unassigned · <span dir="auto">${cv.to}</span></span>`
    : `<span class="meta">${ph('user-circle', 13)}<span dir="auto">${cv.to}</span></span>`;
  const me = () => `<div class="me" data-open="settings">S<i class="${(window.ST7 || {}).status || 'online'}"></i></div>`;
  const S = { seg: 'all', ch: 'all', cseg: 'all', cch: 'all' };

  // ---------- floating tab bar ----------
  const TABS = [['inbox', 'chats-circle', 'Inbox', 53], ['contacts', 'users-three', 'Contacts'], ['campaigns', 'megaphone-simple', 'Campaigns'], ['automations', 'sparkle', 'Automations'], ['insights', 'chart-line-up', 'Insights']];
  const OLD5 = ['inbox', 'contacts', 'campaigns', 'automations', 'insights']; // screens still pass the old 5-tab index
  const tabbar = x => { const id = typeof x === 'number' ? OLD5[x] : x, a = Math.max(0, TABS.findIndex(t => t[0] === id)); return `<nav class="tb5" style="--i:${a}"><span class="tb5-ind"></span>${TABS.map(([id, icn, l, b], i) =>
    `<button class="tb5-t ${i === a ? 'on' : ''}" data-tab5="${id}">${ph(icn, 24, i === a)}${b ? `<b dir="ltr">${b}</b>` : ''}<span>${l}</span></button>`).join('')}</nav>`; };

  window.APP_TABBAR = (...x) => tabbar(...x);

  // ---------- INBOX ----------
  const inboxRows = () => {
    let list = convos;
    if (S.seg === 'mine') list = list.filter(c => c.to === 'ساره زيد');
    if (S.seg === 'un') list = list.filter(c => c.st === 'unassigned');
    if (S.ch !== 'all') list = list.filter(c => c.c === S.ch);
    if (!list.length) return `<div class="empty5">${ph('chats-circle', 30)}<b>No conversations here</b><small>Try another channel or tab</small></div>`;
    return list.map(cv => `
      <div class="row" data-open="chat">${ava(cv, 44, 17)}
        <div class="rm"><div class="r1"><span class="nm" dir="auto">${cv.n}</span>${cv.opt ? '<span class="opt">Opted out</span>' : ''}<span class="tm">${cv.t}</span></div>
          <div class="r2"><span class="pv" dir="auto">${cv.you ? '<em>You:</em> ' : ''}${cv.msg}</span>${cv.un ? `<i class="ub">${cv.un}</i>` : ''}</div>
          <div class="r3">${meta(cv)}</div></div></div>`).join('');
  };
  const inbox = () => `${statusBar()}
    <div class="i-nav">${me()}<div class="acts"><button data-sheet="markread">${ph('checks', 24)}</button><button data-open="compose">${ph('pencil-simple-line', 23)}</button></div></div>
    <div class="scroll">
      <div class="lt5"><h1>Inbox</h1><button class="scope5" data-sheet="scope">${(window.ST7 || {}).scopeL || 'All teams'} ${ph('caret-down', 14)}</button></div>
      <div class="i-search" data-open="search">${ph('magnifying-glass', 17)}<span>Search name, phone or message</span><button class="isf" data-sheet="ifilter" aria-label="Filter">${ph('sliders-horizontal', 18)}</button></div>
      <div class="seg5" data-seg="seg">
        <button data-v="all" class="${S.seg === 'all' ? 'on' : ''}">All <b>960</b></button>
        <button data-v="mine" class="${S.seg === 'mine' ? 'on' : ''}">Mine <b>12</b></button>
        <button data-v="un" class="${S.seg === 'un' ? 'on' : ''}">Unassigned <b>53</b></button>
      </div>
      <div class="hs chips" data-chips="ch">
        <span class="chip ${S.ch === 'all' ? 'on' : ''}" data-v="all">All channels</span>
        <span class="chip ${S.ch === 'wa' ? 'on' : ''}" data-v="wa">${chb('wa')}WhatsApp</span>
        <span class="chip ${S.ch === 'ig' ? 'on' : ''}" data-v="ig">${chb('ig')}Instagram</span>
        <span class="chip ${S.ch === 'web' ? 'on' : ''}" data-v="web">${chb('web')}Web chat</span>
        <span class="chip ${S.ch === 'fb' ? 'on' : ''}" data-v="fb">${chb('fb')}Messenger</span>
      </div>
      <div class="list v1" data-list="inbox">${inboxRows()}</div>
    </div>
    ${tabbar(0)}<div class="home-ind"></div>`;

  // ---------- CONTACTS ----------
  const PEOPLE = [
    { n: 'Asma 🕊️', i: 'A', c: 'wa', av: 6, id: '+966 56 418 ••••', m: 2, t: '11h' },
    { n: 'Customer', i: '·', c: 'wa', av: 1, id: '+966 55 490 ••••', m: 3, t: '2h' },
    { n: 'Inspiringgg', i: 'L', c: 'ig', av: 0, id: '@inspiringgg', m: 20, t: '1h', recent: true },
    { n: 'Joory', i: 'J', c: 'ig', av: 4, id: '@joory', m: 2, t: '5h', recent: true },
    { n: 'Shorouq1', i: 'S', c: 'ig', av: 3, id: '@shorouq1', m: 38, t: '5h', opt: true },
    { n: 'sara23xl', i: 'S', c: 'ig', av: 1, id: '@sara23xl', m: 6, t: '17h' },
    { n: 'نسرين مهند الشريف', i: 'نم', c: 'wa', av: 2, id: '+966 53 751 ••••', m: 11, t: '3h', recent: true, k: 'ن' },
    { n: '+966 55 26• ••••', i: 'ء', c: 'wa', av: 5, id: 'No name saved', m: 11, t: '11h', k: '#' },
    { n: 'Abdullah Alharbi', i: 'AA', c: 'wa', av: 2, id: '+966 50 221 ••••', m: 7, t: '1d' },
    { n: 'Bader Alotaibi', i: 'BA', c: 'wa', av: 6, id: '+966 54 880 ••••', m: 4, t: '2d' },
    { n: 'Dana', i: 'D', c: 'ig', av: 3, id: '@dana.k', m: 9, t: '4h', recent: true },
    { n: 'Fahad Alqahtani', i: 'FA', c: 'wa', av: 0, id: '+966 55 318 ••••', m: 15, t: '6h', recent: true },
    { n: 'Ghada', i: 'G', c: 'fb', av: 7, id: 'Ghada Alanazi', m: 3, t: '3d' },
    { n: 'Hessa', i: 'H', c: 'ig', av: 4, id: '@hessa.m', m: 5, t: '1d' },
    { n: 'Khalid Almutairi', i: 'KA', c: 'web', av: 1, id: 'khalid.m@gmail.com', m: 2, t: '8h' },
    { n: 'Lama', i: 'L', c: 'ig', av: 5, id: '@lama_s', m: 12, t: '2h', recent: true },
    { n: 'Majed', i: 'M', c: 'wa', av: 6, id: '+966 56 741 ••••', m: 6, t: '5d' },
    { n: 'Nouf Alshammari', i: 'NA', c: 'web', av: 2, id: 'nouf.sh@outlook.com', m: 4, t: '1d' },
    { n: 'Omar', i: 'O', c: 'fb', av: 0, id: 'Omar Farouk', m: 1, t: '1w' },
    { n: 'Reem Alshehri', i: 'RA', c: 'wa', av: 3, id: '+966 53 902 ••••', m: 18, t: '7h', recent: true },
    { n: 'Turki', i: 'T', c: 'wa', av: 7, id: '+966 50 667 ••••', m: 2, t: '2w' },
    { n: 'Waleed Alzahrani', i: 'WA', c: 'web', av: 4, id: 'waleed.z@gmail.com', m: 3, t: '3d' },
    { n: 'Yara', i: 'Y', c: 'ig', av: 1, id: '@yara.dental', m: 8, t: '9h' },
    { n: 'Ziyad', i: 'Z', c: 'fb', av: 5, id: 'Ziyad Alsubaie', m: 2, t: '6d' },
    { n: 'عبدالرحمن الدوسري', i: 'عد', c: 'wa', av: 0, id: '+966 55 774 ••••', m: 5, t: '1d', k: 'ع' },
    { n: 'منيرة العتيبي', i: 'من', c: 'wa', av: 7, id: '+966 54 119 ••••', m: 9, t: '4h', recent: true, k: 'م' },
  ];
  const azKeys = () => [...new Set(PEOPLE.map(p => p.k || p.n[0].toUpperCase()))].sort((a, b) => (a === '#') - (b === '#') || (/[a-z]/i.test(b) - /[a-z]/i.test(a)) || a.localeCompare(b, 'ar'));
  const contactRows = () => {
    let list = PEOPLE;
    if (S.cseg === 'recent') list = list.filter(p => p.recent);
    if (S.cseg === 'opt') list = list.filter(p => p.opt);
    if (S.cch !== 'all') list = list.filter(p => p.c === S.cch);
    if (!list.length) return `<div class="empty5">${ph('users-three', 30)}<b>No contacts here</b><small>Try another channel or tab</small></div>`;
    const groups = {}; list.forEach(p => { const k = p.k || p.n[0].toUpperCase(); (groups[k] ||= []).push(p); });
    const order = azKeys(); return Object.keys(groups).sort((a, b) => order.indexOf(a) - order.indexOf(b)).map(k => `<div class="lh5" id="L-${k}">${k}</div>${groups[k].map(p => `
      <div class="row" data-open="contact">${ava(p, 40, 15)}
        <div class="rm"><div class="r1"><span class="nm" dir="auto">${p.n}</span>${p.opt ? '<span class="opt">Opted out</span>' : ''}<span class="tm">${p.t}</span></div>
          <div class="r2"><span class="pv">${CH[p.c].name} · <span dir="ltr">${p.id}</span></span></div></div></div>`).join('')}`).join('');
  };
  const contacts = () => `${statusBar()}
    <div class="i-nav">${me()}<div class="acts"><button data-open="import">${ph('upload-simple', 22)}</button><button data-open="addcontact">${ph('user-plus', 23)}</button></div></div>
    <div class="scroll">
      <div class="lt5"><h1>Contacts</h1><button class="scope5" data-sheet="csort">1,027 people · ${(window.ST7 || {}).csort || 'Last active'} ${ph('caret-down', 14)}</button></div>
      <div class="i-search" data-open="search">${ph('magnifying-glass', 17)}<span>Search name, phone or email</span><button class="isf" data-sheet="cexport" aria-label="Export">${ph('download-simple', 18)}</button></div>
      <div class="seg5" data-seg="cseg">
        <button data-v="all" class="${S.cseg === 'all' ? 'on' : ''}">All <b>1,027</b></button>
        <button data-v="recent" class="${S.cseg === 'recent' ? 'on' : ''}">Active today</button>
        <button data-v="opt" class="${S.cseg === 'opt' ? 'on' : ''}">Opted out <b>1</b></button>
      </div>
      <div class="hs chips" data-chips="cch">
        <span class="chip ${S.cch === 'all' ? 'on' : ''}" data-v="all">All channels</span>
        <span class="chip ${S.cch === 'wa' ? 'on' : ''}" data-v="wa">${chb('wa')}WhatsApp <b>128</b></span>
        <span class="chip ${S.cch === 'ig' ? 'on' : ''}" data-v="ig">${chb('ig')}Instagram <b>379</b></span>
        <span class="chip ${S.cch === 'web' ? 'on' : ''}" data-v="web">${chb('web')}Web chat <b>506</b></span>
        <span class="chip ${S.cch === 'fb' ? 'on' : ''}" data-v="fb">${chb('fb')}Messenger <b>14</b></span>
      </div>
      <div class="list v1 contacts5" data-list="contacts">${contactRows()}</div>
    </div>
    <div class="az5" aria-label="Jump to letter">${(() => { const have = new Set(azKeys()); return (window.AZ13 ? AZ13.letters([...have]) : [...have]).map(k => `<span data-az2="${k}" class="${have.has(k) ? '' : 'dim'}">${k}</span>`).join(''); })()}</div>
    ${tabbar(1)}<div class="home-ind"></div>`;

  // ---------- CONTACT DETAIL ----------
  const contact = () => {
    const p = PEOPLE[2];
    const kv = (k, v, extra = '') => `<div class="kv5"><span class="k">${k}</span><span class="v">${v}</span>${extra}</div>`;
    return `${statusBar()}
    <div class="c5-nav"><button class="c-back" data-back>${ph('caret-left', 24)}Contacts</button><button class="edit5" data-open="editcontact">Edit</button></div>
    <div class="scroll c5">
      <div class="c5-hero">${ava(p, 88, 28)}<h2>${p.n}</h2><p>${chb(p.c)} Instagram · <span dir="ltr">${p.id}</span></p><span class="c5-since">Customer since Oct 2026 · Messaged you first</span></div>
      <div class="c5-acts">
        <button data-open="chat"><span>${ph('chat-circle-text', 22, true)}</span>Message</button>
        <button data-sheet="tags"><span>${ph('tag', 22)}</span>Tag</button>
        <button data-sheet="note"><span>${ph('note-pencil', 22)}</span>Note</button>
        <button data-open="builder"><span>${ph('megaphone-simple', 22)}</span>Broadcast</button>
      </div>
      <div class="g5-l">Recent conversation</div>
      <div class="g5"><div class="row c5-conv" data-open="chat">${ava(p, 36, 14)}<div class="rm"><div class="r1"><span class="nm">Open · Support</span><span class="tm">19:20</span></div><div class="r2"><span class="pv" dir="auto"><em>You:</em> الطبيب يفيدك بالفرق، اي فرع ومتى يناسبك موعد؟</span></div></div>${ph('caret-right', 14)}</div></div>
      <div class="g5-l">Details</div>
      <div class="g5">
        ${kv('Account ID', '<span dir="ltr" class="tnum">1658874792507604</span>', `<button class="cp5" data-toast="Copied">${ph('copy', 16)}</button>`)}
        ${kv('Messages', '<span class="tnum">20</span>')}
        ${kv('Last active', '<span class="tnum">Today, 19:19</span>')}
        ${kv('Added', '<span class="tnum">25 Oct 2026</span>')}
        ${kv('Source', 'Messaged you first')}
      </div>
      <div class="g5-l">Broadcasts</div>
      <div class="g5"><div class="kv5"><span class="k">Receives broadcasts</span><span class="toggle on" data-tog><i></i></span></div></div>
      <div class="g5-foot">Only contacts who agreed get WhatsApp campaigns.</div>
      <div class="g5-l">Tags & notes</div>
      <div class="g5"><div class="tags5"><span>Veneers</span><span>Price enquiry</span><button data-sheet="tags">${ph('plus', 13)} Add</button></div>
        <div class="note5" dir="rtl">مهتم بالفينير والايماكس، يحتاج استشارة طبيب</div></div>
      <div class="g5"><button class="del5" data-sheet="delcontact">${ph('trash', 18)} Delete contact</button></div>
      <div style="height:40px"></div>
    </div><div class="home-ind"></div>`;
  };

  // ---------- engine ----------
  const SCREENS = {
    inbox: { t: 'Inbox', fn: inbox, d: 'The v0.3 top section kept as it was: large title, team picker, search, then Mine / Unassigned / All on their own row and channel chips below that scroll sideways. The list uses the Signal-style plain rows. Mine / Unassigned / All and the channel chips really filter the list.' },
    chat: { t: 'Conversation', fn: () => CHAT.html('ios'), d: 'The approved conversation: type and send (sending → read), “typing…” and a reply, Translate, / quick replies, Suggest reply, Note, Close / Reopen.' },
    contacts: { t: 'Contacts', fn: contacts, d: 'Same structure as the inbox: large title with count and sort, search, All / Active today / Opted out, channel chips with counts, then plain rows grouped A–Z with a letter index on the right.' },
    contact: { t: 'Contact', fn: contact, d: 'iOS contact card: big avatar, four quick actions (Message opens the conversation), the recent conversation, details, broadcast consent, tags and notes.' },
  };
  Object.assign(SCREENS, window.EXTRA || {});
  const ORDER = (window.ORDER7 || ['inbox', 'chat', 'contacts', 'contact', 'campaigns', 'campaign', 'builder', 'automations', 'agent', 'insights']).filter(k => SCREENS[k]);
  const PARENT = Object.assign({ chat: 'inbox', contact: 'contacts', campaign: 'campaigns', builder: 'campaigns', agent: 'automations' }, window.PARENT7 || {});
  const chain = id => PARENT[id] ? [...chain(PARENT[id]), id] : [id];
  const GROUP = window.GROUP7 || {};
  let ctrl = null;
  const mount = document.getElementById('lab5');
  const FULL = document.body.classList.contains('full') || window.matchMedia('(max-width: 600px)').matches;
  let cur = 'inbox', stack = ['inbox'];

  const sb = new URLSearchParams(location.search).get('sb'); if (sb) document.documentElement.style.setProperty('--sb', sb + 'px');
  try { window.Native && window.Native.setLight(true); } catch (e) {}

  // Keep the app exactly as tall as the visible area (above the keyboard) and never let the page pan
  function fit() {
    const vv = window.visualViewport; const h = vv ? vv.height : window.innerHeight;
    document.documentElement.style.setProperty('--app-h', Math.round(h) + 'px');
    if (window.scrollY || document.documentElement.scrollTop) window.scrollTo(0, 0);
    const th = mount.querySelector('.c-thread'); if (th && document.activeElement && document.activeElement.tagName === 'TEXTAREA') th.scrollTop = th.scrollHeight;
  }
  function shell() {
    if (FULL) {
      document.body.classList.add('full'); mount.innerHTML = `<div class="phone hx mfull"><div class="screen" id="scr"></div></div>`;
      fit(); if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); }
      window.addEventListener('resize', fit); window.addEventListener('scroll', () => window.scrollTo(0, 0));
      return;
    }
    mount.innerHTML = `
      <aside class="lab-nav"><div><div class="grp-h">${ph('chats-circle', 15)} Farabi Social · v${(window.APP_VERSION || {}).name} full app</div>
        ${ORDER.map(k => `${GROUP[k] ? `<div class="grp7">${GROUP[k]}</div>` : ''}<button data-jump="${k}" class="${PARENT[k] ? 'subj' : ''}"><b>${SCREENS[k].t}</b><small>${PARENT[k] ? 'From ' + SCREENS[PARENT[k]].t : k === 'settings' ? 'From your avatar' : 'Tab'}</small></button>`).join('')}
        <a class="lab-more" href="explore.html">${ph('sparkle', 14)} Earlier list explorations</a></div></aside>
      <div class="lab-stage"><div class="phone hx big-phone2"><div class="island"></div><div class="screen" id="scr"></div></div></div>
      <aside class="lab-notes"><span class="k">Screen</span><h2 id="nt"></h2><p id="nd"></p><p class="sub">Everything inside the phone is tappable: tabs, rows, filters, back.</p></aside>`;
  }
  function show(id, anim = '') {
    cur = id; const scr = mount.querySelector('#scr');
    if (ctrl) ctrl.abort(); ctrl = new AbortController();
    scr.className = `screen ${anim}`; scr.innerHTML = SCREENS[id].fn(); scr.scrollTop = 0;
    { const nv = scr.querySelector('.i-nav'), lt = scr.querySelector('.scroll > .lt5'); if (nv && lt) { const h = lt.querySelector('h1'); if (h) h.classList.add('nt10'); lt.classList.add('in10'); nv.prepend(lt); } }
    try { if (window.clarity) { clarity('set', 'screen', id); clarity('set', 'language', (window.I18N && I18N.lang) || 'en'); } } catch (e) {}
    if (id === 'chat') CHAT.init(scr, goBack);
    if (SCREENS[id].init) SCREENS[id].init(scr, ctrl.signal);
    if (!FULL) { mount.querySelectorAll('[data-jump]').forEach(b => b.classList.toggle('on', b.dataset.jump === id)); mount.querySelector('#nt').textContent = SCREENS[id].t; mount.querySelector('#nd').textContent = SCREENS[id].d; }
    history.replaceState(null, '', '#' + id);
  }
  function open(id) { history.pushState(null, '', '#' + id); pushed++; stack.push(id); show(id, 'push-in'); }
  function goBack() { if (pushed > 0) history.back(); else back(); }
  function root(id) { if (window.SHEET) SHEET.drop(); stack = [id]; show(id, 'fade-in'); }
  function replace(id) { stack[stack.length - 1] = id; show(id, 'fade-in'); }
  function openFromSheet(id) { history.replaceState(null, '', '#' + id); pushed++; stack.push(id); show(id, 'push-in'); }
  window.APP = { open: id => open(id), goBack: () => goBack(), replace, root, openFromSheet, show: id => show(id) };
  // Back: pop the stack; on a screen opened directly (after a reload or a tab switch) go up to its parent, or to Inbox
  const ROOTS = ['inbox', 'contacts', 'campaigns', 'automations', 'insights', 'login'];
  function back() {
    if (stack.length > 1) { stack.pop(); return show(stack[stack.length - 1], 'pop-in'); }
    if (ROOTS.includes(cur)) return;
    const up = PARENT[cur] && SCREENS[PARENT[cur]] ? PARENT[cur] : 'inbox'; stack = chain(up); show(up, 'pop-in');
  }
  const toast = window.APP_TOAST = msg => { const scr = mount.querySelector('#scr'); scr.querySelectorAll('.lab-toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'lab-toast'; t.textContent = msg; scr.appendChild(t); setTimeout(() => t.classList.add('out'), 1500); setTimeout(() => t.remove(), 1850); };

  mount.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('.chat')) return;                       // the conversation handles its own taps
    if (t.closest('[data-chan], [data-mode], [data-pick], [data-slide], [data-rng], [data-scrub], .sh7-wrap, [data-sheet], [data-sel] > *, [data-multi] > *, [data-tabs] > *, [data-fx], [data-save], [data-saveback], [data-repgo], [data-go-sheet]')) return;
    const j = t.closest('[data-jump]'); if (j) { const id = j.dataset.jump; if (window.SHEET) SHEET.drop(); stack = chain(id); return show(id); }
    const hs = t.closest('.hs'); if (hs && hs.dataset.dragged) return;
    const tab = t.closest('[data-tab5]');
    if (tab) {
      const id = tab.dataset.tab5;
      if (SCREENS[id]) {
        if (id === cur) { const sc = mount.querySelector('#scr .scroll'); if (sc) sc.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        const ob = tab.closest('.tb5'), from = ob ? +getComputedStyle(ob).getPropertyValue('--i') || 0 : 0;
        const order = TABS.map(x => x[0]), dir = order.indexOf(id) >= order.indexOf(cur) ? 'r' : 'l';
        stack = [id]; show(id, 'tab-in tab-' + dir);
        const nb = mount.querySelector('#scr .tb5'); if (nb) { const to = nb.style.getPropertyValue('--i'); nb.style.setProperty('--i', from); nb.offsetWidth; requestAnimationFrame(() => nb.style.setProperty('--i', to)); }
        return;
      }
      const bar = tab.closest('.tb5'); const idx = [...bar.querySelectorAll('.tb5-t')].indexOf(tab);
      bar.style.setProperty('--i', idx); bar.querySelectorAll('.tb5-t').forEach((b, i) => { b.classList.toggle('on', i === idx); b.querySelector('.ph').outerHTML = ph(TABS[i][1], 24, i === idx); });
      return toast(`${TABS[idx][2]} comes next`);
    }
    const sg = t.closest('[data-seg] > button');
    if (sg) { const key = sg.parentElement.dataset.seg; S[key] = sg.dataset.v; sg.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === sg)); refreshList(); return; }
    const ch = t.closest('[data-chips] > .chip');
    if (ch) { const key = ch.parentElement.dataset.chips; S[key] = ch.dataset.v; ch.parentElement.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b === ch)); ch.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' }); refreshList(); return; }
    const az = t.closest('[data-az]'); if (az) { const el = mount.querySelector(`#L-${CSS.escape(az.dataset.az)}`); if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    const tg = t.closest('[data-tog]'); if (tg) { tg.classList.toggle('on'); return; }
    const o = t.closest('[data-open]'); if (o) return open(o.dataset.open);
    if (t.closest('[data-back]')) return goBack();
    const ts = t.closest('[data-toast]'); if (ts) return toast(ts.dataset.toast);
  });
  function refreshList() {
    const l = mount.querySelector('[data-list]'); if (!l) return;
    l.innerHTML = l.dataset.list === 'inbox' ? inboxRows() : contactRows();
    l.classList.remove('swap'); void l.offsetWidth; l.classList.add('swap');
  }
  // drag + wheel for chip rows (desktop); touch scrolls natively
  let drag = null;
  mount.addEventListener('mousedown', e => { const h = e.target.closest('.hs'); if (h) { drag = { h, x: e.clientX, l: h.scrollLeft, moved: false }; h.style.scrollSnapType = 'none'; } });
  window.addEventListener('mousemove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 4) drag.moved = true; drag.h.scrollLeft = drag.l - dx; });
  window.addEventListener('mouseup', () => { if (!drag) return; const h = drag.h; if (drag.moved) { h.dataset.dragged = '1'; setTimeout(() => delete h.dataset.dragged, 40); } setTimeout(() => { h.style.scrollSnapType = ''; }, 50); drag = null; });
  mount.addEventListener('wheel', e => { const h = e.target.closest('.hs'); if (h && h.scrollWidth > h.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { h.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  // History: each push adds an entry, so Android Back and in-app back stay in step
  let pushed = 0;
  window.addEventListener('popstate', () => { if (window.SHEET && SHEET.onPop()) return; pushed = Math.max(0, pushed - 1); if (stack.length > 1 || !ROOTS.includes(cur)) back(); });

  shell();
  const h = location.hash.slice(1);
  if (SCREENS[h]) { stack = chain(h); show(h); } else show(SCREENS.login ? 'login' : 'inbox');
})();
