/* Clinic Calm: the full, clickable app.
   Reuses icons, data and helpers from app.js (ic, P, CH, chBadge, convos, campaigns, statusBar, avatar, home, contact). */
(() => {
  Object.assign(P, {
    translate: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
    plug: '<path d="M12 22v-5"/><path d="M9 8V2M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/>',
    headset: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    flask: '<path d="M9 3h6M10 3v6L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20l-6-11V3"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    bot: '<rect x="3" y="8" width="18" height="12" rx="3"/><path d="M12 8V4M8 14h.01M16 14h.01"/>',
    flow: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M6 9v3a3 3 0 0 0 3 3h6"/>',
    upload: '<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M5 21h14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pencil: '<path d="M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
  });

  // ---------- small builders ----------
  const go = id => `data-go="${id}"`;
  const me = () => `<button class="me-btn" ${go('settings')} title="Profile & settings"><span>S</span><i></i></button>`;
  const rootHead = (title, right = '', sub = '') => `
    <div class="nav-a">${me()}<div class="nav-icons">${right}</div></div>
    <div class="scroll"><div class="lt-wrap"><h2 class="lt">${title}</h2>${sub}</div>`;
  const pushHead = (back, backTo, title = '', right = '') => `
    <div class="nav-push"><button class="nav-link" ${go(backTo)}>${ic('back', 24, 2.2)}${title.length > 13 ? '' : back}</button><b>${title}</b><span class="nav-r">${right}</span></div>`;
  const chev = () => `<span class="chev">${ic('chev', 15, 2.4)}</span>`;
  const tog = on => `<span class="toggle ${on ? 'on' : ''}"><i></i></span>`;
  const sq = (icon, color) => `<span class="sq" style="background:${color}">${ic(icon, 17, 2)}</span>`;
  const cell = ({ icon, color, label, value = '', to, right, sub, cls = '' }) =>
    `<div class="cell ${cls}" ${to ? go(to) : ''}>${icon ? sq(icon, color) : ''}<div class="cell-main"><span>${label}</span>${sub ? `<small>${sub}</small>` : ''}</div>${value ? `<span class="cell-v">${value}</span>` : ''}${right !== undefined ? right : chev()}</div>`;
  const group = (label, cells, foot = '') => `${label ? `<div class="grp-label">${label}</div>` : ''}<div class="grp">${cells.join('')}</div>${foot ? `<p class="grp-foot">${foot}</p>` : ''}`;

  const TABS = [['inbox', 'chats', 'Inbox', 53], ['contacts', 'users', 'Contacts'], ['campaigns', 'mega', 'Campaigns'], ['automations', 'spark', 'Automations'], ['insights', 'chart', 'Insights']];
  const tabbar = active => `<div class="tabbar">${TABS.map(([id, icn, label, badge], i) =>
    `<div class="tab ${i === active ? 'on' : ''}" ${go(id)}>${ic(icn, 24, i === active ? 2.1 : 1.7)}${badge ? `<b class="tb-badge">${badge}</b>` : ''}<span>${label}</span></div>`).join('')}</div>`;

  // ---------- 1. Inbox ----------
  function inboxScreen() {
    const rows = convos.map((cv, idx) => {
      const pre = cv.you ? `<em>You:</em> ` : '';
      const row = `
        <div class="row st-${cv.st} ${cv.sel ? 'sel' : ''}" ${go('chat')}>
          ${avatar(cv, 52)}
          <div class="row-main">
            <div class="row-top"><b dir="auto">${cv.n}</b>${cv.opt ? '<span class="opt">Opted out</span>' : ''}<time>${cv.t}</time></div>
            <div class="row-mid"><p dir="auto">${pre}${cv.msg}</p>${cv.un ? `<i class="unread">${cv.un}</i>` : ''}</div>
            <span class="to ${cv.st === 'unassigned' ? 'warn' : ''}">${cv.st === 'unassigned' ? 'Unassigned · ' : ''}<span dir="auto">${cv.to}</span></span>
          </div>
        </div>`;
      return `<div class="swipe-wrap ${idx === 3 ? 'demo-open' : ''}"><div class="swipe-acts"><span class="sa-assign">${ic('user', 20)}Assign</span><span class="sa-snooze">${ic('moon', 20)}Snooze</span><span class="sa-close">${ic('check', 20, 2.4)}Close</span></div><div class="swipe-row">${row}</div></div>`;
    }).join('');
    return `${statusBar()}
      ${rootHead('Inbox', `${ic('checks', 22)}<span ${go('new-message')}>${ic('pencil', 21)}</span>`, `<button class="scope">All teams ${ic('down', 14, 2.4)}</button>`)}
        <div class="searchbar" ${go('search')}>${ic('search', 17)}<span>Search name, phone or message</span>${ic('mic', 17)}</div>
        <div class="seg"><span>Mine <b>12</b></span><span class="on">Unassigned <b>53</b></span><span>All <b>960</b></span></div>
        <div class="chips"><span class="chip on" ${go('filters')}>Open ${ic('down', 12, 2.6)}</span><span class="chip">${chBadge('wa', 'xs')}WhatsApp</span><span class="chip">${chBadge('ig', 'xs')}Instagram</span><span class="chip">${chBadge('web', 'xs')}Web</span><span class="chip">${chBadge('fb', 'xs')}Messenger</span></div>
        <div class="list">${rows}</div>
      </div>
      ${tabbar(0)}${home()}`;
  }

  // ---------- 1b. Conversation ----------
  function chatScreen(sheet = false) {
    const items = [
      { k: 'in', t: '19:14', x: 'السلام عليكم، كم سعر الفينير؟' },
      { k: 'out', t: '19:15', x: 'وعليكم السلام، أهلاً بك في عيادات الفارابي 🌿 تقصد الفينير أو القشور؟' },
      { k: 'in', t: '19:16', x: 'والقشور؟' },
      { k: 'out', t: '19:16', q: 'والقشور؟', x: 'الفينير 1000 للسن والايماكس 1500 ريال للسن' },
      { k: 'in', t: '19:19', x: 'وش الفرق بينهم' },
      { k: 'note', t: '19:19', who: 'ساره زيد', x: 'Patient is comparing veneer prices. Ask Dr. Faisal (Olaya branch) to call back tomorrow.' },
      { k: 'out', t: '19:20', q: 'وش الفرق بينهم', x: 'الطبيب يفيدك بالفرق، اي فرع ومتى يناسبك موعد؟' },
    ];
    const msgs = items.map(m => {
      if (m.k === 'note') return `<div class="note-msg"><div class="note-h">${ic('lock', 12, 2.2)} Private note · <span dir="rtl">${m.who}</span></div><p>${m.x}</p><small>${m.t} · only your team sees this</small></div>`;
      const q = m.q ? `<div class="quote"><b>Inspiringgg</b><span dir="rtl">${m.q}</span></div>` : '';
      return `<div class="msg ${m.k}">${q}<div class="bub" dir="rtl">${m.x}</div><div class="meta">${m.t}${m.k === 'out' ? ic('checks', 13, 2.2) : ''}</div></div>`;
    }).join('');
    const cv = convos[0];
    const body = `
      <div class="chat-head">
        <button class="back" ${go('inbox')}>${ic('back', 26, 2.2)}<span>53</span></button>
        <div class="ch-tap" ${go('contact')}>${avatar(cv, 38)}
          <div class="ch-id"><b>Inspiringgg ${chBadge('ig', 'xs')}</b><small><i class="dot open"></i>Open · Assigned to you</small></div></div>
        <button class="icon-btn" title="Close conversation">${ic('check', 21, 2.2)}</button><button class="icon-btn" ${go('chat-actions')}>${ic('more', 21, 2.4)}</button>
      </div>
      <div class="scroll thread"><div class="day"><span>Today</span></div>
        <div class="sys"><span>Bot handed over · Assigned to <span dir="rtl">ساره زيد</span></span></div>
        ${msgs}</div>
      <div class="composer-a">
        <div class="cmp-tools"><span class="ct ai">${ic('spark', 14, 2)} AI reply</span><span class="ct">${ic('translate', 14, 2)} Translate</span><span class="ct">${ic('bolt', 14, 2)} Quick replies</span><span class="ct">${ic('file', 14, 2)} Template</span></div>
        <div class="cmp-row">
          <button class="cmp-plus">${ic('plus', 22, 2)}</button>
          <div class="cmp-box"><div class="cmp-mode"><span class="on">Reply</span><span>Note</span></div><span class="ph">Message Inspiringgg…</span></div>
          <button class="send">${ic('send', 18, 2.6)}</button>
        </div>
      </div>`;
    if (!sheet) return `${statusBar()}${body}${home()}`;
    return `${statusBar()}<div class="dim-wrap">${body}</div>
      <div class="scrim" ${go('chat')}></div>
      <div class="action-sheet">
        <div class="as-group">
          <div class="as-title"><b>Inspiringgg</b><small>Instagram · Open · Assigned to you</small></div>
          <div class="as-item" ${go('chat')}>${ic('user', 20)}<span>Assign to…</span><small dir="rtl">ساره زيد</small></div>
          <div class="as-item">${ic('users', 20)}<span>Move to team</span><small>Support</small></div>
          <div class="as-item">${ic('tag', 20)}<span>Add tag or topic</span></div>
          <div class="as-item">${ic('moon', 20)}<span>Snooze</span><small>1h · Tomorrow · Pick…</small></div>
          <div class="as-item">${ic('spark', 20)}<span>Hand back to AI agent</span></div>
          <div class="as-item">${ic('msg', 20)}<span>Mark as unread</span></div>
          <div class="as-item red">${ic('check', 20, 2.4)}<span>Close conversation</span></div>
        </div>
        <div class="as-group as-cancel" ${go('chat')}>Cancel</div>
      </div>${home()}`;
  }

  // ---------- 2. Contacts ----------
  const people = [
    { n: 'Inspiringgg', i: 'L', c: 'ig', av: 0, id: 'Instagram', m: 20, t: '1h' },
    { n: 'Customer', i: '·', c: 'wa', av: 1, id: '+966 55 490 ••••', m: 3, t: '2h' },
    { n: 'نسرين مهند الشريف', i: 'نم', c: 'wa', av: 2, id: '+966 53 751 ••••', m: 11, t: '3h' },
    { n: 'Shorouq1', i: 'S', c: 'ig', av: 3, id: 'Instagram', m: 38, t: '5h', opt: true },
    { n: 'Joory', i: 'J', c: 'ig', av: 4, id: 'Instagram', m: 2, t: '5h' },
    { n: 'No name', i: 'ء', c: 'wa', av: 5, id: '+966 55 261 ••••', m: 11, t: '11h' },
    { n: 'Asma 🕊️', i: 'A', c: 'wa', av: 6, id: '+966 56 418 ••••', m: 2, t: '11h' },
    { n: '……..', i: '·', c: 'wa', av: 7, id: '+966 56 701 ••••', m: 1, t: '12h' },
    { n: 'sara23xl', i: 'S', c: 'ig', av: 1, id: 'Instagram', m: 6, t: '17h' },
  ];
  function contactsScreen() {
    const rows = people.map(p => `
      <div class="row prow" ${go('contact')}>
        ${avatar(p, 44)}
        <div class="row-main">
          <div class="row-top"><b dir="auto">${p.n}</b>${p.opt ? '<span class="opt">Opted out</span>' : ''}<time>${p.t}</time></div>
          <p>${p.id} · ${p.m} messages</p>
        </div>
      </div>`).join('');
    return `${statusBar()}
      ${rootHead('Contacts', `${ic('upload', 21)}<span ${go('add-contact')}>${ic('plus', 24)}</span>`, `<button class="scope">1,027 people ${ic('down', 14, 2.4)}</button>`)}
        <div class="searchbar">${ic('search', 17)}<span>Search name, phone or email</span></div>
        <div class="chips"><span class="chip on">All 1,027</span><span class="chip">${chBadge('wa', 'xs')}128</span><span class="chip">${chBadge('ig', 'xs')}379</span><span class="chip">${chBadge('web', 'xs')}506</span><span class="chip">${chBadge('fb', 'xs')}14</span><span class="chip">Opted out 1</span></div>
        <div class="sort-row"><span>Sorted by <b>Last active</b> ${ic('down', 12, 2.6)}</span><span>${ic('download', 15, 2)} Export</span></div>
        <div class="list">${rows}</div>
      </div>
      ${tabbar(1)}${home()}`;
  }
  function contactScreen() {
    return contact('a')
      .replace('<span class="nav-link">', `<span class="nav-link" ${go('contacts')}>`)
      .replace('Inbox</span>', 'Contacts</span>')
      .replace('<button class="act primary">', `<button class="act primary" ${go('chat')}>`);
  }

  // ---------- 3. Campaigns ----------
  function campaignsScreen() {
    const list = campaigns.map(c => `
      <div class="camp" ${go('campaign')}>
        <div class="camp-ic">${ic('paper', 18)}</div>
        <div class="camp-main"><b>${c.n}</b><small><code>${c.tpl}</code> · ${c.d.split(',')[0]}</small></div>
        <div class="camp-end"><span class="sent-pill"><i></i>Sent</span><small>${c.ok}/${c.total}${c.fail ? ` · <em class="r">${c.fail} failed</em>` : ''}</small></div>
      </div>`).join('');
    return `${statusBar()}
      ${rootHead('Campaigns', `${ic('search', 22)}<span ${go('new-campaign')}>${ic('plus', 24)}</span>`, `<button class="scope">Any sender ${ic('down', 14, 2.4)}</button>`)}
        <div class="seg"><span class="on">All <b>4</b></span><span>Scheduled</span><span>Drafts</span></div>
        <div class="mini-stats"><div><strong>4</strong><small>Campaigns</small></div><div><strong>7</strong><small>Delivered</small></div><div><strong class="r">1</strong><small>Failed</small></div></div>
        <div class="sec-c"><h3>Recent</h3></div>
        <div class="camp-list">${list}</div>
        <div style="height:150px"></div>
      </div>
      <button class="fab" ${go('new-campaign')}>${ic('plus', 22, 2.4)}<span>New campaign</span></button>
      ${tabbar(2)}${home()}`;
  }
  function campaignScreen() {
    return `${statusBar()}${pushHead('Campaigns', 'campaigns', '', ic('more', 22, 2.4))}
      <div class="scroll">
        <div class="lt-wrap"><h2 class="lt sm">test broadcast</h2><span class="sent-pill"><i></i>Sent · 12 Jul 2026, 19:59</span></div>
        <div class="feat-card">
          <div class="kv-grid">
            <div><small>Template</small><b><code>hello_world</code></b></div>
            <div><small>Audience</small><b>All contacts</b></div>
            <div><small>Owner</small><b>Mubashir Khan</b></div>
            <div><small>Channel</small><b>${chBadge('wa', 'xs')} WhatsApp</b></div>
          </div>
          <div class="progress"><i style="width:50%" class="ok"></i><i style="width:50%" class="bad"></i></div>
          <div class="fc-stats"><span><b class="g">1</b> sent</span><span><b class="r">1</b> failed</span><span><b>0</b> queued</span><span><b>2</b> total</span></div>
        </div>
        <div class="tpl-prev"><small>Template preview</small><div class="tpl-bub"><b>Hello World</b><p>Welcome and congratulations!! This message demonstrates your ability to send a WhatsApp message notification.</p><span>WhatsApp Business Platform sample message</span></div></div>
        <div class="seg wide"><span class="on">All 2</span><span>Sent 1</span><span>Failed 1</span><span>Queued</span></div>
        <div class="grp">
          <div class="rcp"><div class="av" style="--s:38px;background:#2F6FA8"><span>M</span></div><div class="cell-main"><span>Mubashir</span><small>+92 313 929 ••••</small></div><span class="st ok">${ic('check', 12, 2.6)} Sent</span></div>
          <div class="rcp"><div class="av" style="--s:38px;background:#B8732A"><span>B</span></div><div class="cell-main"><span>Baraa Bendary</span><small>+966 54 265 ••••</small><em class="err">Failed: WhatsApp Business account issue. Tap for details</em></div><span class="st bad">${ic('x', 12, 2.6)} Failed</span></div>
        </div>
        <div class="btn-row"><button class="btn-tint">${ic('refresh', 16, 2.2)} Retry failed (1)</button></div>
        <div style="height:40px"></div>
      </div>${home()}`;
  }
  function newCampaignScreen() {
    return `<div class="sheet-bg">${statusBar()}<div class="sheet">
      <div class="grabber"></div>
      <div class="nav-sheet"><span class="nav-link" ${go('campaigns')}>Cancel</span><b>New campaign</b><span class="nav-link dim">Send</span></div>
      <div class="scroll">
        <div class="steps"><span class="on">1 Message</span><i></i><span>2 Audience</span><i></i><span>3 Schedule</span></div>
        ${group('Name', [`<div class="cell input"><span>Ramadan check-up offer</span></div>`])}
        ${group('Channel', [cell({ icon: 'chats', color: '#25D366', label: 'WhatsApp', sub: 'Cloud API business number', right: `<span class="check">${ic('check', 18, 2.6)}</span>` })], 'Instagram and Messenger don’t allow broadcasts from business templates.')}
        <div class="grp-label">Template</div>
        <div class="tpl-pick">
          <div class="tp on"><b>app_remainder</b><small>Utility · Arabic</small><span class="radio on"></span></div>
          <div class="tp"><b>hello_world</b><small>Utility · English</small><span class="radio"></span></div>
        </div>
        <div class="tpl-prev"><small>Preview</small><div class="tpl-bub" dir="rtl"><p>مرحباً {{1}}، نذكّرك بموعدك في عيادات الفارابي يوم {{2}} الساعة {{3}}. للتأكيد ردّ بـ "نعم".</p><span dir="ltr">Farabi Clinics</span></div></div>
        ${group('Audience', [
          cell({ icon: 'users', color: '#5E5CE6', label: 'All WhatsApp contacts', value: '128' }),
          cell({ label: 'Skip opted-out contacts', right: tog(true) }),
        ], 'Contacts who opted out never receive broadcasts.')}
        <div style="height:120px"></div>
      </div>
      <div class="sheet-cta"><button class="btn-red" ${go('campaign-audience')}>Continue to audience</button></div>
    </div></div>${home()}`;
  }

  // ---------- 4. Automations ----------
  function automationsScreen() {
    const ch = (c, name, sub, on) => cell({ icon: null, label: `<span class="chl">${chBadge(c, 'sm')}${name}</span>`, sub, right: tog(on) });
    return `${statusBar()}
      ${rootHead('Automations', ic('plus', 24), '')}
        <div class="agent-card" ${go('ai-agent')}>
          <div class="ag-top"><span class="ag-ic">${ic('spark', 22, 2)}</span><span class="live"><i></i>Live</span></div>
          <b dir="rtl">مساعد خدمة العملاء لعيادات الفارابي</b>
          <p>AI agent · answers chats and hands off to your team</p>
          <div class="ag-stats"><div><strong>2</strong><small>AI chats</small></div><div><strong>50%</strong><small>Resolved</small></div><div><strong>1</strong><small>Handed off</small></div></div>
          <div class="ag-btns"><span class="btn-tint" ${go('test-chat')}>${ic('flask', 15, 2)} Test chat</span><span class="btn-tint">${ic('sliders', 15, 2)} Manage</span></div>
        </div>
        ${group('Booking bot · on per channel', [
          ch('wa', 'WhatsApp', 'Connected · bot off', false),
          ch('web', 'Web chat', 'Connected · bot on', true),
          ch('fb', 'Messenger', 'Connected · bot off', false),
          ch('ig', 'Instagram', 'Connected · bot off', false),
        ], 'When the bot is off, messages skip it and go straight to your team’s inbox.')}
        ${group('Bot setup', [
          cell({ icon: 'list', color: '#FF9500', label: 'Conversation flow', sub: 'Welcome, menu, booking steps', to: 'flow' }),
          cell({ icon: 'sliders', color: '#8E8E93', label: 'Behaviors', sub: 'Handover rules, timeouts', to: 'behaviors' }),
          cell({ icon: 'bolt', color: '#34C759', label: 'Follow-ups', value: '2 sent', to: 'follow-up' }),
        ])}
        <div style="height:110px"></div>
      </div>
      ${tabbar(3)}${home()}`;
  }
  function aiAgentScreen() {
    const radio = (label, sub, on) => `<div class="cell"><span class="radio ${on ? 'on' : ''}"></span><div class="cell-main"><span>${label}</span><small>${sub}</small></div></div>`;
    return `${statusBar()}${pushHead('Automations', 'automations', 'AI agent', '<span class="nav-link red-t">Unpublish</span>')}
      <div class="scroll">
        <div class="hero hero-sm"><span class="ag-ic big">${ic('spark', 30, 2)}</span><div class="hero-txt"><h2 dir="rtl">مساعد خدمة العملاء</h2><p><span class="live"><i></i>Live</span> on 4 channels</p></div></div>
        ${group('', [
          cell({ icon: 'user', color: '#B0262F', label: 'Profile & instructions', sub: '1,919 / 20,000 characters', to: 'ai-instructions' }),
          cell({ icon: 'list', color: '#FF9500', label: 'Rules', sub: 'Emergency → 997, never repeat ID numbers', to: 'ai-rules' }),
          cell({ icon: 'book', color: '#5E5CE6', label: 'Knowledge base', sub: 'Prices, branches, doctors', to: 'knowledge' }),
          cell({ icon: 'headset', color: '#32ADE6', label: 'Escalations', sub: 'asked_for_human, frustrated, stuck', to: 'escalations' }),
          cell({ icon: 'clock', color: '#34C759', label: 'Follow-up', to: 'follow-up' }),
        ])}
        ${group('', [
          cell({ icon: 'flask', color: '#AF52DE', label: 'Test chat', to: 'test-chat' }),
          cell({ icon: 'chart', color: '#8E8E93', label: 'AI reports', value: '50% resolved', to: 'report-ai' }),
        ])}
        ${group('Auto-assign new chats', [
          radio('Off', 'New chats go to the menu bot', true),
          radio('Always', 'Every new chat goes to the AI agent', false),
          radio('When no one is online', 'Only when no team member is online', false),
          radio('Out of hours', 'Only when no team is on shift', false),
        ], 'Applies to new conversations only, on channels where the bot is on.')}
        <div class="grp-label">Channels</div>
        <div class="chips wrap"><span class="chip on">${ic('check', 13, 2.6)} WhatsApp</span><span class="chip on">${ic('check', 13, 2.6)} Facebook</span><span class="chip on">${ic('check', 13, 2.6)} Instagram</span><span class="chip on">${ic('check', 13, 2.6)} Web chat</span></div>
        <div style="height:50px"></div>
      </div>${home()}`;
  }

  // ---------- 5. Insights ----------
  function insightsScreen() {
    const max = 110;
    const bars = opened.map((o, i) => `<div class="bar"><i class="cl" style="height:${(closed[i] / max) * 100}%"></i><i class="op" style="height:${(o / max) * 100}%"></i></div>`).join('');
    const chans = [['web', 506], ['ig', 379], ['wa', 128], ['fb', 14]];
    return `${statusBar()}
      ${rootHead('Insights', ic('download', 21), `<button class="scope">Nov 4 – Dec 4, 2026 ${ic('down', 14, 2.4)}</button>`)}
        <div class="chips"><span class="chip on">Overview</span><span class="chip" ${go('report-conversations')}>Conversations</span><span class="chip" ${go('report-campaigns')}>Campaigns</span><span class="chip" ${go('report-contacts')}>Contacts</span><span class="chip" ${go('report-usage')}>Usage</span><span class="chip" ${go('report-ai')}>AI agent</span></div>
        <div class="kpis">
          <div class="kpi"><small>Contacts</small><strong>1,027</strong><span class="delta">across 4 channels</span></div>
          <div class="kpi accent"><small>Resolved by AI</small><strong>50%</strong><span class="delta">1 of 2 AI chats</span></div>
          <div class="kpi"><small>Handed off</small><strong>1</strong><span class="delta">Usage limit reached</span></div>
          <div class="kpi"><small>Follow-ups sent</small><strong>2</strong><span class="delta">0 marked spam</span></div>
        </div>
        <div class="panel">
          <div class="panel-h"><b>Conversations per status</b><span class="lg"><i class="op"></i>Opened <i class="cl"></i>Closed</span></div>
          <div class="bars">${bars}</div>
          <div class="axis"><span>4 Nov</span><span>18 Nov</span><span>4 Dec</span></div>
        </div>
        <div class="panel">
          <div class="panel-h"><b>Contacts by channel</b><span class="muted">1,027</span></div>
          <div class="stack">${chans.map(c => `<i style="flex:${c[1]};background:${CH[c[0]].color}"></i>`).join('')}</div>
          ${chans.map(c => `<div class="chrow">${chBadge(c[0], 'sm')}<span>${CH[c[0]].name}</span><b>${c[1]}</b><small>${Math.round(c[1] / 1027 * 100)}%</small></div>`).join('')}
        </div>
        <div class="panel empty-p"><div class="panel-h"><b>Satisfaction</b></div><p>${ic('star', 18)} No ratings yet</p></div>
        <div style="height:110px"></div>
      </div>
      ${tabbar(4)}${home()}`;
  }

  // ---------- 6. Settings (sheet from the avatar) ----------
  function settingsScreen() {
    return `<div class="sheet-bg">${statusBar()}<div class="sheet">
      <div class="grabber"></div>
      <div class="nav-sheet"><span></span><b>Settings</b><span class="nav-link bold" ${go('inbox')}>Done</span></div>
      <div class="scroll">
        <div class="profile-card">
          <div class="pc-top" ${go('account')}><div class="me-lg">S<i></i></div><div><b>Sara Zaid</b><small>Agent · Farabi Clinics</small></div>${chev()}</div>
          <div class="status-seg"><span class="on"><i class="s-on"></i>Online</span><span><i class="s-away"></i>Away</span><span><i class="s-off"></i>Offline</span></div>
          <small class="pc-note">You only get message alerts while you’re Online.</small>
        </div>
        ${group('Your account', [
          cell({ icon: 'key', color: '#8E8E93', label: 'Account', sub: 'Name, password, sign-in', to: 'account' }),
          cell({ icon: 'bell', color: '#FF3B30', label: 'Notifications', value: 'On', to: 'notifications' }),
          cell({ icon: 'translate', color: '#007AFF', label: 'Language', value: 'English', to: 'language' }),
        ])}
        ${group('Inbox', [
          cell({ icon: 'file', color: '#34C759', label: 'Templates', value: '2', to: 'templates' }),
          cell({ icon: 'bolt', color: '#FF9500', label: 'Quick replies', to: 'quick-replies' }),
          cell({ icon: 'tag', color: '#AF52DE', label: 'Topics', to: 'topics' }),
        ])}
        ${group('Channels', [
          cell({ icon: 'flow', color: '#30B0C7', label: 'Channels', value: '4 connected', to: 'channels' }),
          cell({ icon: 'globe', color: '#2E8BF0', label: 'Web chat widget', to: 'webchat' }),
          cell({ icon: 'plug', color: '#5E5CE6', label: 'Integrations', to: 'integrations' }),
        ])}
        ${group('Team <span class="admin">Admin</span>', [
          cell({ icon: 'user', color: '#FF2D55', label: 'Users', to: 'users' }),
          cell({ icon: 'users', color: '#FF9500', label: 'Teams', value: '3', to: 'teams' }),
        ])}
        ${group('Workspace <span class="admin">Admin</span>', [
          cell({ icon: 'sliders', color: '#8E8E93', label: 'General', sub: 'Clinic name, time zone, hours', to: 'general' }),
          cell({ icon: 'card', color: '#34C759', label: 'Billing & usage', to: 'billing' }),
        ])}
        <div class="grp"><div class="cell center red" ${go('login')}>Sign out</div></div>
        <p class="grp-foot center">Farabi Social ${(window.APP_VERSION || {}).name || '0.1'} (${(window.APP_VERSION || {}).code || 1})</p>
        <div style="height:40px"></div>
      </div>
    </div></div>${home()}`;
  }
  function notificationsScreen() {
    return `<div class="sheet-bg">${statusBar()}<div class="sheet">
      <div class="grabber"></div>
      ${pushHead('Settings', 'settings', 'Notifications')}
      <div class="scroll">
        ${group('Message alerts', [
          cell({ label: 'Push notifications', sub: 'New messages on chats assigned to you or waiting unassigned', right: tog(true) }),
          cell({ label: 'Sound', sub: 'Short chime for new messages', right: tog(true) }),
          cell({ label: 'Unassigned chats', sub: 'Alert me when a chat waits more than 5 min', right: tog(false) }),
        ], 'Nothing alerts while you are Offline.')}
        ${group('Daily performance email <span class="admin">Admin</span>', [
          cell({ label: 'Send daily summary', sub: 'Each agent’s last 24 hours: assigned, closed, open, avg. resolution', right: tog(true) }),
          `<div class="cell col"><small class="lbl">Send to</small><div class="email-chips"><span>monaalbalawi3@farabiclinics.com ${ic('x', 12, 2.4)}</span><span>ahmed@farabiclinics.com ${ic('x', 12, 2.4)}</span><span class="add">${ic('plus', 12, 2.6)} Add</span></div></div>`,
          cell({ label: 'Send at (clinic time)', value: '08:00' }),
        ])}
        <div class="btn-row"><button class="btn-tint">${ic('paper', 15, 2)} Send test to me</button></div>
        <div style="height:40px"></div>
      </div>
    </div></div>${home()}`;
  }
  function channelsScreen() {
    const row = (c, name, sub) => `<div class="cell">${chBadge(c, 'md')}<div class="cell-main"><span>${name}</span><small><i class="dot ok"></i>Connected · ${sub}</small></div>${chev()}</div>`;
    return `<div class="sheet-bg">${statusBar()}<div class="sheet">
      <div class="grabber"></div>
      ${pushHead('Settings', 'settings', 'Channels')}
      <div class="scroll">
        ${group('Connected', [
          row('wa', 'WhatsApp', 'Cloud API business number'),
          row('web', 'Web chat', 'Website widget visitors'),
          row('fb', 'Facebook Messenger', 'Page direct messages'),
          row('ig', 'Instagram Direct', 'Instagram DMs'),
        ], 'Bot on/off per channel lives in Automations.')}
        <div class="grp"><div class="cell"><span class="sq ghost">${ic('plus', 18, 2.4)}</span><div class="cell-main"><span class="blue">Connect a channel</span></div></div></div>
      </div>
    </div></div>${home()}`;
  }

  // ---------- Registry ----------
  const SCREENS = [
    { id: 'inbox', tab: 'Inbox', t: 'Inbox', fn: inboxScreen,
      d: 'Mine / Unassigned / All are the main tabs, because on a phone "what needs me" matters more than the channel. Channels and status sit underneath as chips.',
      b: ['Swipe a row for Assign, Snooze, Close (respond.io, Mail)', 'Team picker under the title, like Mail accounts', 'Avatar top left opens Settings'] },
    { id: 'chat', tab: 'Inbox', t: 'Conversation', fn: () => chatScreen(false),
      d: 'Open conversation assigned to you. Close is one tap (✓). The reply box switches between Reply and a private Note, with AI reply, Translate, Quick replies and WhatsApp templates above it.',
      b: ['Yellow private notes (Intercom)', 'AI reply + Translate (respond.io)', 'Tap the name to open the contact'] },
    { id: 'chat-actions', tab: 'Inbox', t: 'Conversation actions', fn: () => chatScreen(true),
      d: 'The ••• menu: everything the web header does (assign, team, tag, reopen or close) plus Snooze and Hand back to AI.',
      b: ['Native iOS action sheet', 'Snooze with presets'] },
    { id: 'contacts', tab: 'Contacts', t: 'Contacts', fn: contactsScreen,
      d: 'All 1,027 contacts. Channel chips double as counts, matching the web sidebar. Sort by last active; import and export stay one tap away.',
      b: ['Counts in filter chips', 'Opted-out badge inline'] },
    { id: 'contact', tab: 'Contacts', t: 'Contact', fn: contactScreen,
      d: 'Profile, details, broadcast opt-in, tags and notes. Open chat jumps back into the conversation.',
      b: ['Grouped list like iOS Contacts'] },
    { id: 'campaigns', tab: 'Campaigns', t: 'Campaigns', fn: campaignsScreen,
      d: 'Broadcast history with delivery at a glance. Failed sends are called out in red so nobody misses them.',
      b: ['Summary strip on top', 'Floating “New campaign” button'] },
    { id: 'campaign', tab: 'Campaigns', t: 'Campaign detail', fn: campaignScreen,
      d: 'Template preview, delivery progress and recipients, with a Retry failed action the web is missing.',
      b: ['WhatsApp-style template bubble'] },
    { id: 'new-campaign', tab: 'Campaigns', t: 'New campaign', fn: newCampaignScreen,
      d: 'Three steps in a sheet: Message → Audience → Schedule. Opted-out contacts are skipped by default.',
      b: ['iOS modal sheet with steps'] },
    { id: 'automations', tab: 'Automations', t: 'Automations', fn: automationsScreen,
      d: 'The web “Chatbot” and “AI agent” pages merged into one tab: AI agent status card, bot on/off per channel, and bot setup.',
      b: ['One place for everything automatic'] },
    { id: 'ai-agent', tab: 'Automations', t: 'AI agent', fn: aiAgentScreen,
      d: 'All the AI agent sections from the web, plus auto-assign mode and channels. Long instructions are edited on a full screen.',
      b: ['Settings-style list'] },
    { id: 'insights', tab: 'Insights', t: 'Insights', fn: insightsScreen,
      d: 'Overview first, then the five web reports as chips (Conversations, Campaigns, Contacts, Usage, AI agent). CSV export in the nav bar.',
      b: ['KPI cards + one chart per card'] },
    { id: 'settings', tab: 'Settings', t: 'Settings', fn: settingsScreen,
      d: 'Opened from your avatar on any tab, as a sheet (like the App Store and Gmail). Your Online/Away/Offline status sits on top, then the same groups as web settings. Team and Workspace only show for admins.',
      b: ['Avatar → sheet, not a 6th tab', 'Status on top, because alerts depend on it'] },
    { id: 'notifications', tab: 'Settings', t: 'Notifications', fn: notificationsScreen,
      d: 'Message alerts for this phone, plus the admin daily performance email from the web.',
      b: ['Same rules as web: no alerts while Offline'] },
    { id: 'channels', tab: 'Settings', t: 'Channels', fn: channelsScreen,
      d: 'Connected channels and their status. Turning the bot on or off is in Automations, so this page stays about connections.',
      b: [] },
  ];
  window.CALM = { SCREENS, TABS, B: { go, me, rootHead, pushHead, chev, tog, sq, cell, group, tabbar } };
})();
