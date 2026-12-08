/* Farabi Social v0.7 (full app): every web screen and modal on mobile.
   Adds a bottom-sheet system (window.SHEET), ~35 screens and ~30 sheets on top of v0.5/v0.6.
   Load after app6.js and before app5.js. */
(() => {
  const E = window.EXTRA = window.EXTRA || {};
  const ST = window.ST7 = { scope: 'all', scopeL: 'All teams', istat: 'all', unread: false, csort: 'Last active', team: 'Support', agent: 'ساره زيد', status: 'online', range: '30', tags: ['Veneers', 'Price enquiry'], wcColor: '#B4232A', wcGreet: 'مرحباً 👋 كيف نقدر نساعدك؟', wcPos: 'right', emails: ['monaalbalawi3@farabiclinics.com', 'ahmed@farabiclinics.com'], sendAt: '08:00' };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const chb = c => `<span class="chb" style="background:${CH[c].color}">${CH[c].svg}</span>`;
  const av = (i, bg, s = 40, b = 15) => `<div class="ava" style="--s:${s}px;--b:${b}px;background:${bg}"><span>${i}</span></div>`;
  const avc = (p, s = 40, b = 15) => { const f = window.AVFACE && AVFACE(p.n, s); return `<div class="ava ${f ? 'av-' + f.k : ''}" style="--s:${s}px;--b:${b}px;background:${f ? f.bg : AV[p.av]}">${f ? f.h : `<span>${p.i}</span>`}${p.c ? `<span class="chb" style="background:${CH[p.c].color}">${CH[p.c].svg}</span>` : ''}</div>` };
  const avu = (u, s = 40, b = 15) => { const f = window.AVFACE && AVFACE(u.n, s); return f ? `<div class="ava av-${f.k}" style="--s:${s}px;--b:${b}px;background:${f.bg}">${f.h}</div>` : av(u.i, u.bg, s, b); };
  const me = () => `<div class="me" data-open="settings">S<i></i></div>`;
  const toast = m => window.APP_TOAST && APP_TOAST(m);
  const tb = i => window.APP_TABBAR(i);

  // ---------- data ----------
  const TEAMS = [['Support', 5, 'phone', '#2F8F7E', 3], ['Call Canter', 4, 'headset', '#C07A2A', 2], ['Farabi Medical Branches', 122, 'buildings', '#4F5BD5', 4]];
  const USERS = [
    { n: 'ساره زيد', i: 'س', bg: '#2F8F7E', e: 'sara.zaid@farabiclinics.com', r: 'Agent', tm: 'Support', on: 'online', open: 12, me: true },
    { n: 'Mubashir Khan', i: 'MK', bg: '#4F5BD5', e: 'mubashirkhandev@gmail.com', r: 'Admin', tm: 'All teams', on: 'online', open: 0 },
    { n: 'Mona Albalawi', i: 'MA', bg: '#7C4DCC', e: 'monaalbalawi3@farabiclinics.com', r: 'Supervisor', tm: 'Call Canter', on: 'busy', open: 4 },
    { n: 'Ahmed Alharbi', i: 'AA', bg: '#C07A2A', e: 'ahmed@farabiclinics.com', r: 'Agent', tm: 'Farabi Medical Branches', on: 'offline', open: 7 },
    { n: 'Noura Alqahtani', i: 'NQ', bg: '#2F6FA8', e: 'noura@farabiclinics.com', r: 'Agent', tm: 'Support', on: 'online', open: 3 },
  ];
  const TOPICS = [['Veneers', '#B4232A', 41], ['Price enquiry', '#C07A2A', 88], ['Booking', '#2F8F7E', 126], ['Implants', '#4F5BD5', 23], ['Whitening', '#2E8BF0', 17], ['Complaint', '#7C4DCC', 6], ['Follow-up', '#3B7D58', 32], ['VIP', '#17131A', 4]];
  const TPLS = [
    { k: 'hello_world', cat: 'Utility', lang: 'English', st: 'Approved', h: 'Hello World', b: 'Welcome and congratulations!! This message demonstrates your ability to send a WhatsApp message notification.', used: 3 },
    { k: 'app_remainder', cat: 'Utility', lang: 'Arabic', st: 'Approved', b: 'مرحباً {{1}}، نذكّرك بموعدك في عيادات الفارابي يوم {{2}}. للتأكيد ردّ بـ "نعم".', used: 1, rtl: true },
    { k: 'booking_confirm', cat: 'Utility', lang: 'Arabic', st: 'Pending', b: 'تم تأكيد حجزك يا {{1}} في فرع {{2}} الساعة {{3}}. نتطلع لرؤيتك 🌿', used: 0, rtl: true },
    { k: 'whitening_offer', cat: 'Marketing', lang: 'Arabic', st: 'Rejected', b: 'خصم 30% على تبييض الأسنان هذا الأسبوع فقط! احجز الآن.', used: 0, rtl: true, why: 'Meta flagged the discount wording. Edit and resubmit.' },
  ];
  const QRS = [['wait', 'الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء', 214], ['welcome', 'مرحباً بكم في عيادات الفارابي الطبية، سعداء بتواصلنا معكم.', 133], ['prices', 'الفينير 1000 للسن والايماكس 1500 ريال للسن', 61], ['branch', 'اي فرع ومتى يناسبك موعد؟', 58], ['doctor', 'الطبيب يفيدك بالفرق', 22]];
  const RULES = [['Emergency words → tell them to call 997 at once, then hand off', true], ['Never repeat a patient’s ID (iqama) number in full', true], ['Never make up prices, hours, branches or doctors', true], ['Change or cancel bookings only through the booking rules', true], ['One short question at a time', true]];
  const KB = [['Prices', 'كم سعر الفينير؟', 'الفينير 1000 ريال للسن والايماكس 1500 ريال للسن.'], ['Prices', 'كم سعر التبييض؟', 'تبييض الأسنان بالليزر 1200 ريال للجلسة.'], ['Branches', 'وين فروعكم؟', 'العليا، الملقا، والنسيم في الرياض.'], ['Hours', 'متى تفتحون؟', 'السبت إلى الخميس من 9 صباحاً إلى 9 مساءً. الجمعة مغلق.'], ['Doctors', 'مين دكتور التجميل؟', 'د. فيصل في فرع العليا ود. ريم في فرع الملقا.'], ['Insurance', 'تقبلون التأمين؟', 'نعم: بوبا، التعاونية، ميدغلف.']];
  const REASONS = [['emergency', 'Emergency', 'Chest pain, heavy bleeding, can’t breathe', 'warning', '#D70015', 'Support', true], ['asked_for_human', 'Asked for a person', 'The customer wants to talk to someone', 'user', '#4F5BD5', 'Support', true], ['frustrated', 'Frustrated', 'Complaints or an upset customer', 'smiley-sad', '#C07A2A', 'Call Canter', true], ['stuck', 'Going in circles', 'The chat is not moving forward', 'arrows-clockwise', '#7C4DCC', 'Support', false], ['missing_capability', 'Can’t do it', 'Change or cancel a booking, refunds', 'prohibit', '#2F6FA8', 'Farabi Medical Branches', true], ['missing_knowledge', 'Doesn’t know', 'The answer is not in the knowledge base', 'question', '#3B7D58', 'Support', false]];
  const PEOPLE7 = [
    { n: 'Inspiringgg', i: 'L', c: 'ig', av: 0, id: '@inspiringgg' }, { n: 'Customer', i: '·', c: 'wa', av: 1, id: '+966 55 490 8949' }, { n: 'نسرين مهند الشريف', i: 'نم', c: 'wa', av: 2, id: '+966 53 751 1673' },
    { n: 'Shorouq1', i: 'S', c: 'ig', av: 3, id: '@shorouq1' }, { n: 'Joory', i: 'J', c: 'ig', av: 4, id: '@joory' }, { n: 'Asma 🕊️', i: 'A', c: 'wa', av: 6, id: '+966 56 418 8847' }, { n: 'sara23xl', i: 'S', c: 'ig', av: 1, id: '@sara23xl' }, { n: 'Mubashir', i: 'M', c: 'wa', av: 6, id: '+92 313 929 8670' }, { n: 'Baraa Bendary', i: 'B', c: 'wa', av: 4, id: '+966 54 265 9089' },
  ];

  // ---------- building blocks ----------
  const nav = (back, right = '') => `${statusBar()}<div class="c5-nav"><button class="c-back" data-back>${ph('caret-left', 24)}${back}</button>${right}</div>`;
  const head = (t, s = '') => `<div class="h7"><h1>${t}</h1>${s ? `<p>${s}</p>` : ''}</div>`;
  const grp = (l, inner, f = '') => `${l ? `<div class="gl7">${l}</div>` : ''}<div class="g7">${inner}</div>${f ? `<div class="gf7">${f}</div>` : ''}`;
  const ic = (n, c = 'var(--text)', bg = '#F4F3F5', fill = false) => `<span class="ic7" style="color:${c};background:${bg}">${ph(n, 19, fill)}</span>`;
  // row: {i: icon html, t, s, v, open, sheet, arg, toast, tog, on, cls, right, dir}
  const row = o => {
    const act = o.fx ? `data-fx="${o.fx}"` : o.open ? `data-open="${o.open}"` : o.sheet ? `data-sheet="${o.sheet}"${o.arg != null ? ` data-arg="${esc(o.arg)}"` : ''}` : o.toast ? `data-toast="${esc(o.toast)}"` : '';
    const end = o.tog != null ? `<span class="toggle ${o.tog ? 'on' : ''}" data-tog${o.key ? ` data-key="${o.key}"` : ''}><i></i></span>` : (o.right || '') + (o.v != null ? `<span class="v7" ${o.vdir ? `dir="${o.vdir}"` : ''}>${o.v}</span>` : '') + (act && !o.fx && o.chev !== false ? ph('caret-right', 15) : '');
    return `<div class="r7 ${o.cls || ''}" ${act}>${o.i || ''}<div class="r7-m"><b ${o.dir ? `dir="${o.dir}"` : ''}>${o.t}</b>${o.s ? `<small ${o.sdir ? `dir="${o.sdir}"` : ''}>${o.s}</small>` : ''}</div>${end}</div>`;
  };
  const field = (l, v = '', p = '', o = {}) => `<label class="f7"><span>${l}${o.req ? ' <em>*</em>' : ''}</span><input ${o.type ? `type="${o.type}"` : ''} value="${esc(v)}" placeholder="${esc(p)}" dir="${o.dir || 'auto'}" ${o.ro ? 'readonly' : ''} ${o.name ? `name="${o.name}"` : ''}>${o.hint ? `<small>${o.hint}</small>` : ''}</label>`;
  const area = (l, v = '', o = {}) => `<label class="f7 ta7"><span>${l}${o.max ? `<i class="cnt7 tnum"><b>${v.length.toLocaleString()}</b> / ${o.max.toLocaleString()}</i>` : ''}</span><textarea rows="${o.rows || 4}" dir="${o.dir || 'auto'}" ${o.mono ? 'class="mono7"' : ''} ${o.max ? `data-max="${o.max}"` : ''} placeholder="${esc(o.p || '')}">${esc(v)}</textarea>${o.hint ? `<small>${o.hint}</small>` : ''}</label>`;
  const opts = (key, list, cur, cls = '') => `<div class="op7 ${cls}" data-sel="${key}">${list.map(o => { const [v, t, s, icn] = Array.isArray(o) ? o : [o, o]; return `<button data-v="${esc(v)}" class="${String(v) === String(cur) ? 'on' : ''}">${icn || ''}<span class="ox7"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span><i class="ck7">${ph('check', 13)}</i></button>`; }).join('')}</div>`;
  const pills = (key, list, cur, multi = false) => `<div class="pl7" ${multi ? `data-multi="${key}"` : `data-sel="${key}"`}>${list.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; const on = multi ? (cur || []).includes(v) : String(v) === String(cur); return `<button data-v="${esc(v)}" class="${on ? 'on' : ''}">${t}</button>`; }).join('')}</div>`;
  const seg = (key, list, cur) => `<div class="sg7" data-sel="${key}">${list.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<button data-v="${v}" class="${v === cur ? 'on' : ''}">${t}</button>`; }).join('')}</div>`;
  const stPill = st => `<span class="pill6 ${st === 'Approved' || st === 'Connected' ? 'ok' : st === 'Rejected' || st === 'Limit reached' ? 'bad' : 'wait'}"><i></i>${st}</span>`;
  const dot = on => `<i class="on7 ${on}"></i>`;
  const save = (t = 'Save changes', toastT = 'Saved') => `<div class="sv7"><button class="cta6" data-save="${esc(toastT)}">${t}</button></div>`;
  const tabs = (id, list, cur) => `<div class="tb7" data-tabs="${id}">${list.map(([v, t]) => `<button data-v="${v}" class="${v === cur ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const pane = (id, v, cur, inner) => `<div class="pn7 ${v === cur ? '' : 'hide'}" data-pane="${id}" data-v="${v}">${inner}</div>`;
  const empty = (icn, t, s) => `<div class="em7">${ph(icn, 28)}<b>${t}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const STATUS = { online: ['Online', 'Get new chats and alerts'], busy: ['Busy', 'Keep your chats, get no new ones'], offline: ['Offline', 'No alerts, no new chats'] };

  // =====================================================================================
  // SHEETS (designed bottom sheets, not system alerts)
  // =====================================================================================
  const SH = {};
  SH.scope = () => ({ t: 'Show conversations from', body: opts('scope', [['all', 'All conversations', '960 chats', ic('tray')], ['mine', 'Your inbox', '12 assigned to you', ic('user')], ['un', 'Unassigned', '53 waiting', ic('users-three')], ['ai', 'AI agent', '2 with the agent', ic('sparkle', '#8B5CF6', '#F3EEFE', true)]], ST.scope) + `<div class="sh7-l">Teams</div>` + opts('scope', TEAMS.map(([n, c, i, col]) => [n, n, `${c} open`, ic(i, col, col + '1A')]), ST.scope), sel: (v, el) => { const L = { all: 'All teams', mine: 'Your inbox', un: 'Unassigned', ai: 'AI agent' }; ST.scope = v; ST.scopeL = L[v] || v; const b = document.querySelector('#scr .scope5'); if (b) b.firstChild.textContent = ST.scopeL + ' '; setTimeout(() => SHEET.close(), 180); toast(`Showing ${ST.scopeL}`); } });
  SH.ifilter = () => ({ t: 'Filter conversations', body: `<div class="sh7-l">Status</div>${seg('istat', [['all', 'All'], ['open', 'Open'], ['closed', 'Closed']], ST.istat)}
      <div class="sh7-l">Show</div><div class="g7 flat">${row({ t: 'Unread only', s: 'Chats with new customer messages', tog: ST.unread, key: 'unread' })}${row({ t: 'Waiting over 1 hour', s: 'No reply from your team yet', tog: false })}</div>
      <div class="sh7-l">Sort by</div>${pills('isort', ['Newest', 'Oldest', 'Waiting longest'], 'Newest')}`, foot: `<button class="sh7-sec" data-reset>Reset</button><button class="sh7-go" data-done="Filters applied">Show results</button>` });
  SH.markread = () => ({ t: 'Mark everything as read?', s: '53 unread chats in All teams. Customers won’t see this.', body: `<div class="cf7">${ph('checks', 30)}</div>`, foot: `<button class="sh7-sec" data-shx>Cancel</button><button class="sh7-go" data-done="All 53 chats marked as read" data-fx="read">Mark as read</button>` });
  SH.assign = () => ({ t: 'Assign this chat', s: 'Inspiringgg · Instagram', body: `<div class="sh7-l">Team</div>${pills('team', TEAMS.map(t => t[0]), ST.team)}
      <div class="sh7-l">Person</div>${opts('agent', [['', 'Anyone in the team', 'First free person picks it up', ic('users-three')], ...USERS.map(u => [u.n, `<bdi>${u.n}</bdi>` + (u.me ? ' (you)' : ''), `${STATUS[u.on][0]} · ${u.open} open`, `<span class="avw">${avu(u, 34, 13)}${dot(u.on)}</span>`]), ['ai', 'AI agent', 'Answers now, hands back when stuck', ic('sparkle', '#8B5CF6', '#F3EEFE', true)]], ST.agent)}`,
    foot: `<button class="sh7-go" data-fx="assign">Assign</button>` });
  SH.tags = () => ({ t: 'Tags', s: 'Tags help reports and filters', body: `<div class="tg7" data-multi="tags">${TOPICS.map(([n, c]) => `<button data-v="${n}" class="${ST.tags.includes(n) ? 'on' : ''}" style="--c:${c}"><i></i>${n}</button>`).join('')}</div><button class="add7" data-sheet="topic">${ph('plus', 15)} New tag</button>`, foot: `<button class="sh7-go" data-fx="tags">Save tags</button>` });
  SH.chatmore = () => {
    const closed = !!document.querySelector('#scr .chat.closed'), tr = !!document.querySelector('#scr .chat.translated');
    return { t: 'Inspiringgg', s: 'Instagram · 20 messages', body: `<div class="mn7">
      ${row({ i: ic('user-circle'), t: 'View profile', open: 'chatinfo' })}
      ${row({ i: ic('user-plus'), t: 'Assign', v: ST.agent || 'Anyone', sheet: 'assign' })}
      ${row({ i: ic('tag'), t: 'Tags', v: ST.tags.length, sheet: 'tags' })}
      ${row({ i: ic('translate'), t: tr ? 'Show original messages' : 'Translate to English', fx: 'translate' })}
      ${row({ i: ic('checks'), t: 'Mark all as read', fx: 'readchat' })}
      ${row({ i: ic(closed ? 'arrow-counter-clockwise' : 'check-circle'), t: closed ? 'Reopen conversation' : 'Close conversation', fx: 'toggleclose' })}
      ${row({ i: ic('bell-slash', '#C8282E', '#FFECEC'), t: 'Mark as unsubscribed', s: 'Stops broadcasts to this person', cls: 'red7', fx: 'unsub' })}</div>` };
  };
  SH.attach = () => ({ t: 'Send', body: `<div class="at7">
      <button data-done="Photo picker opens on your phone">${ic('image', '#2E8BF0', '#E8F2FE', true)}<span>Photo or video</span></button>
      <button data-done="Camera opens on your phone">${ic('camera', '#C07A2A', '#FBF1E6', true)}<span>Camera</span></button>
      <button data-done="File picker opens on your phone">${ic('file-text', '#7C4DCC', '#F1ECFA', true)}<span>Document</span></button>
      <button data-go-sheet="tplpick">${ic('whatsapp-logo', '#1FA855', '#E7F7EE', true)}<span>Template</span></button>
      <button data-fx="qrslash">${ic('lightning', '#B4232A', '#FBEAEB', true)}<span>Quick reply</span></button>
      <button data-done="Location shared">${ic('map-pin', '#2F8F7E', '#E6F3F0', true)}<span>Branch location</span></button></div>
      <div class="gf7 c7">Templates are the only way to message someone after 24 hours of silence on WhatsApp.</div>` });
  SH.tplpick = () => ({ t: 'Send a template', s: 'Approved WhatsApp templates', body: TPLS.filter(t => t.st === 'Approved').map((t, i) => `<button class="tq7 ${i === 0 ? 'on' : ''}" data-v="${t.k}"><div class="tp6-prev" ${t.rtl ? 'dir="rtl"' : ''}><p>${t.h ? `<b>${t.h}</b><br>` : ''}${esc(t.b).replace(/\{\{(\d)\}\}/g, '<u>{{$1}}</u>')}</p></div><span><b>${t.k}</b><small>${t.cat} · ${t.lang}</small></span><i class="ck7">${ph('check', 13)}</i></button>`).join(''), foot: `<button class="sh7-go" data-fx="sendtpl">Send template</button>`, init: el => el.addEventListener('click', e => { const b = e.target.closest('.tq7'); if (b) el.querySelectorAll('.tq7').forEach(x => x.classList.toggle('on', x === b)); }) });
  SH.csort = () => ({ t: 'Sort contacts', body: opts('csort', [['Last active', 'Last active', 'Most recent first'], ['Name', 'Name', 'A to Z'], ['Messages', 'Most messages', 'Busiest conversations first'], ['Added', 'Recently added', 'Newest contacts first']], ST.csort), sel: v => { ST.csort = v; const b = document.querySelector('#scr .scope5'); if (b) b.firstChild.textContent = `1,027 people · ${v} `; setTimeout(() => SHEET.close(), 180); } });
  SH.cexport = () => ({ t: 'Export contacts', s: 'A CSV file with name, phone or account, email, messages and dates', body: `<div class="sh7-l">Who</div>${opts('exw', [['all', 'All contacts', '1,027 people'], ['wa', 'WhatsApp only', '128 people'], ['opt', 'Opted out', '1 person']], 'all')}<div class="sh7-l">Send to</div>${pills('exto', ['Download', 'Email me'], 'Download')}`, foot: `<button class="sh7-go" data-done="contacts_2026-12-05.csv is ready">Export CSV</button>` });
  SH.delcontact = () => ({ t: 'Delete Inspiringgg?', s: 'Their 20 messages and notes go too. This can’t be undone.', danger: true, body: `<div class="cf7 red">${ph('trash', 28)}</div>`, foot: `<button class="sh7-sec" data-shx>Keep contact</button><button class="sh7-go red" data-fx="delcontact">Delete</button>` });
  SH.note = () => ({ t: 'Add a note', s: 'Only your team sees notes', body: area('', '', { rows: 5, p: 'e.g. Wants a call back after 5 pm', dir: 'auto' }), foot: `<button class="sh7-go" data-done="Note saved">Save note</button>` });
  SH.cfilter = () => ({ t: 'Find campaigns', body: `<label class="sr7">${ph('magnifying-glass', 17)}<input placeholder="Campaign name" dir="auto"></label><div class="sh7-l">Sender</div>${opts('snd', [['all', 'Anyone'], ['mk', 'Mubashir Khan', '4 campaigns'], ['ma', 'Mona Albalawi', 'No campaigns yet']], 'all')}<div class="sh7-l">Status</div>${pills('cst', ['All', 'Sent', 'Scheduled', 'Draft', 'Failed'], 'All')}`, foot: `<button class="sh7-sec" data-reset>Reset</button><button class="sh7-go" data-done="4 campaigns">Show 4 campaigns</button>` });
  SH.viewtpl = k => { const t = TPLS.find(x => x.k === k) || TPLS[0]; return { t: t.k, s: `${t.cat} · ${t.lang} · used in ${t.used} campaign${t.used === 1 ? '' : 's'}`, body: `<div class="wa6"><div class="wa6-b" ${t.rtl ? 'dir="rtl"' : ''}>${t.h ? `<b>${t.h}</b>` : ''}<p>${esc(t.b).replace(/\{\{(\d)\}\}/g, '<u class="var7">{{$1}}</u>')}</p><span>19:59 ${ph('checks', 14)}</span></div></div>
      <div class="kv7">${[['Status', stPill(t.st)], ['Category', t.cat], ['Language', t.lang], ['Variables', (t.b.match(/\{\{\d\}\}/g) || []).length || 'None']].map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>${t.why ? `<div class="wn7">${ph('warning', 16, true)}${t.why}</div>` : ''}`, foot: t.st === 'Approved' ? `<button class="sh7-go" data-go="builder">Use in a broadcast</button>` : `<button class="sh7-go" data-done="Opened in Meta Business Manager">Edit in Meta</button>` }; };
  SH.status = () => ({ t: 'Your status', body: opts('status', Object.entries(STATUS).map(([k, [t, s]]) => [k, t, s, `<i class="on7 big ${k}"></i>`]), ST.status), sel: v => { ST.status = v; document.querySelectorAll('#scr .me i').forEach(i => i.className = v); document.querySelectorAll('#scr .pf7 .on7x, #scr .st7b .on7x, #scr .st7 .on7x').forEach(i => i.className = 'on7x ' + v); const l = document.querySelector('#scr [data-stl]'); if (l) l.textContent = STATUS[v][0]; setTimeout(() => SHEET.close(), 180); toast(`You’re ${STATUS[v][0].toLowerCase()}`); } });
  SH.range = () => ({ t: 'Date range', body: opts('range', [['7', 'Last 7 days', '28 Nov – 4 Dec'], ['30', 'Last 30 days', '4 Nov – 4 Dec'], ['90', 'Last 90 days', '5 Sep – 4 Dec'], ['custom', 'Custom', 'Pick start and end']], ST.range), sel: v => { ST.range = v; const m = { 7: '28 Nov – 4 Dec 2026', 30: '4 Nov – 4 Dec 2026', 90: '5 Sep – 4 Dec 2026', custom: 'Custom range' }; document.querySelectorAll('#scr [data-rangel]').forEach(b => b.firstChild.textContent = m[v] + ' '); setTimeout(() => SHEET.close(), 180); } });
  SH.teamfilter = () => ({ t: 'Team or person', body: opts('tf', [['all', 'Everyone'], ...TEAMS.map(t => [t[0], t[0], 'Team']), ...USERS.map(u => [u.n, u.n, u.r])], 'all'), sel: (v) => { const b = document.querySelector('#scr [data-tfl]'); if (b) b.firstChild.textContent = (v === 'all' ? 'Everyone' : v) + ' '; setTimeout(() => SHEET.close(), 180); } });
  SH.csv = () => ({ t: 'Download a report', s: '4 Nov – 4 Dec 2026', body: `<div class="op7" data-multi="csv">${['Conversations', 'Campaigns', 'Contacts', 'Consumption', 'AI agent'].map((r, i) => `<button data-v="${r}" class="${i === 0 ? 'on' : ''}"><span class="ox7"><b>${r}</b></span><i class="ck7">${ph('check', 13)}</i></button>`).join('')}</div>`, foot: `<button class="sh7-go" data-done="CSV saved to Downloads">Download CSV</button>` });
  SH.invite = () => ({ t: 'Invite a teammate', s: 'They get an email to set a password', body: field('Email', '', 'name@farabiclinics.com', { type: 'email', dir: 'ltr' }) + field('Name', '', 'Full name') + `<div class="sh7-l">Role</div>${opts('role', [['Agent', 'Agent', 'Answers chats in their teams'], ['Supervisor', 'Supervisor', 'Agents plus reports and assignment'], ['Admin', 'Admin', 'Everything, including billing']], 'Agent')}<div class="sh7-l">Teams</div>${pills('iteams', TEAMS.map(t => t[0]), ['Support'], true)}`, foot: `<button class="sh7-go" data-done="Invite sent">Send invite</button>` });
  SH.user = n => { const u = USERS.find(x => x.n === n) || USERS[0]; return { t: '', body: `<div class="uh7">${avu(u, 64, 24)}<b dir="auto">${u.n}</b><small dir="ltr">${u.e}</small><span class="st7"><i class="on7x ${u.on}"></i>${STATUS[u.on][0]} · ${u.open} open chats</span></div><div class="sh7-l">Role</div>${seg('urole', ['Agent', 'Supervisor', 'Admin'], u.r)}<div class="sh7-l">Teams</div>${pills('uteams', TEAMS.map(t => t[0]), [u.tm], true)}${u.me ? '' : `<button class="lnk7 red" data-done="${esc(u.n)} can’t sign in now">${ph('prohibit', 16)} Deactivate</button>`}`, foot: `<button class="sh7-go" data-done="Saved">Save</button>` }; };
  SH.team = n => { const t = TEAMS.find(x => x[0] === n) || TEAMS[0]; return { t: t[0], s: `${t[1]} open chats`, body: `<div class="sh7-l">Members</div><div class="g7 flat">${USERS.map(u => row({ i: `<span class="avw">${avu(u, 34, 13)}${dot(u.on)}</span>`, t: u.n, dir: 'auto', s: u.r, tog: u.tm === t[0] || u.r === 'Admin' })).join('')}</div><div class="sh7-l">New chats</div>${opts('tasg', [['rr', 'Round robin', 'Take turns among online members'], ['manual', 'Manual', 'Stay unassigned until someone picks']], 'rr')}`, foot: `<button class="sh7-go" data-done="Team saved">Save team</button>` }; };
  SH.qr = k => { const q = QRS.find(x => x[0] === k); return { t: q ? 'Edit quick reply' : 'New quick reply', s: 'Type / in a chat to use it', body: `<label class="f7"><span>Shortcut</span><div class="pre7"><i>/</i><input value="${q ? q[0] : ''}" placeholder="thanks" dir="ltr"></div></label>${area('Message', q ? q[1] : '', { rows: 4, dir: 'auto', p: 'What gets sent' })}${q ? `<button class="lnk7 red" data-done="Quick reply deleted">${ph('trash', 16)} Delete</button>` : ''}`, foot: `<button class="sh7-go" data-done="Quick reply saved">Save</button>` }; };
  SH.topic = () => ({ t: 'New tag', body: field('Name', '', 'e.g. Orthodontics') + `<div class="sh7-l">Colour</div><div class="sw7" data-sel="tcol">${['#B4232A', '#C07A2A', '#2F8F7E', '#4F5BD5', '#2E8BF0', '#7C4DCC', '#3B7D58', '#17131A'].map((c, i) => `<button data-v="${c}" class="${i === 0 ? 'on' : ''}" style="--c:${c}"></button>`).join('')}</div>`, foot: `<button class="sh7-go" data-done="Tag created">Create tag</button>` });
  SH.rule = () => ({ t: 'New rule', s: 'The agent follows rules before anything else', body: area('Rule', '', { rows: 3, p: 'e.g. Never promise a discount', dir: 'auto' }) + `<div class="sh7-l">When it breaks</div>${pills('rbr', ['Hand off', 'Just log it'], 'Hand off')}`, foot: `<button class="sh7-go" data-done="Rule added">Add rule</button>` });
  SH.kb = i => { const k = KB[i]; return { t: k ? 'Edit answer' : 'New answer', s: 'The agent uses these word for word', body: `<div class="sh7-l">Topic</div>${pills('kbt', ['Prices', 'Branches', 'Hours', 'Doctors', 'Insurance'], k ? k[0] : 'Prices')}` + area('When someone asks', k ? k[1] : '', { rows: 2, dir: 'auto' }) + area('Answer', k ? k[2] : '', { rows: 3, dir: 'auto' }), foot: `<button class="sh7-go" data-done="Answer saved">Save</button>` }; };
  SH.step = i => { const s = FLOW[i] || FLOW[0]; return { t: s.t, s: 'Bot message', body: area('Message', s.m, { rows: 4, dir: 'rtl' }) + (s.btn ? `<div class="sh7-l">Buttons</div><div class="g7 flat">${s.btn.map(b => row({ t: b, dir: 'rtl', chev: false, right: ph('dots-six-vertical', 16) })).join('')}</div>` : ''), foot: `<button class="sh7-go" data-done="Bot message saved">Save</button>` }; };
  SH.reason = k => { const r = REASONS.find(x => x[0] === k) || REASONS[0]; return { t: r[1], s: r[2], body: `<div class="sh7-l">Send these chats to</div>${opts('rto', TEAMS.map(t => [t[0], t[0], `${t[1]} open`]), r[5])}<div class="g7 flat">${row({ t: 'Alert the team now', s: 'Push and sound, even when busy', tog: r[6] })}</div>`, foot: `<button class="sh7-go" data-done="Handoff saved">Save</button>` }; };
  SH.pw = () => ({ t: 'Change password', body: field('Current password', '', '', { type: 'password' }) + field('New password', '', 'At least 8 characters', { type: 'password' }) + field('Repeat new password', '', '', { type: 'password' }), foot: `<button class="sh7-go" data-done="Password changed">Change password</button>` });
  SH.signout = () => ({ t: 'Sign out?', s: 'You stop getting chats and alerts on this phone.', body: `<div class="cf7">${ph('sign-out', 28)}</div>`, foot: `<button class="sh7-sec" data-shx>Stay</button><button class="sh7-go red" data-fx="signout">Sign out</button>` });
  SH.unpublish = () => ({ t: 'Unpublish the AI agent?', s: 'New chats go to the booking bot or your team. Its settings stay.', body: `<div class="cf7 red">${ph('power', 28)}</div>`, foot: `<button class="sh7-sec" data-shx>Keep live</button><button class="sh7-go red" data-done="AI agent is off">Unpublish</button>` });
  SH.channel = k => { const C = CHANNELS.find(c => c.k === k) || CHANNELS[0]; return { t: '', body: `<div class="uh7"><span class="chl7">${chb(C.k)}</span><b>${C.t}</b><small dir="ltr">${C.id}</small>${stPill('Connected')}</div><div class="kv7">${C.kv.map(([a, b]) => `<div><span>${a}</span><b dir="auto">${b}</b></div>`).join('')}</div><div class="g7 flat">${row({ t: 'Booking bot', s: 'Answer new messages here first', tog: C.bot })}</div><button class="lnk7 red" data-done="Needs an admin to confirm">${ph('plugs', 16)} Disconnect</button>`, foot: `<button class="sh7-go" data-done="Saved">Done</button>` }; };
  SH.integ = k => { const I = INTEG.find(x => x.k === k) || INTEG[0]; return { t: '', body: `<div class="uh7">${ic(I.i, I.c, I.c + '1A', true).replace('ic7', 'ic7 xl')}<b>${I.t}</b><small>${I.s}</small>${stPill(I.st)}</div>${I.k === 'openai' ? `<div class="wn7">${ph('warning', 16, true)}The monthly limit ran out on 30 Nov, so the AI agent handed 1 chat to your team. Raise the limit in your OpenAI account.</div><div class="us7"><div class="us7-r"><span>This month</span><b class="tnum">$50.00 / $50.00</b></div><div class="why6-b"><i style="width:100%"></i></div></div>` : ''}${field('API key', '••••••••••••' + I.key, '', { dir: 'ltr', ro: true })}`, foot: `<button class="sh7-go" data-done="${I.k === 'openai' ? 'Opened platform.openai.com' : 'Connection checked'}">${I.k === 'openai' ? 'Open OpenAI billing' : 'Test connection'}</button>` }; };
  SH.when = () => ({ t: 'Pick a time', s: 'Clinic time, Asia/Riyadh', body: `<div class="sh7-l">Day</div>${pills('wd', ['Today', 'Tomorrow', 'Sat 7 Dec', 'Sun 8 Dec', 'Mon 9 Dec'], 'Tomorrow')}<div class="sh7-l">Time</div>${pills('wt', ['09:00', '10:00', '12:00', '16:00', '18:00', '20:00'], '10:00')}`, foot: `<button class="sh7-go" data-done="Scheduled">Schedule</button>` });
  SH.hours = d => ({ t: d, body: `<div class="g7 flat">${row({ t: 'Open', tog: d !== 'Friday' })}</div><div class="sh7-l">Opens</div>${pills('ho', ['08:00', '09:00', '10:00'], '09:00')}<div class="sh7-l">Closes</div>${pills('hc', ['17:00', '21:00', '22:00'], '21:00')}`, foot: `<button class="sh7-go" data-done="Hours saved">Save</button>` });
  SH.lang = () => ({ t: 'Language', body: opts('lang', [['en', 'English', 'Interface in English'], ['ar', 'العربية', 'الواجهة بالعربية']], window.I18N ? I18N.lang : 'en'), sel: v => { setTimeout(() => SHEET.close(), 150); setTimeout(() => window.I18N && I18N.lang !== v && I18N.set(v), 420); } });

  window.SH7 = SH;
  // ---------- sheet engine ----------
  let SHO = null, ignorePop = false;
  window.SHEET = {
    open(name, arg) {
      const def = SH[name] && SH[name](arg); if (!def) return toast('Coming soon');
      const scr = document.querySelector('#scr'); if (!scr) return;
      const stacked = !!SHO;
      if (SHO) { SHO.el.remove(); } else { history.pushState({ sheet: 1 }, '', location.hash); }
      const el = document.createElement('div'); el.className = 'sh7-wrap' + (stacked ? ' swap' : '');
      const hid = 'sh7t' + Date.now(), body = (def.body || '').trim();
      const icon = def.ic ? `<span class="sh18-ic ${def.tone || ''}" aria-hidden="true">${ph(def.ic, def.confirm ? 28 : 22)}</span>` : '';
      el.innerHTML = `<div class="sh7-bk" data-shx></div><div class="sh7 ${def.danger ? 'danger' : ''} ${def.confirm ? 'confirm18' : ''} ${icon ? 'has18' : ''}" role="${def.confirm ? 'alertdialog' : 'dialog'}" aria-modal="true" ${def.t ? `aria-labelledby="${hid}"` : ''} ${def.s ? `aria-describedby="${hid}d"` : ''}><div class="sh7-g"><i></i></div>
        ${def.t || def.s ? `<div class="sh7-h"><div>${icon}<b id="${hid}">${def.t || ''}</b>${def.s ? `<small id="${hid}d">${def.s}</small>` : ''}</div><button class="sh7-x" data-shx aria-label="Close">${ph('x', 16)}</button></div>` : `<button class="sh7-x abs" data-shx aria-label="Close">${ph('x', 16)}</button>`}
        ${body ? `<div class="sh7-b">${body}</div>` : ''}${def.foot ? `<div class="sh7-f">${def.foot}</div>` : ''}</div>`;
      scr.appendChild(el); SHO = { el, def, name, arg };
      if (def.init) def.init(el, () => SHEET.close());
      dragClose(el);
    },
    close(fromPop) {
      if (!SHO) return; const el = SHO.el; SHO = null;
      el.classList.add('out'); setTimeout(() => el.remove(), 260);
      if (!fromPop) { ignorePop = true; history.back(); }
    },
    drop() { if (SHO) { SHO.el.remove(); SHO = null; } },          // navigation replaced the sheet's history entry
    onPop() { if (ignorePop) { ignorePop = false; return true; } if (SHO) { SHEET.close(true); return true; } return false; },
    isOpen: () => !!SHO,
  };
  function dragClose(el) {
    const sh = el.querySelector('.sh7'), g = el.querySelector('.sh7-g'); let y0 = null, dy = 0;
    const start = e => { y0 = e.clientY; dy = 0; sh.style.transition = 'none'; g.setPointerCapture && g.setPointerCapture(e.pointerId); };
    g.addEventListener('pointerdown', start);
    g.addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); sh.style.transform = `translateY(${dy}px)`; });
    const end = () => { if (y0 == null) return; y0 = null; sh.style.transition = ''; if (dy > 90) SHEET.close(); else sh.style.transform = ''; };
    g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
  }

  // effects triggered from sheets
  const chatApi = () => window.CHAT && CHAT.api;
  const FX = {
    read: () => document.querySelectorAll('#scr .ub, .tb5-t b').forEach(b => b.remove()),
    assign: el => {
      const t = el.querySelector('[data-sel="team"] .on'), a = el.querySelector('[data-sel="agent"] .on');
      if (t) ST.team = t.dataset.v; ST.agent = a ? a.dataset.v : '';
      const who = ST.agent === 'ai' ? 'AI agent' : ST.agent || 'Anyone';
      const st = document.querySelector('#scr .c-bar .st'); if (st) st.innerHTML = `<i></i><span class="st-l">${document.querySelector('#scr .chat.closed') ? 'Closed' : 'Open'}</span> · ${ST.team} ${ph('caret-down', 12)}`;
      chatApi() && CHAT.api.event('user-plus', `Assigned to <span dir="auto">${who}</span> · ${ST.team}`);
      toast(`Assigned to ${who}`);
    },
    tags: el => { ST.tags = [...el.querySelectorAll('[data-multi="tags"] .on')].map(b => b.dataset.v); toast(ST.tags.length ? `Tagged ${ST.tags.join(', ')}` : 'Tags removed'); const t = document.querySelector('#scr [data-tagcount]'); if (t) t.textContent = ST.tags.length; },
    translate: () => chatApi() && CHAT.api.translate(),
    readchat: () => toast('Marked as read'),
    toggleclose: () => chatApi() && CHAT.api.toggleClose(),
    unsub: () => { chatApi() && CHAT.api.event('bell-slash', 'Marked as unsubscribed'); toast('Inspiringgg won’t get broadcasts'); },
    qrslash: () => chatApi() && CHAT.api.slash(),
    sendtpl: el => { const k = el.querySelector('.tq7.on').dataset.v; const t = TPLS.find(x => x.k === k); chatApi() && CHAT.api.sendTemplate(t.k, t.b.replace('{{1}}', 'Inspiringgg').replace('{{2}}', 'الأحد 8 ديسمبر')); },
    signout: () => { setTimeout(() => window.APP && APP.root('login'), 250); },
    delcontact: () => { toast('Contact deleted'); setTimeout(() => window.APP && APP.goBack(), 300); },
  };

  // generic delegated behaviour for v0.7 widgets (app5 ignores these)
  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-shx]')) { e.preventDefault(); return SHEET.close(); }
    const sel = t.closest('[data-sel] > [data-v]');
    if (sel) {
      const g = sel.parentElement, key = g.dataset.sel; g.querySelectorAll(':scope > [data-v]').forEach(b => b.classList.toggle('on', b === sel)); ST[key] = sel.dataset.v;
      if (SHO && SHO.def.sel && SHO.el.contains(g) && ['scope', 'csort', 'status', 'range', 'tf', 'lang'].includes(key)) SHO.def.sel(sel.dataset.v, SHO.el);
      g.dispatchEvent(new CustomEvent('sel7', { bubbles: true, detail: { key, v: sel.dataset.v } }));
      return;
    }
    const mu = t.closest('[data-multi] > [data-v]'); if (mu) { mu.classList.toggle('on'); mu.parentElement.dispatchEvent(new CustomEvent('sel7', { bubbles: true })); return; }
    const tbx = t.closest('[data-tabs] > [data-v]');
    if (tbx) { const id = tbx.parentElement.dataset.tabs; tbx.parentElement.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b === tbx)); document.querySelectorAll(`#scr [data-pane="${id}"]`).forEach(p => p.classList.toggle('hide', p.dataset.v !== tbx.dataset.v)); return; }
    const rg = t.closest('[data-repgo]'); if (rg) { const cur = location.hash.slice(1), to = rg.dataset.repgo; return cur === 'insights' ? APP.open(to) : to === 'insights' ? APP.goBack() : APP.replace(to); }
    const sb = t.closest('[data-saveback]'); if (sb) { toast(sb.dataset.saveback); return APP.goBack(); }
    const sh = t.closest('[data-sheet]'); if (sh) { e.preventDefault(); return SHEET.open(sh.dataset.sheet, sh.dataset.arg); }
    const gs = t.closest('[data-go-sheet]'); if (gs) return SHEET.open(gs.dataset.goSheet);
    const inSheet = SHO && SHO.el.contains(t);
    const fx = t.closest('[data-fx]'); if (fx && (inSheet || fx.closest('#scr'))) { const el = SHO && SHO.el; const f = FX[fx.dataset.fx]; if (inSheet) SHEET.close(); f && f(el); if (fx.dataset.done) toast(fx.dataset.done); return; }
    const dn = t.closest('[data-done]'); if (dn && inSheet) { SHEET.close(); return toast(dn.dataset.done); }
    if (t.closest('[data-reset]') && inSheet) { SHO.el.querySelectorAll('[data-sel]').forEach(g => g.querySelectorAll('[data-v]').forEach((b, i) => b.classList.toggle('on', i === 0))); SHO.el.querySelectorAll('.toggle').forEach(x => x.classList.remove('on')); return; }
    if (inSheet) {
      const go = t.closest('[data-go], [data-open]'); if (go) { const id = go.dataset.go || go.dataset.open; SHEET.drop(); return APP.openFromSheet(id); }
      const tg = t.closest('[data-tog]'); if (tg) { tg.classList.toggle('on'); if (tg.dataset.key) ST[tg.dataset.key] = tg.classList.contains('on'); return; }
      const ts = t.closest('[data-toast]'); if (ts && ts.dataset.toast) return toast(ts.dataset.toast);
      return;
    }
    const sv = t.closest('[data-save]'); if (sv) { sv.classList.add('done'); sv.innerHTML = `${ph('check', 18)} Saved`; setTimeout(() => { sv.classList.remove('done'); sv.textContent = sv.dataset.label || 'Save changes'; }, 1400); return toast(sv.dataset.save); }
  });
  // live character counters
  document.addEventListener('input', e => { const ta = e.target.closest('textarea[data-max]'); if (ta) { const c = ta.closest('.f7').querySelector('.cnt7 b'); if (c) c.textContent = ta.value.length.toLocaleString(); } });

  // =====================================================================================
  // SCREENS
  // =====================================================================================
  // ---------- Search ----------
  const RECENT = ['فينير', 'Shorouq1', '+966 55', 'hello_world'];
  const searchRes = q => {
    q = q.trim().toLowerCase();
    if (!q) return `<div class="gl7">Recent</div><div class="pl7 rc7">${RECENT.map(r => `<button data-q="${esc(r)}" dir="auto">${ph('clock-counter-clockwise', 14)}${r}</button>`).join('')}</div>
      <div class="gl7">Jump to</div><div class="g7">${row({ i: ic('users-three', '#B4232A', '#FBEAEB'), t: 'Unassigned chats', v: '53', open: 'inbox' })}${row({ i: ic('megaphone-simple', '#2F8F7E', '#E6F3F0'), t: 'Failed broadcast messages', v: '1', open: 'campaign' })}${row({ i: ic('sparkle', '#8B5CF6', '#F3EEFE', true), t: 'Chats the AI handed off', v: '1', open: 'rep-ai' })}</div>`;
    const cs = convos.filter(c => (c.n + ' ' + c.msg).toLowerCase().includes(q));
    const ps = PEOPLE7.filter(p => (p.n + ' ' + p.id).toLowerCase().includes(q));
    const hl = s => esc(s).replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`);
    if (!cs.length && !ps.length) return empty('magnifying-glass', `Nothing for “${esc(q)}”`, 'Try a name, a phone number or words from a message');
    return (cs.length ? `<div class="gl7">Conversations <span>${cs.length}</span></div><div class="list v1">${cs.map(c => `<div class="row" data-open="chat">${avc(c, 40, 15)}<div class="rm"><div class="r1"><span class="nm" dir="auto">${hl(c.n)}</span><span class="tm">${c.t}</span></div><div class="r2"><span class="pv" dir="auto">${hl(c.msg)}</span></div></div></div>`).join('')}</div>` : '')
      + (ps.length ? `<div class="gl7">Contacts <span>${ps.length}</span></div><div class="list v1">${ps.map(p => `<div class="row" data-open="contact">${avc(p, 40, 15)}<div class="rm"><div class="r1"><span class="nm" dir="auto">${hl(p.n)}</span></div><div class="r2"><span class="pv" dir="ltr">${hl(p.id)}</span></div></div></div>`).join('')}</div>` : '');
  };
  E.search = { t: 'Search', g: 'Inbox', p: 'inbox', d: 'Full-screen search over conversations, messages and contacts. Results update as you type and matches are highlighted.', fn: () => `${statusBar()}
    <div class="srh7"><label class="sr7">${ph('magnifying-glass', 17)}<input placeholder="Name, phone or message" dir="auto" enterkeyhint="search"></label><button class="lnk7" data-back>Cancel</button></div>
    <div class="scroll" data-res>${searchRes('')}</div><div class="home-ind"></div>`,
    init: (scr, signal) => { const i = scr.querySelector('.sr7 input'), r = scr.querySelector('[data-res]'); setTimeout(() => i.focus(), 300); i.addEventListener('input', () => r.innerHTML = searchRes(i.value), { signal }); r.addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) { i.value = b.dataset.q; r.innerHTML = searchRes(i.value); } }, { signal }); } };

  // ---------- New message ----------
  E.compose = { t: 'New message', g: 'Inbox', p: 'inbox', d: 'Start a conversation. WhatsApp needs an approved template to message someone first; other channels can only reply.', fn: () => `${statusBar()}
    <div class="b6-nav"><button class="b6-x" data-back>${ph('x', 20)}</button><b class="nt7">New message</b><span style="width:36px"></span></div>
    <div class="scroll">
      <div class="b6-q"><span>1</span>Who</div>
      <div class="to7"><label class="sr7">${ph('user', 17)}<input placeholder="Name or +966 phone" dir="auto" data-to></label></div>
      <div class="g7" data-pick7>${PEOPLE7.filter(p => p.c === 'wa').slice(0, 4).map((p, i) => `<div class="r7 pk7 ${i === 1 ? 'on' : ''}" data-v="${esc(p.n)}">${avc(p, 36, 14)}<div class="r7-m"><b dir="auto">${p.n}</b><small dir="ltr">${p.id}</small></div><i class="ck7">${ph('check', 13)}</i></div>`).join('')}</div>
      <div class="gf7">Only WhatsApp lets you message first. Instagram, Messenger and web chat open when the customer writes.</div>
      <div class="b6-q"><span>2</span>Template</div>
      <div class="hs b6-tpls" data-tp7>${TPLS.filter(t => t.st === 'Approved').map((t, i) => `<div class="tp6 ${i === 1 ? 'on' : ''}" data-v="${t.k}"><div class="tp6-prev" ${t.rtl ? 'dir="rtl"' : ''}><p>${esc(t.b).replace(/\{\{(\d)\}\}/g, '<u>{{$1}}</u>')}</p></div><div class="tp6-m"><b>${t.k}</b><small>${t.cat} · ${t.lang}</small></div></div>`).join('')}</div>
      <div class="sum6" data-csum>Sending <b>app_remainder</b> to <b dir="auto">نسرين مهند الشريف</b></div>
      <div class="sv7"><button class="cta6" data-csend>${ph('paper-plane-right', 18, true)} Send template</button></div>
      <div style="height:30px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => {
      const sum = scr.querySelector('[data-csum]'); let who = 'نسرين مهند الشريف', tpl = 'app_remainder';
      const upd = () => sum.innerHTML = `Sending <b>${tpl}</b> to <b dir="auto">${esc(who)}</b>`;
      scr.addEventListener('click', e => {
        const p = e.target.closest('.pk7'); if (p) { scr.querySelectorAll('.pk7').forEach(x => x.classList.toggle('on', x === p)); who = p.dataset.v; upd(); }
        const t = e.target.closest('[data-tp7] .tp6'); if (t) { scr.querySelectorAll('[data-tp7] .tp6').forEach(x => x.classList.toggle('on', x === t)); tpl = t.dataset.v; upd(); }
        if (e.target.closest('[data-csend]')) { toast(`Sent to ${who}`); setTimeout(() => APP.goBack(), 500); }
      }, { signal });
      scr.querySelector('[data-to]').addEventListener('input', e => { const v = e.target.value.trim(); if (v) { who = v; upd(); scr.querySelectorAll('.pk7').forEach(x => x.classList.toggle('hide', !x.dataset.v.toLowerCase().includes(v.toLowerCase()) && !/^[+\d]/.test(v))); } }, { signal });
    } };

  // ---------- Contact details from the chat ----------
  E.chatinfo = { t: 'Chat details', g: 'Inbox', p: 'chat', d: 'Opens from the name in the conversation (web: right panel). Profile, Tags & notes, and Media / Files / Links in tabs.', fn: () => `${nav('Chat', `<button class="edit5" data-open="editcontact">Edit</button>`)}
    <div class="scroll c5">
      <div class="c5-hero">${avc(PEOPLE7[0], 80, 26)}<h2>Inspiringgg</h2><p>${chb('ig')} Instagram · <span dir="ltr">@inspiringgg</span></p></div>
      <div class="c5-acts"><button data-back><span>${ph('chat-circle-text', 22, true)}</span>Chat</button><button data-sheet="assign"><span>${ph('user-plus', 22)}</span>Assign</button><button data-sheet="tags"><span>${ph('tag', 22)}</span>Tag</button><button data-open="contact"><span>${ph('address-book', 22)}</span>Contact</button></div>
      ${tabs('ci', [['p', 'Profile'], ['t', 'Tags & notes'], ['m', 'Media']], 'p')}
      ${pane('ci', 'p', 'p', grp('Details', [['phone', 'Account', '<span dir="ltr" class="tnum">1658874792507604</span>'], ['chat-circle-text', 'Messages', '20'], ['clock', 'Last active', '4 Dec 2026, 19:19'], ['globe', 'Status', '<span class="pill6 ok"><i></i>Open</span>'], ['users-three', 'Team', 'Support']].map(([i, t, v]) => row({ i: ic(i), t, v })).join('')) + grp('Actions', row({ i: ic('bell-slash', '#C8282E', '#FFECEC'), t: 'Mark as unsubscribed', s: 'No more broadcasts', cls: 'red7', fx: 'unsub' })))}
      ${pane('ci', 't', 'p', grp('Tags', `<div class="tags5 pad7">${ST.tags.map(t => `<span>${t}</span>`).join('')}<button data-sheet="tags">${ph('plus', 13)} Add</button></div>`) + grp('Notes', `<div class="nt7b"><b><bdi>ساره زيد</bdi> · 4 Dec, 19:19</b><p>Comparing veneer prices. Ask Dr. Faisal (Olaya branch) to call back tomorrow.</p></div>`) + `<div class="sv7"><button class="cta6 sec" data-sheet="note">${ph('note-pencil', 18)} Add a note</button></div>`)}
      ${pane('ci', 'm', 'p', `<div class="pd7">${seg('cim', ['Media', 'Files', 'Links'], 'Media')}</div>` + empty('image', 'No media shared yet', 'Photos and videos from this chat show here'))}
      <div style="height:40px"></div></div><div class="home-ind"></div>` };

  // ---------- Contacts: add / edit / import ----------
  const contactForm = (p, isNew) => `
    ${field('Name', p ? p.n : '', 'Full name', { req: true })}
    ${isNew ? `<label class="f7"><span>Phone <em>*</em></span><div class="pre7"><i>🇸🇦 +966</i><input type="tel" placeholder="5X XXX XXXX" dir="ltr"></div></label>` : field('Account', p.id, '', { ro: true, dir: 'ltr', hint: 'Comes from Instagram, can’t be changed' })}
    ${field('Email', '', 'name@company.com', { type: 'email', dir: 'ltr' })}
    <div class="f7"><span>Tags</span></div><div class="tg7 pad7" data-multi="ctags">${TOPICS.slice(0, 6).map(([n, c]) => `<button data-v="${n}" class="${!isNew && ST.tags.includes(n) ? 'on' : ''}" style="--c:${c}"><i></i>${n}</button>`).join('')}</div>
    ${grp('', row({ t: 'Receives broadcasts', s: isNew ? 'Only if they agreed to WhatsApp messages' : 'Agreed on 25 Oct 2026', tog: !isNew }))}
    ${area('Notes', isNew ? '' : 'مهتم بالفينير والايماكس، يحتاج استشارة طبيب', { rows: 3, dir: 'auto', p: 'Only your team sees this' })}`;
  E.addcontact = { t: 'Add contact', g: 'Contacts', p: 'contacts', d: 'Full page form (web: Add contact). Phone with country code, email, tags, broadcast consent and a note.', fn: () => `${statusBar()}
    <div class="b6-nav"><button class="b6-x" data-back>${ph('x', 20)}</button><b class="nt7">New contact</b><span class="b6-save" data-saveback="Contact saved">Save</span></div>
    <div class="scroll fm7">${contactForm(null, true)}<div style="height:40px"></div></div><div class="home-ind"></div>` };
  E.editcontact = { t: 'Edit contact', g: 'Contacts', p: 'contact', d: 'Edit name, email, tags, broadcasts and notes. Delete lives at the bottom with a confirm sheet.', fn: () => `${statusBar()}
    <div class="b6-nav"><button class="b6-x" data-back>${ph('x', 20)}</button><b class="nt7">Edit contact</b><span class="b6-save" data-saveback="Changes saved">Done</span></div>
    <div class="scroll fm7">${contactForm(PEOPLE7[0], false)}<button class="lnk7 red ctr" data-sheet="delcontact">${ph('trash', 16)} Delete contact</button><div style="height:40px"></div></div><div class="home-ind"></div>` };
  E.import = { t: 'Import contacts', g: 'Contacts', p: 'contacts', d: 'Three steps: pick a CSV, match columns, confirm consent. Then a progress ring and a result.', fn: () => `${nav('Contacts')}
    <div class="scroll">${head('Import contacts', 'Add people from a CSV file')}
      <div class="im7" data-step="1">
        <button class="dz7" data-pickfile>${ph('upload-simple', 28)}<b>Choose a CSV file</b><small>Name, phone and email columns. Up to 10,000 rows.</small></button>
        <div class="fl7 hide">${ic('file-text', '#2F8F7E', '#E6F3F0', true)}<div><b>clinic_patients_dec.csv</b><small>214 rows · 3 columns</small></div><button class="lnk7" data-pickfile>Change</button></div>
        <div class="mp7 hide"><div class="gl7">Match columns</div><div class="g7">${[['patient_name', 'Name'], ['mobile', 'Phone'], ['email', 'Email']].map(([a, b]) => row({ t: `<code>${a}</code>`, right: `<span class="ar7">${ph('arrow-right', 14)}</span>`, v: b, toast: 'Column choice' })).join('')}</div>
          <div class="g7">${row({ t: 'These people agreed to WhatsApp messages', s: 'Needed for broadcasts', tog: true })}${row({ t: 'Skip numbers already saved', s: '12 duplicates found', tog: true })}</div>
          <div class="sv7"><button class="cta6" data-doimport>Import 202 contacts</button></div></div>
        <div class="pr7 hide"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" class="trk"/><circle cx="60" cy="60" r="50" class="val"/></svg><b class="tnum">0%</b><small>Adding contacts…</small></div>
        <div class="done6 hide"><div class="done6-ic">${ph('check', 34)}</div><b>202 contacts added</b><small>12 duplicates skipped · tagged “Imported”</small><button data-back>Back to contacts</button></div>
      </div></div><div class="home-ind"></div>`,
    init: (scr, signal) => { scr.addEventListener('click', e => {
      if (e.target.closest('[data-pickfile]')) { scr.querySelector('.dz7').classList.add('hide'); scr.querySelector('.fl7').classList.remove('hide'); scr.querySelector('.mp7').classList.remove('hide'); }
      if (e.target.closest('[data-doimport]')) { scr.querySelectorAll('.fl7,.mp7').forEach(x => x.classList.add('hide')); const pr = scr.querySelector('.pr7'); pr.classList.remove('hide'); let p = 0; const iv = setInterval(() => { p = Math.min(100, p + 7); pr.style.setProperty('--p', p / 100); pr.querySelector('b').textContent = p + '%'; if (p >= 100) { clearInterval(iv); setTimeout(() => { pr.classList.add('hide'); scr.querySelector('.done6').classList.remove('hide'); }, 300); } }, 90); signal.addEventListener('abort', () => clearInterval(iv)); }
    }, { signal }); } };

  // ---------- Automations: flow + behaviours ----------
  const FLOW = [
    { t: 'Welcome', m: 'مرحباً بكم في عيادات الفارابي الطبية 🌿 كيف نقدر نساعدك؟', btn: ['حجز موعد', 'الأسعار', 'الفروع والمواعيد', 'التحدث مع موظف'], i: 'hand-waving' },
    { t: 'Book an appointment', m: 'اختر الفرع المناسب لك', btn: ['العليا', 'الملقا', 'النسيم'], i: 'calendar-blank' },
    { t: 'Pick a time', m: 'اختر اليوم والوقت المناسب، وبنأكد لك الحجز برسالة', i: 'clock' },
    { t: 'Prices', m: 'الفينير 1000 ريال للسن والايماكس 1500 ريال للسن', i: 'tag' },
    { t: 'Talk to a person', m: 'الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء', i: 'headset', hand: true },
  ];
  E.flow = { t: 'Conversation flow', g: 'Automations', p: 'automations', d: 'The booking bot’s script as a chain of steps (web: Chatbot › Conversation flow). Tap a step to edit its message and buttons.', fn: () => `${nav('Automations', `<button class="edit5" data-toast="Bot flow published">Publish</button>`)}
    <div class="scroll">${head('Conversation flow', 'What the booking bot says, step by step')}
      <div class="fw7">${FLOW.map((s, i) => `<div class="fw7-s ${s.hand ? 'hand' : ''}" data-sheet="step" data-arg="${i}" style="--d:${i * 60}ms"><div class="fw7-n">${ic(s.i, s.hand ? '#B4232A' : 'var(--text)', s.hand ? '#FBEAEB' : '#F4F3F5')}</div>
        <div class="fw7-c"><div class="fw7-t"><b>${s.t}</b>${ph('pencil-simple', 14)}</div><p dir="rtl">${s.m}</p>${s.btn ? `<div class="fw7-b">${s.btn.map(b => `<span dir="rtl">${b}</span>`).join('')}</div>` : ''}${s.hand ? `<small>${ph('arrow-bend-down-right', 13)} Hands the chat to your team</small>` : ''}</div></div>`).join('')}</div>
      <button class="add7 ctr" data-toast="Step added">${ph('plus', 15)} Add a step</button><div style="height:40px"></div></div><div class="home-ind"></div>` };
  E.behav = { t: 'Behaviors', g: 'Automations', p: 'automations', d: 'How the bot hands off and when it speaks (web: Chatbot › Behaviors).', fn: () => `${nav('Automations')}
    <div class="scroll">${head('Behaviors', 'How the bot hands chats to your team')}
      ${grp('Handoff', row({ t: 'Send handoffs to', v: 'Support', sheet: 'reason', arg: 'asked_for_human' }) + row({ t: 'Say this when handing off', s: 'الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء', sdir: 'rtl', toast: 'Edit message' }) + row({ t: 'Hand off after 2 unclear replies', tog: true }))}
      <div class="gl7">Close idle chats after</div><div class="pd7">${pills('idle', ['15 min', '1 hour', '24 hours', 'Never'], '24 hours')}</div>
      ${grp('Outside clinic hours', row({ t: 'Away message', s: 'نحن خارج أوقات الدوام، بنرد عليك أول ما نفتح 🌙', sdir: 'rtl', tog: true }) + row({ t: 'Clinic hours', v: 'Sat–Thu 09:00–21:00', open: 'general' }), 'Away messages go out once per chat.')}
      ${grp('Language', row({ t: 'Reply in the customer’s language', s: 'Arabic or English', tog: true }))}
      ${save()}<div style="height:30px"></div></div><div class="home-ind"></div>` };

  // ---------- AI agent subpages ----------
  const INSTR = `You are the customer service assistant for Farabi Clinics.

Rules:
- Emergency words (chest pain, heavy bleeding, can’t breathe, fainting, or the Arabic equivalents like ألم في الصدر، نزيف، ما أقدر أتنفس): tell the patient to call 997 at once, then call handoff with reason "emergency".
- Call handoff with reason "asked_for_human" when the customer asks for a person, "frustrated" when they complain or are upset, "stuck" when the chat is going in circles, and "missing_capability" when they need something you can't do.
- Never make up facts. Prices, hours, branches and doctors come only from your tools or the clinic knowledge. If you don't have it, call handoff with reason "missing_knowledge".
- Never repeat the patient's ID (iqama) number back in full.

Style:
- Short, friendly messages. One question at a time.
- When you hand off, tell the customer a team member will reply soon.`;
  E.agentprofile = { t: 'Agent profile', g: 'Automations', p: 'agent', d: 'Identity, main instructions (mono editor with a live 20,000 counter) and extra notes, as on the web.', fn: () => `${nav('AI agent')}
    <div class="scroll fm7">${head('Profile', 'Who the agent is and how it talks')}
      ${field('Name', 'مساعد خدمة العملاء لعيادات الفارابي', '', { req: true, hint: 'Shown to your team in the inbox' })}
      ${area('Main instructions', INSTR, { rows: 12, mono: true, max: 20000, dir: 'ltr' })}
      ${area('Extra notes', 'اسم الشركة: عيادات الفارابي\nالموقع: https://farabiclinics.com/ar/\n\nرسالة الترحيب (استخدمها في أول رد):\nمرحباً بكم في عيادات الفارابي الطبية\nسعداء بتواصلنا معكم.', { rows: 6, max: 20000, dir: 'rtl', hint: 'Free text the agent can read. Use the knowledge base for questions and answers.' })}
      ${save('Save profile', 'Profile saved')}<div style="height:30px"></div></div><div class="home-ind"></div>` };
  E.rules = { t: 'Rules', g: 'Automations', p: 'agent', d: 'Hard rules the agent always follows, each with an on/off switch, plus a sheet to add one.', fn: () => `${nav('AI agent', `<button class="edit5" data-sheet="rule">Add</button>`)}
    <div class="scroll">${head('Rules', 'Checked before every reply')}
      <div class="rl7">${RULES.map(([t, on], i) => `<div class="rl7-i"><span class="rl7-n tnum">${i + 1}</span><p>${t}</p><span class="toggle ${on ? 'on' : ''}" data-tog><i></i></span></div>`).join('')}</div>
      <button class="add7 ctr" data-sheet="rule">${ph('plus', 15)} New rule</button><div style="height:40px"></div></div><div class="home-ind"></div>` };
  E.knowledge = { t: 'Knowledge base', g: 'Automations', p: 'agent', d: 'Questions and answers the agent may use word for word, filtered by topic. Tap one to edit in a sheet.', fn: () => `${nav('AI agent', `<button class="edit5" data-sheet="kb">Add</button>`)}
    <div class="scroll">${head('Knowledge base', `${KB.length} answers · last edited 2 Dec`)}
      <label class="sr7 mx7">${ph('magnifying-glass', 17)}<input placeholder="Search answers" dir="auto" data-kbq></label>
      <div class="hs chips" data-kbf>${['All', 'Prices', 'Branches', 'Hours', 'Doctors', 'Insurance'].map((c, i) => `<span class="chip ${i ? '' : 'on'}" data-v="${c}">${c}</span>`).join('')}</div>
      <div class="kb7">${KB.map(([c, q, a], i) => `<div class="kb7-i" data-sheet="kb" data-arg="${i}" data-c="${c}"><span class="kb7-c">${c}</span><b dir="rtl">${q}</b><p dir="rtl">${a}</p></div>`).join('')}</div><div style="height:40px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => { const f = () => { const c = scr.querySelector('[data-kbf] .on').dataset.v, q = scr.querySelector('[data-kbq]').value.trim(); scr.querySelectorAll('.kb7-i').forEach(x => x.classList.toggle('hide', (c !== 'All' && x.dataset.c !== c) || (q && !x.textContent.includes(q)))); };
      scr.querySelector('[data-kbf]').addEventListener('click', e => { const ch = e.target.closest('.chip'); if (!ch) return; e.stopPropagation(); scr.querySelectorAll('[data-kbf] .chip').forEach(x => x.classList.toggle('on', x === ch)); f(); }, { signal }); scr.querySelector('[data-kbq]').addEventListener('input', f, { signal }); } };
  E.escal = { t: 'Escalations', g: 'Automations', p: 'agent', d: 'The six handoff reasons, where each goes and whether the team gets alerted.', fn: () => `${nav('AI agent')}
    <div class="scroll">${head('Escalations', 'When the agent hands a chat to a person')}
      <div class="es7">${REASONS.map(([k, t, s, i, c, team, al]) => `<div class="es7-i" data-sheet="reason" data-arg="${k}">${ic(i, c, c + '18', true)}<div><b>${t}</b><small>${s}</small><span>${ph('arrow-bend-down-right', 12)} ${team}${al ? ` · ${ph('bell-simple', 12, true)} alert` : ''}</span></div><code>${k}</code></div>`).join('')}</div>
      <div class="gf7">Codes show in reports and in the chat so your team knows why.</div><div style="height:40px"></div></div><div class="home-ind"></div>` };
  E.followup = { t: 'Follow-up', g: 'Automations', p: 'agent', d: 'One automatic nudge when a customer goes quiet, with timing and message.', fn: () => `${nav('AI agent')}
    <div class="scroll">${head('Follow-up', 'One friendly nudge when a customer goes quiet')}
      <div class="fu7"><b class="tnum">2</b><span>follow-ups sent this month<br><em>1 customer replied</em></span></div>
      ${grp('', row({ t: 'Send a follow-up', tog: true }))}
      <div class="gl7">If no reply after</div><div class="pd7">${pills('fua', ['2 hours', '6 hours', '20 hours'], '20 hours')}</div>
      <div class="gf7 tight">WhatsApp lets you reply for free within 24 hours, so stay under that.</div>
      <div class="fm7">${area('Message', 'هلا 👋 حاب نكمل حجز موعدك؟ نقدر نساعدك بأي وقت.', { rows: 3, dir: 'rtl' })}</div>
      ${grp('', row({ t: 'Only during clinic hours', tog: true }))}${save()}<div style="height:30px"></div></div><div class="home-ind"></div>` };
  const AIR = [[/سعر|price|فينير|veneer/i, 'الفينير 1000 ريال للسن والايماكس 1500 ريال للسن. تحب أحجز لك استشارة؟'], [/فرع|branch|وين/i, 'عندنا 3 فروع في الرياض: العليا، الملقا، والنسيم. أي فرع أقرب لك؟'], [/موظف|human|person|شخص/i, null], [/ألم|نزيف|emergency/i, 'إذا عندك ألم شديد أو نزيف، اتصل على 997 فوراً.'], [/.*/, 'أكيد! وش اليوم والوقت المناسب لك؟']];
  E.testchat = { t: 'Test chat', g: 'Automations', p: 'agent', d: 'Talk to the agent before customers do. It answers from the knowledge base and shows when it would hand off.', fn: () => `${nav('AI agent', `<button class="edit5" data-reset7>Reset</button>`)}
    <div class="chat tc7"><div class="c-bar"><span class="st"><i class="ai"></i>Test mode · nothing is sent</span></div>
      <div class="scroll c-thread" data-tc><div class="day"><span>Try asking about prices, branches or a person</span></div>
        <div class="b bot first last"><div class="bx"><span class="tx" dir="rtl">مرحباً بكم في عيادات الفارابي الطبية 🌿 كيف نقدر نساعدك؟</span><span class="bm"><time>now</time></span></div></div></div>
      <div class="hs c-tools pdx7">${['كم سعر الفينير؟', 'وين فروعكم؟', 'ابي اكلم موظف'].map(q => `<button class="tl" data-tq="${q}" dir="rtl">${q}</button>`).join('')}</div>
      <div class="c-comp"><div class="c-in"><div class="c-field"><textarea rows="1" placeholder="Write as a customer" dir="auto"></textarea></div><button class="c-send" data-tsend>${ph('arrow-up', 20)}</button></div></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => {
      const th = scr.querySelector('[data-tc]'), ta = scr.querySelector('.tc7 textarea'), comp = scr.querySelector('.tc7 .c-comp');
      const add = (k, x, cls = '') => { const d = document.createElement('div'); d.className = `b ${k} first last pop ${cls}`; d.innerHTML = `<div class="bx"><span class="tx" dir="auto">${esc(x)}</span><span class="bm"><time>now</time></span></div>`; th.appendChild(d); th.scrollTo({ top: th.scrollHeight, behavior: 'smooth' }); };
      const ask = q => { if (!q.trim()) return; add('in', q); ta.value = ''; comp.classList.remove('has');
        const ty = document.createElement('div'); ty.className = 'typing'; ty.innerHTML = '<span></span><span></span><span></span>'; setTimeout(() => { th.appendChild(ty); th.scrollTop = th.scrollHeight; }, 300);
        setTimeout(() => { ty.remove(); const r = AIR.find(([re]) => re.test(q)); if (r[1]) add('bot', r[1]); else { const ev = document.createElement('div'); ev.className = 'ev pop'; ev.innerHTML = `${ph('arrow-bend-down-right', 13)}<span>Would hand off · <code>asked_for_human</code> → Support</span>`; th.appendChild(ev); add('bot', 'أكيد، بحولك لأحد الزملاء الحين 🙏'); } }, 1400); };
      scr.addEventListener('click', e => { const q = e.target.closest('[data-tq]'); if (q) ask(q.dataset.tq); if (e.target.closest('[data-tsend]')) ask(ta.value); if (e.target.closest('[data-reset7]')) { const keep = th.querySelector('.b.bot'); while (keep.nextSibling) keep.nextSibling.remove(); } }, { signal });
      ta.addEventListener('input', () => comp.classList.toggle('has', !!ta.value.trim()), { signal });
      ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(ta.value); } }, { signal });
    } };

  // ---------- Reports ----------
  const DAYS = Array.from({ length: 31 }, (_, i) => { const d = new Date(2026, 10, 4 + i); return `${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]}`; });
  const ACTIVE = [8, 7, 7, 15, 15, 16, 13, 5, 9, 6, 10, 11, 10, 12, 8, 9, 6, 11, 15, 12, 17, 10, 17, 8, 13, 28, 53, 55, 48, 35, 9];
  const NEWWA = [6, 8, 6, 13, 10, 11, 15, 3, 8, 6, 10, 7, 7, 11, 3, 7, 5, 10, 11, 7, 11, 6, 14, 5, 9, 23, 41, 44, 34, 19, 5];
  const CONS = ACTIVE.map((a, i) => [0, Math.round(a * 6.4), Math.round(a * 6.9 + (i % 3) * 4)]);
  const rfilter = (extra = '') => `<div class="rf7"><button class="rf7-b" data-sheet="range" data-rangel>4 Nov – 4 Dec 2026 ${ph('caret-down', 13)}</button>${extra}<button class="rf7-i" data-sheet="csv">${ph('download-simple', 18)}</button></div>`;
  const repNav = cur => `<div class="hs rn7">${[['insights', 'Conversations'], ['rep-camp', 'Campaigns'], ['rep-cont', 'Contacts'], ['rep-cons', 'Consumption'], ['rep-ai', 'AI agent']].map(([k, t]) => `<button class="${k === cur ? 'on' : ''}" ${k === cur ? '' : `data-repgo="${k}"`}>${t}</button>`).join('')}</div>`;
  window.REPNAV7 = repNav; window.RFILTER7 = rfilter;
  const bars = (vals, color, h = 120, lab = true) => { const mx = Math.max(...vals); return `<div class="br7" style="height:${h}px">${vals.map((v, i) => `<i style="--h:${v / mx};--c:${color};--d:${i * 15}ms" title="${DAYS[i]}: ${v}"></i>`).join('')}</div>${lab ? `<div class="ih6-ax dk"><span>4 Nov</span><span>19 Nov</span><span>4 Dec</span></div>` : ''}`; };
  const repPage = (cur, title, body) => `${nav('Insights')}<div class="scroll">${head(title)}${repNav(cur)}${body}<div style="height:40px"></div></div><div class="home-ind"></div>`;
  const repInit = () => {};
  E['rep-camp'] = { t: 'Campaign reports', g: 'Insights', p: 'insights', d: 'Sent, read, reply and opt-out ratios. No broadcasts went out in this range, so it says so and offers All time.', init: (scr, signal) => scr.addEventListener('sel7', e => { if (e.detail.key === 'crng') scr.querySelectorAll('[data-cr]').forEach(x => x.classList.toggle('hide', x.dataset.cr !== e.detail.v)); }, { signal }), fn: () => repPage('rep-camp', 'Campaigns', `${rfilter()}
    <div class="pd7 mb7">${seg('crng', [['range', 'This range'], ['all', 'All time']], 'range')}</div>
    <div data-cr="range">${empty('megaphone-simple', 'No broadcasts in this range', 'The last one went out on 12 Jul 2026')}</div>
    <div data-cr="all" class="hide"><div class="kp7">${[['Sent', '8'], ['Delivered', '88%'], ['Read', '63%'], ['Replied', '13%'], ['Opt-outs', '0'], ['Campaigns', '4']].map(([a, b]) => `<div><span>${a}</span><b class="tnum">${b}</b></div>`).join('')}</div>
      <div class="card6"><div class="card6-h"><b>Delivery by campaign</b><small>Green delivered, red failed</small></div>${[['test broadcast', 1, 1], ['TEST AGAIN', 2, 0], ['muba test', 1, 0], ['Follow up', 3, 0]].map(([n, ok, bad]) => `<div class="hb7"><span>${n}</span><div><i class="ok" style="flex:${ok}"></i>${bad ? `<i class="bad" style="flex:${bad}"></i>` : ''}<em style="flex:${4 - ok - bad}"></em></div><b class="tnum">${ok}/${ok + bad}</b></div>`).join('')}</div>
      <div class="gf7">Click-through and revenue aren’t available for WhatsApp campaigns. Read and reply figures are sample data.</div></div>`) };
  E['rep-cont'] = { t: 'Contact reports', g: 'Insights', p: 'insights', d: 'Active contacts as a heat strip, new WhatsApp contacts as bars, and where contacts come from.', init: repInit, fn: () => repPage('rep-cont', 'Contacts', `${rfilter()}
    <div class="card6"><div class="card6-h"><b>Active contacts</b><small>Each square is a day. Darker means busier.</small></div>
      <div class="hm7">${ACTIVE.map((v, i) => `<i style="--a:${(v / 55).toFixed(2)}" title="${DAYS[i]}: ${v}"></i>`).join('')}</div><div class="hm7-l"><span>Quiet</span><i></i><span>55 on 1 Dec</span></div></div>
    <div class="card6"><div class="card6-h"><b>New WhatsApp contacts</b><small>${NEWWA.reduce((a, b) => a + b, 0)} in 30 days</small></div>${bars(NEWWA, '#25D366', 110)}</div>
    <div class="card6"><div class="card6-h"><b>Contacts source</b></div><div class="dn7"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" class="trk"/><circle cx="60" cy="60" r="48" class="val" style="--p:.985"/></svg><div><b class="tnum">1.0K</b><small>contacts</small></div></div>
      <div class="lg7"><span><i style="background:#25D366"></i>Messaged you <b>1,013</b></span><span><i style="background:#4F5BD5"></i>Imported <b>14</b></span></div></div>`) };
  E['rep-cons'] = { t: 'Consumption', g: 'Insights', p: 'insights', d: 'WhatsApp messages by category (stacked) and paid AI messages, as on the web.', init: (scr, signal) => { repInit(scr, signal); scr.addEventListener('sel7', e => { if (e.detail && e.detail.key === 'ccat') scr.querySelectorAll('.sb7 i').forEach(i => i.style.opacity = e.detail.v === 'All' || i.dataset.k === e.detail.v ? '' : '.15'); }, { signal }); }, fn: () => { const mx = Math.max(...CONS.map(c => c[0] + c[1] + c[2])); const tot = CONS.reduce((a, c) => a + c[1] + c[2], 0); return repPage('rep-cons', 'Consumption', `${rfilter()}
    <div class="ih6"><span class="ih6-l">WhatsApp messages · 30 days</span><b class="ih6-n tnum">${tot.toLocaleString()}</b><span class="ih6-d dim">Inbound ${CONS.reduce((a, c) => a + c[2], 0).toLocaleString()} · Conversation ${CONS.reduce((a, c) => a + c[1], 0).toLocaleString()} · Broadcasts 0</span>
      <div class="sb7">${CONS.map((c, i) => `<div title="${DAYS[i]}"><i data-k="Inbound" style="height:${c[2] / mx * 100}%;background:#FF9F5A"></i><i data-k="Conversation" style="height:${c[1] / mx * 100}%;background:#5BE09A"></i></div>`).join('')}</div><div class="ih6-ax"><span>4 Nov</span><span>4 Dec</span></div></div>
    <div class="pd7">${pills('ccat', ['All', 'Inbound', 'Conversation', 'Broadcasts'], 'All')}</div>
    <div class="card6"><div class="card6-h"><b>Paid AI messages</b><small>Messages the agent sent on the paid plan</small></div><div class="zr7"><b class="tnum">0</b><span>All AI replies this month were within the free allowance.</span></div></div>
    <div class="gf7">Daily split by category is estimated from totals (sample data).</div>`); } };
  E['rep-ai'] = { t: 'AI agent reports', g: 'Insights', p: 'insights', d: 'AI chats, resolved, handed off, spam and follow-ups; a timeline, handoffs by reason and booking outcomes.', init: repInit, fn: () => repPage('rep-ai', 'AI agent', `${rfilter()}
    <div class="kp7">${[['AI chats', '2'], ['Resolved', '50%'], ['Handed off', '1'], ['Spam', '0'], ['Follow-ups', '2'], ['Avg reply', '4s']].map(([a, b]) => `<div><span>${a}</span><b class="tnum">${b}</b></div>`).join('')}</div>
    <div class="card6"><div class="card6-h"><b>Resolved vs handed off</b><small>Each dot is one chat</small></div><div class="tl7">${DAYS.map((d, i) => `<span>${i === 0 ? '<i class="bad" title="4 Nov · handed off"></i>' : i === 25 ? '<i class="ok" title="29 Nov · resolved"></i>' : ''}</span>`).join('')}</div><div class="ih6-ax dk"><span>4 Nov</span><span>4 Dec</span></div><div class="lg7"><span><i style="background:#2FBF71"></i>Resolved <b>1</b></span><span><i style="background:#FF5A5F"></i>Handed off <b>1</b></span></div></div>
    <div class="card6"><div class="card6-h"><b>Handoffs by reason</b></div><div class="why6-r"><span>OpenAI usage limit reached</span><b>1</b></div><div class="why6-b"><i style="width:100%"></i></div></div>
    <div class="card6"><div class="card6-h"><b>Booking outcomes</b><small>Actions the agent tried and whether they worked</small></div><div class="ot7"><div class="h"><span>Action</span><span>Done</span><span>Failed</span><span>Rate</span></div>${['Book', 'Cancel', 'Reschedule'].map(a => `<div><span>${a}</span><span class="ok">0</span><span>0</span><span>—</span></div>`).join('')}</div></div>`) };

  // ---------- Settings ----------
  const CHANNELS = [
    { k: 'wa', t: 'WhatsApp', id: '+966 11 520 0000', s: 'Cloud API business number', bot: false, kv: [['Display name', 'Farabi Clinics'], ['Quality', 'High'], ['Messaging limit', '1,000 / day']] },
    { k: 'web', t: 'Web chat', id: 'farabiclinics.com', s: 'Website widget visitors', bot: true, kv: [['Widget', 'Installed'], ['Visitors today', '41']] },
    { k: 'fb', t: 'Facebook Messenger', id: 'Farabi Clinics page', s: 'Page direct messages', bot: false, kv: [['Page', 'Farabi Clinics'], ['Followers', '12.4K']] },
    { k: 'ig', t: 'Instagram Direct', id: '@farabiclinics', s: 'Instagram DMs', bot: false, kv: [['Account', '@farabiclinics'], ['Followers', '38.1K']] },
  ];
  const INTEG = [
    { k: 'openai', t: 'OpenAI', s: 'Powers the AI agent', st: 'Limit reached', i: 'sparkle', c: '#10A37F', key: 'k3Qx' },
    { k: 'meta', t: 'Meta Business', s: 'WhatsApp, Instagram and Messenger', st: 'Connected', i: 'meta-logo', c: '#0866FF', key: '91Aa' },
    { k: 'his', t: 'Clinic booking system', s: 'Lets the bot see and book slots', st: 'Connected', i: 'calendar-check', c: '#2F8F7E', key: 'p0Ze' },
    { k: 'smtp', t: 'Email (SMTP)', s: 'Sends the daily performance email', st: 'Connected', i: 'envelope-simple', c: '#C07A2A', key: 'mL2s' },
  ];
  const SETS = [
    ['Workspace', [['general', 'sliders-horizontal', 'General', 'Name, time zone, clinic hours'], ['billing', 'credit-card', 'Billing', 'Growth plan · renews 1 Jan']]],
    ['Team', [['users', 'users', 'Users', '5 people'], ['teams', 'users-three', 'Teams', '3 teams']]],
    ['Inbox', [['templates', 'file-text', 'Templates', '2 approved · 1 pending · 1 rejected'], ['quickreplies', 'lightning', 'Quick replies', '5 shortcuts'], ['topics', 'tag', 'Topics', '8 tags']]],
    ['Channels', [['channels', 'plugs-connected', 'Channels', '4 connected'], ['webchat', 'chat-teardrop-dots', 'Web chat', 'Widget look and greeting'], ['integrations', 'puzzle-piece', 'Integrations', 'OpenAI needs attention']]],
    ['Your account', [['account', 'user-circle', 'Account', 'Name, email, password'], ['notifset', 'bell-simple', 'Notifications', 'Push, sound, daily email']]],
  ];
  E.settings = { t: 'Settings', g: 'Settings & account', d: 'Opens from your avatar on every tab. Your status (Online / Busy / Offline) at the top, then every web settings section.', fn: () => `${nav('Back')}
    <div class="scroll">
      <div class="pf7"><span class="avw">${av('S', '#2F8F7E', 60, 22)}<i class="on7x ${ST.status}"></i></span><div><b dir="rtl">ساره زيد</b><small dir="ltr">sara.zaid@farabiclinics.com</small><small>Agent · Support</small></div>
        <button class="st7b" data-sheet="status"><i class="on7x ${ST.status}"></i><span data-stl>${STATUS[ST.status][0]}</span>${ph('caret-down', 12)}</button></div>
      <div class="qk7"><button data-open="reviews">${ph('star', 20)}<span>Reviews</span><b dir="ltr">99+</b></button><button data-sheet="lang">${ph('translate', 20)}<span data-noi18n>${window.I18N && I18N.lang === 'ar' ? 'العربية' : 'English'}</span></button><button data-open="notifs">${ph('bell-simple', 20)}<span>Activity</span><b>4</b></button></div>
      ${SETS.map(([l, items]) => grp(l, items.map(([k, i, t, s]) => row({ i: ic(i), t, s, open: k, cls: k === 'integrations' ? 'warn7' : '' })).join(''))).join('')}
      ${grp('App', row({ i: ic('arrows-clockwise', '#17844A', '#E8F6EE'), t: 'App update', s: `Version ${window.APP_VERSION ? APP_VERSION.name : ''} · check for a new design`, open: 'appupdate' }))}
      ${grp('', row({ i: ic('sign-out', '#C8282E', '#FFECEC'), t: 'Sign out', sheet: 'signout', chev: false, cls: 'red7' }))}
      <div class="gf7 c7">Farabi Social · v${window.APP_VERSION ? APP_VERSION.name : ''} full app</div><div style="height:40px"></div></div><div class="home-ind"></div>` };
  const NOTIFS = [
    ['user-plus', '#4F5BD5', 'Inspiringgg was assigned to you', 'Support · Instagram', '19:20', 'chat', true],
    ['sparkle', '#8B5CF6', 'AI agent handed a chat to your team', 'OpenAI usage limit reached', '30 Nov', 'rep-ai', true],
    ['users-three', '#B4232A', '53 chats are waiting unassigned', 'Oldest is 11 hours old', '09:00', 'inbox', true],
    ['x-circle', '#D70015', 'test broadcast · 1 message failed', 'WhatsApp Business account issue', '12 Jul', 'campaign', true],
    ['envelope-simple', '#C07A2A', 'Daily performance email sent', 'To 2 people', '08:00', 'notifset', false],
    ['address-book', '#2F8F7E', '44 new WhatsApp contacts', 'Busiest day this month', '1 Dec', 'rep-cont', false],
  ];
  E.notifs = { t: 'Activity', g: 'Settings & account', p: 'settings', d: 'Your notifications: assignments, handoffs, waiting chats and failed broadcasts. Each one opens where it happened.', fn: () => `${nav('Settings', `<button class="edit5" data-readall>Read all</button>`)}
    <div class="scroll">${head('Activity')}<div class="nf7">${NOTIFS.map(([i, c, t, s, tm, go, un], k) => `<div class="nf7-i ${un ? 'un' : ''}" data-open="${go}" style="--d:${k * 40}ms">${ic(i, c, c + '18', true)}<div><b>${t}</b><small>${s}</small></div><time>${tm}</time></div>`).join('')}</div>
      <button class="add7 ctr" data-open="notifset">${ph('gear-six', 15)} Notification settings</button><div style="height:40px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => scr.addEventListener('click', e => { if (e.target.closest('[data-readall]')) { scr.querySelectorAll('.nf7-i.un').forEach(x => x.classList.remove('un')); toast('All caught up'); } }, { signal }) };
  E.general = { t: 'General', g: 'Settings & account', p: 'settings', d: 'Workspace name, time zone and clinic hours (used by Out of hours and away messages).', fn: () => `${nav('Settings')}
    <div class="scroll fm7">${head('General')}${field('Workspace name', 'Farabi Clinics')}${field('Website', 'https://farabiclinics.com/ar/', '', { dir: 'ltr' })}
      ${grp('Region', row({ t: 'Time zone', v: 'Asia/Riyadh', toast: 'Clinic time' }) + row({ t: 'Week starts on', v: 'Saturday', toast: 'Saudi week' }) + row({ t: 'Default language', v: window.I18N && I18N.lang === 'ar' ? 'العربية' : 'English', sheet: 'lang' }))}
      ${grp('Clinic hours', ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(d => row({ t: d, v: d === 'Friday' ? '<span class="red7t">Closed</span>' : '09:00 – 21:00', sheet: 'hours', arg: d })).join(''), 'Used by “Out of hours” and the away message.')}
      ${save()}<div style="height:30px"></div></div><div class="home-ind"></div>` };
  E.billing = { t: 'Billing', g: 'Settings & account', p: 'settings', d: 'Plan, seats, WhatsApp credit and OpenAI usage (the limit that caused the handoff), and invoices.', fn: () => `${nav('Settings')}
    <div class="scroll">${head('Billing')}
      <div class="pl7c"><span>Current plan</span><b>Growth</b><small>SAR 1,200 / month · renews 1 Jan 2027</small><div class="pl7s"><div><b class="tnum">5 / 10</b><span>seats</span></div><div><b class="tnum">4</b><span>channels</span></div><div><b class="tnum">∞</b><span>contacts</span></div></div><button data-toast="Plans come next">Change plan</button></div>
      <div class="card6"><div class="card6-h"><b>WhatsApp credit</b><small>Meta charges per conversation</small></div><div class="us7-r"><span>SAR 312 left</span><b class="tnum">of 500</b></div><div class="ub7"><i style="width:62%"></i></div><button class="lnk7" data-toast="Top up opens in Meta">Top up ${ph('caret-right', 12)}</button></div>
      <div class="card6 warnc"><div class="card6-h"><b>OpenAI usage</b><small>Limit reached on 30 Nov</small></div><div class="us7-r"><span>$50.00</span><b class="tnum">of $50.00</b></div><div class="why6-b"><i style="width:100%"></i></div><button class="lnk7" data-sheet="integ" data-arg="openai">Fix it ${ph('caret-right', 12)}</button></div>
      ${grp('Invoices', [['Dec 2026', 'SAR 1,200', 'Paid'], ['Nov 2026', 'SAR 1,200', 'Paid'], ['Oct 2026', 'SAR 1,200', 'Paid']].map(([m, a, s]) => row({ i: ic('receipt'), t: m, s, v: a, toast: 'Invoice PDF saved' })).join(''))}<div style="height:30px"></div></div><div class="home-ind"></div>` };
  E.users = { t: 'Users', g: 'Settings & account', p: 'settings', d: 'Everyone in the workspace with role, team and live status. Invite and edit happen in sheets.', fn: () => `${nav('Settings', `<button class="edit5" data-sheet="invite">Invite</button>`)}
    <div class="scroll">${head('Users', '5 people · 3 online')}
      <div class="hs chips" data-sel="urf">${['Everyone', 'Admins', 'Supervisors', 'Agents'].map((c, i) => `<span class="chip ${i ? '' : 'on'}" data-v="${c}">${c}</span>`).join('')}</div>
      <div class="g7">${USERS.map(u => row({ i: `<span class="avw">${avu(u, 40, 15)}${dot(u.on)}</span>`, t: `<span dir="auto">${u.n}</span>` + (u.me ? ' <em class="you7">You</em>' : ''), s: `${u.r} · ${u.tm}`, v: u.open ? `${u.open} open` : '', sheet: 'user', arg: u.n, cls: 'ur7', right: '' }).replace('class="r7 ur7"', `class="r7 ur7" data-r="${u.r}"`)).join('')}</div>
      <div class="sv7"><button class="cta6 sec" data-sheet="invite">${ph('user-plus', 18)} Invite a teammate</button></div><div style="height:30px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => scr.addEventListener('sel7', e => { const m = { Everyone: '', Admins: 'Admin', Supervisors: 'Supervisor', Agents: 'Agent' }[e.detail.v]; scr.querySelectorAll('.ur7').forEach(r => r.classList.toggle('hide', !!m && r.dataset.r !== m)); }, { signal }) };
  E.teams = { t: 'Teams', g: 'Settings & account', p: 'settings', d: 'Support, Call Canter and Farabi Medical Branches with members and open chats. Tap to manage members and assignment.', fn: () => `${nav('Settings', `<button class="edit5" data-toast="New team">Add</button>`)}
    <div class="scroll">${head('Teams')}<div class="tm7">${TEAMS.map(([n, c, i, col, m]) => `<div class="tm7-c" data-sheet="team" data-arg="${n}">${ic(i, col, col + '1A', true)}<b>${n}</b><span class="stk7">${USERS.slice(0, m).map(u => avu(u, 26, 10)).join('')}</span><div class="tm7-s"><span><b class="tnum">${c}</b> open</span><span>${m} members</span></div></div>`).join('')}</div><div style="height:30px"></div></div><div class="home-ind"></div>` };
  E.templates = { t: 'Templates', g: 'Settings & account', p: 'settings', d: 'WhatsApp templates with Meta’s review status; tap to preview the message as the customer sees it.', fn: () => `${nav('Settings', `<button class="edit5" data-open="newtpl">New</button>`)}
    <div class="scroll">${head('Templates', 'WhatsApp messages approved by Meta')}
      <div class="hs chips" data-sel="tpf">${['All', 'Approved', 'Pending', 'Rejected'].map((c, i) => `<span class="chip ${i ? '' : 'on'}" data-v="${c}">${c}</span>`).join('')}</div>
      <div class="tl7x">${TPLS.map(t => `<div class="tq7 row7" data-sheet="viewtpl" data-arg="${t.k}" data-st="${t.st}"><div class="tp6-prev" ${t.rtl ? 'dir="rtl"' : ''}><p>${t.h ? `<b>${t.h}</b><br>` : ''}${esc(t.b).replace(/\*([^*\n]+)\*/g, '<b>$1</b>').replace(/_([^_\n]+)_/g, '<i>$1</i>').replace(/~([^~\n]+)~/g, '<s>$1</s>').replace(/\{\{(\d)\}\}/g, '<u>{{$1}}</u>')}</p></div><span><b>${t.k}</b><small>${t.cat} · ${t.lang}</small>${stPill(t.st)}</span></div>`).join('')}</div><div class="sv7"><button class="cta6 sec" data-open="newtpl">${ph('plus', 18)} Create a template</button></div><div style="height:30px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => scr.addEventListener('sel7', e => scr.querySelectorAll('[data-st]').forEach(r => r.classList.toggle('hide', e.detail.v !== 'All' && r.dataset.st !== e.detail.v)), { signal }) };
  E.quickreplies = { t: 'Quick replies', g: 'Settings & account', p: 'settings', d: 'Shortcuts your team types after / in a chat, with how often each is used.', fn: () => `${nav('Settings', `<button class="edit5" data-sheet="qr">Add</button>`)}
    <div class="scroll">${head('Quick replies', 'Type / in any chat')}<div class="g7">${QRS.map(([k, t, n]) => row({ t: `<code class="sc7">/${k}</code>`, s: t, sdir: 'rtl', v: `${n}×`, sheet: 'qr', arg: k })).join('')}</div><div style="height:30px"></div></div><div class="home-ind"></div>` };
  E.topics = { t: 'Topics', g: 'Settings & account', p: 'settings', d: 'Tags used on chats and contacts, sized by how often they’re used.', fn: () => { const mx = Math.max(...TOPICS.map(t => t[2])); return `${nav('Settings', `<button class="edit5" data-sheet="topic">Add</button>`)}
    <div class="scroll">${head('Topics', 'Tags for chats and contacts')}<div class="tp7">${TOPICS.map(([n, c, k]) => `<div class="tp7-r" data-toast="${n}: ${k} chats"><span class="tp7-n"><i style="background:${c}"></i>${n}</span><div class="tp7-b"><i style="width:${k / mx * 100}%;background:${c}"></i></div><b class="tnum">${k}</b></div>`).join('')}</div><div style="height:30px"></div></div><div class="home-ind"></div>`; } };
  E.channels = { t: 'Channels', g: 'Settings & account', p: 'settings', d: 'The four connected channels with their number, page or account. Tap for details, the bot switch and disconnect.', fn: () => `${nav('Settings')}
    <div class="scroll">${head('Channels', '4 connected')}<div class="ch7">${CHANNELS.map(c => `<div class="ch7-c" data-sheet="channel" data-arg="${c.k}"><span class="chl7">${chb(c.k)}</span><div><b>${c.t}</b><small dir="ltr">${c.id}</small></div>${stPill('Connected')}</div>`).join('')}</div>
      <button class="add7 ctr" data-toast="Connecting happens in Meta">${ph('plus', 15)} Connect a channel</button><div style="height:30px"></div></div><div class="home-ind"></div>` };
  E.webchat = { t: 'Web chat', g: 'Settings & account', p: 'settings', d: 'Live preview of the website widget. Colour, greeting and side update the preview as you change them.', fn: () => `${nav('Settings')}
    <div class="scroll">${head('Web chat', 'The chat bubble on farabiclinics.com')}
      <div class="wc7 ${ST.wcPos}" style="--wc:${ST.wcColor}"><div class="wc7-site"><i></i><i></i><i class="s"></i><i></i><i class="s"></i></div><div class="wc7-pop"><div class="wc7-h"><b>Farabi Clinics</b><small>Usually replies in minutes</small></div><p dir="rtl" data-wcg>${esc(ST.wcGreet)}</p></div><span class="wc7-btn">${ph('chat-circle-dots', 24, true)}</span></div>
      <div class="gl7">Colour</div><div class="sw7 pad7" data-sel="wcColor">${['#B4232A', '#2F8F7E', '#4F5BD5', '#17131A', '#C07A2A', '#2E8BF0'].map(c => `<button data-v="${c}" class="${c === ST.wcColor ? 'on' : ''}" style="--c:${c}"></button>`).join('')}</div>
      <div class="fm7">${field('Greeting', ST.wcGreet, '', { dir: 'rtl', name: 'greet' })}</div>
      <div class="gl7">Position</div><div class="pd7">${seg('wcPos', [['left', 'Left'], ['right', 'Right']], ST.wcPos)}</div>
      ${grp('', row({ t: 'Show on phones', tog: true }) + row({ t: 'Ask for name and phone first', tog: false }))}
      ${grp('Install', row({ i: ic('code'), t: 'Copy install code', s: 'Paste before &lt;/body&gt; on your site', toast: 'Code copied', chev: false }))}<div style="height:30px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => { const w = scr.querySelector('.wc7'); scr.addEventListener('sel7', e => { if (e.detail.key === 'wcColor') w.style.setProperty('--wc', e.detail.v); if (e.detail.key === 'wcPos') { w.classList.remove('left', 'right'); w.classList.add(e.detail.v); } }, { signal }); scr.querySelector('[name=greet]').addEventListener('input', e => { ST.wcGreet = e.target.value; scr.querySelector('[data-wcg]').textContent = e.target.value; }, { signal }); } };
  E.integrations = { t: 'Integrations', g: 'Settings & account', p: 'settings', d: 'OpenAI (limit reached, flagged), Meta, the clinic booking system and email.', fn: () => `${nav('Settings')}
    <div class="scroll">${head('Integrations')}<div class="ch7">${INTEG.map(I => `<div class="ch7-c ${I.st !== 'Connected' ? 'warnb' : ''}" data-sheet="integ" data-arg="${I.k}">${ic(I.i, I.c, I.c + '1A', true)}<div><b>${I.t}</b><small>${I.s}</small></div>${stPill(I.st)}</div>`).join('')}</div><div style="height:30px"></div></div><div class="home-ind"></div>` };
  E.account = { t: 'Account', g: 'Settings & account', p: 'settings', d: 'Your name, email and phone, password change in a sheet, and sign out.', fn: () => `${nav('Settings')}
    <div class="scroll fm7"><div class="uh7 top">${av('S', '#2F8F7E', 76, 28)}<button class="lnk7" data-toast="Photo picker opens on your phone">Change photo</button></div>
      ${field('Name', 'ساره زيد', '', { dir: 'rtl' })}${field('Email', 'sara.zaid@farabiclinics.com', '', { ro: true, dir: 'ltr', hint: 'Ask an admin to change your email' })}${field('Phone', '+966 55 012 3344', '', { dir: 'ltr', type: 'tel' })}
      ${grp('Security', row({ i: ic('key'), t: 'Change password', sheet: 'pw' }) + row({ i: ic('fingerprint'), t: 'Unlock with Face ID or fingerprint', tog: true }))}
      ${grp('App', row({ i: ic('arrows-clockwise', '#17844A', '#E8F6EE'), t: 'App update', s: `Version ${window.APP_VERSION ? APP_VERSION.name : ''} · check for a new design`, open: 'appupdate' }))}
      ${grp('', row({ i: ic('sign-out', '#C8282E', '#FFECEC'), t: 'Sign out', sheet: 'signout', chev: false, cls: 'red7' }))}${save()}<div style="height:30px"></div></div><div class="home-ind"></div>` };
  E.notifset = { t: 'Notifications', g: 'Settings & account', p: 'settings', d: 'Push alerts, sound and vibration on the phone, plus the daily performance email with recipient chips, time and a test send.', fn: () => `${nav('Settings')}
    <div class="scroll">${head('Notifications', 'How Farabi Social alerts you')}
      ${grp('Message alerts', row({ i: ic('bell-ringing', '#B4232A', '#FBEAEB', true), t: 'Push notifications', s: 'New messages on chats assigned to you or waiting unassigned', tog: true }) + row({ i: ic('speaker-high'), t: 'Sound', s: 'A short chime', tog: true }) + row({ i: ic('vibrate'), t: 'Vibrate', tog: true }), 'Nothing alerts while you are Offline.')}
      ${grp('', row({ i: ic('envelope-simple', '#C07A2A', '#FBF1E6', true), t: 'Daily performance email', s: 'Each agent’s last 24 hours: assigned, closed, still open, average resolution', tog: true }))}
      <div class="gl7">Send to</div><div class="em7c" data-emails>${ST.emails.map(m => `<span>${m}<button data-rm="${m}">${ph('x', 11)}</button></span>`).join('')}<input placeholder="Add an email" dir="ltr" type="email" enterkeyhint="done"></div>
      <div class="gf7 tight">Only these addresses get the email.</div>
      <div class="gl7">Send at (clinic time)</div><div class="pd7">${pills('sendAt', ['07:00', '08:00', '09:00', '18:00'], ST.sendAt)}</div>
      <div class="sv7"><button class="cta6 sec" data-sendtest>${ph('paper-plane-right', 17)} Send a test to me</button></div><div class="gf7 c7">The test goes only to you.</div><div style="height:30px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => { const box = scr.querySelector('[data-emails]'), inp = box.querySelector('input');
      const add = () => { const v = inp.value.trim(); if (!/.+@.+\..+/.test(v)) { if (v) toast('That email doesn’t look right'); return; } ST.emails.push(v); const s = document.createElement('span'); s.innerHTML = `${esc(v)}<button data-rm="${esc(v)}">${ph('x', 11)}</button>`; box.insertBefore(s, inp); inp.value = ''; };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); } }, { signal }); inp.addEventListener('blur', add, { signal });
      scr.addEventListener('click', e => { const r = e.target.closest('[data-rm]'); if (r) { ST.emails = ST.emails.filter(m => m !== r.dataset.rm); r.parentElement.remove(); } if (e.target.closest('[data-sendtest]')) toast('Test email sent to sara.zaid@farabiclinics.com'); if (e.target === box) inp.focus(); }, { signal }); } };

  // ---------- order, parents, showcase groups ----------
  window.ORDER7 = ['inbox', 'search', 'compose', 'chat', 'chatinfo', 'contacts', 'addcontact', 'import', 'contact', 'editcontact', 'campaigns', 'campaign', 'builder', 'automations', 'flow', 'behav', 'agent', 'agentprofile', 'rules', 'knowledge', 'escal', 'followup', 'testchat', 'insights', 'rep-camp', 'rep-cont', 'rep-cons', 'rep-ai', 'settings', 'notifs', 'general', 'billing', 'users', 'teams', 'templates', 'newtpl', 'quickreplies', 'topics', 'channels', 'webchat', 'integrations', 'account', 'notifset'];
  window.TPLS7 = TPLS;
  window.UI7 = { nav, head, grp, ic, row, field, area, opts, pills, seg, save, tabs, esc, stPill }; window.TEAMS7 = TEAMS;
  window.PARENT7 = Object.fromEntries(Object.entries(E).filter(([, v]) => v.p).map(([k, v]) => [k, v.p]));
  window.GROUP7 = { inbox: 'Inbox', contacts: 'Contacts', campaigns: 'Campaigns', automations: 'Automations', insights: 'Insights', settings: 'Settings & account' };
})();
