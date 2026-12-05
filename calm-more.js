/* Clinic Calm: every remaining screen (sub-pages, sheets, reports, settings pages, sign-in).
   Plugs into window.CALM.SCREENS from calm.js. */
(() => {
  const { SCREENS, B } = window.CALM;
  const { go, me, rootHead, pushHead, chev, tog, sq, cell, group, tabbar } = B;

  // ---------- helpers ----------
  const push = (back, to, title, body, right = '') => `${statusBar()}${pushHead(back, to, title, right)}<div class="scroll">${body}<div style="height:50px"></div></div>${home()}`;
  const sheet = (inner) => `<div class="sheet-bg">${statusBar()}<div class="sheet"><div class="grabber"></div>${inner}</div></div>${home()}`;
  const sheetNav = (left, leftTo, title, right = '', rightTo = '') =>
    `<div class="nav-sheet"><span class="nav-link" ${leftTo ? go(leftTo) : ''}>${left}</span><b>${title}</b><span class="nav-link bold" ${rightTo ? go(rightTo) : ''}>${right}</span></div>`;
  const inSheet = (back, to, title, body, right = '') => sheet(`${pushHead(back, to, title, right)}<div class="scroll">${body}<div style="height:50px"></div></div>`);
  const field = (label, value, ph = false) => `<div class="cell fld"><small>${label}</small><span class="${ph ? 'ph' : ''}">${value}</span></div>`;
  const checkRow = (label, on, extra = '') => `<div class="cell">${extra}<div class="cell-main"><span>${label}</span></div><span class="cbox ${on ? 'on' : ''}">${on ? ic('check', 14, 3) : ''}</span></div>`;
  const radioRow = (label, sub, on, extra = '') => `<div class="cell"><span class="radio ${on ? 'on' : ''}"></span>${extra}<div class="cell-main"><span>${label}</span>${sub ? `<small>${sub}</small>` : ''}</div></div>`;
  const kpis = items => `<div class="kpis">${items.map(([l, v, d, acc]) => `<div class="kpi ${acc ? 'accent' : ''}"><small>${l}</small><strong>${v}</strong><span class="delta">${d}</span></div>`).join('')}</div>`;
  const barChart = (arr, max, color) => `<div class="bars">${arr.map(v => `<div class="bar"><i style="height:${(v / max) * 100}%;background:${color}"></i></div>`).join('')}</div><div class="axis"><span>4 Nov</span><span>18 Nov</span><span>4 Dec</span></div>`;
  const stackChart = (series, max) => `<div class="bars">${series[0].data.map((_, i) => `<div class="bar">${series.map(s => `<i style="height:${(s.data[i] / max) * 100}%;background:${s.c}"></i>`).join('')}</div>`).join('')}</div><div class="axis"><span>4 Nov</span><span>18 Nov</span><span>4 Dec</span></div>`;
  const legend = items => `<span class="lg">${items.map(([n, c]) => `<i style="background:${c}"></i>${n}`).join(' ')}</span>`;
  const panel = (title, right, body) => `<div class="panel"><div class="panel-h"><b>${title}</b>${right}</div>${body}</div>`;
  const empty = (icon, title, sub) => `<div class="empty-st"><span class="es-ic">${ic(icon, 26, 1.8)}</span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const dateChip = `<div class="chips"><span class="chip on">${ic('calendar', 13, 2.2)} Nov 4 – Dec 4</span><span class="chip">By day ${ic('down', 12, 2.6)}</span><span class="chip">Team or user ${ic('down', 12, 2.6)}</span></div>`;

  const activeC = [8, 7, 7, 15, 15, 16, 13, 5, 9, 6, 10, 11, 10, 12, 8, 9, 6, 11, 15, 12, 17, 10, 17, 8, 13, 28, 53, 55, 48, 35, 9];
  const newWA = [6, 8, 6, 13, 10, 11, 15, 3, 8, 6, 10, 7, 7, 11, 3, 7, 5, 10, 11, 7, 11, 6, 14, 5, 9, 23, 41, 44, 34, 19, 5];
  const convU = [10, 20, 18, 120, 100, 105, 40, 30, 35, 25, 45, 60, 70, 45, 50, 55, 30, 40, 55, 60, 50, 40, 55, 20, 35, 140, 390, 340, 350, 160, 10];
  const inbU = [10, 10, 10, 120, 90, 110, 40, 30, 40, 25, 40, 80, 70, 50, 60, 80, 20, 60, 60, 80, 60, 40, 90, 20, 80, 180, 370, 330, 390, 180, 10];

  // ================= INBOX =================
  const inboxEmpty = () => `${statusBar()}
    ${rootHead('Inbox', `${ic('checks', 22)}<span ${go('new-message')}>${ic('pencil', 21)}</span>`, `<button class="scope">All teams ${ic('down', 14, 2.4)}</button>`)}
      <div class="searchbar" ${go('search')}>${ic('search', 17)}<span>Search name, phone or message</span>${ic('mic', 17)}</div>
      <div class="seg"><span class="on">Mine <b>0</b></span><span ${go('inbox')}>Unassigned <b>53</b></span><span ${go('inbox')}>All <b>960</b></span></div>
      <div class="empty-big">
        <div class="eb-art"><span>${ic('check', 34, 2.6)}</span></div>
        <b>You’re all caught up</b>
        <small>No open conversations are assigned to you. 53 are waiting in Unassigned.</small>
        <button class="btn-red sm" ${go('chat')}>Take the next one</button>
        <button class="btn-plain" ${go('inbox')}>View Unassigned</button>
      </div>
    </div>${tabbar(0)}${home()}`;

  const search = () => `${statusBar()}
    <div class="search-top"><div class="searchbar active">${ic('search', 17)}<span class="typed">موعد</span><span class="clear">${ic('x', 12, 3)}</span></div><span class="nav-link" ${go('inbox')}>Cancel</span></div>
    <div class="chips"><span class="chip on">All</span><span class="chip">Contacts</span><span class="chip">Messages</span><span class="chip">Notes</span></div>
    <div class="scroll">
      <div class="grp-label">Contacts</div>
      <div class="grp">
        <div class="cell" ${go('contact')}>${avatar(convos[5], 36)}<div class="cell-main"><span dir="auto">+966 55 26• ••••</span><small>WhatsApp · 11 messages</small></div>${chev()}</div>
      </div>
      <div class="grp-label">Messages · 3</div>
      <div class="grp">
        <div class="cell srch" ${go('chat')}>${avatar(convos[5], 36)}<div class="cell-main"><span>+966 55 26• •••• <time>09:31</time></span><small dir="rtl">السلام عليكم ابي اخذ <mark>موعد</mark></small></div></div>
        <div class="cell srch" ${go('chat')}>${avatar(convos[0], 36)}<div class="cell-main"><span>Inspiringgg <time>19:20</time></span><small dir="rtl">اي فرع ومتى يناسبك <mark>موعد</mark>؟</small></div></div>
        <div class="cell srch" ${go('chat')}>${avatar(convos[4], 36)}<div class="cell-main"><span>Joory <time>18:02</time></span><small dir="rtl">ابي <mark>موعد</mark> اليوم</small></div></div>
      </div>
      <div class="grp-label">Recent searches</div>
      <div class="grp"><div class="cell">${ic('clock', 17)}<div class="cell-main"><span>Veneers</span></div></div><div class="cell">${ic('clock', 17)}<div class="cell-main"><span dir="rtl">الملقا</span></div></div></div>
    </div>${home()}`;

  const filters = () => sheet(`${sheetNav('Reset', '', 'Filters', 'Done', 'inbox')}
    <div class="scroll">
      <div class="grp-label">Status</div>
      <div class="seg flat"><span class="on">Open</span><span>Closed</span><span>Snoozed</span><span>All</span></div>
      ${group('Assigned to', [radioRow('Me', '12 open', false), radioRow('Unassigned', '53 waiting', true), radioRow('Anyone', '', false)])}
      ${group('Teams', [checkRow('Support · 5', true), checkRow('Call Canter · 4', true), checkRow('Farabi Medical Branches · 122', true)])}
      ${group('Channels', [checkRow('WhatsApp', true, chBadge('wa', 'sm')), checkRow('Instagram', true, chBadge('ig', 'sm')), checkRow('Web chat', true, chBadge('web', 'sm')), checkRow('Messenger', true, chBadge('fb', 'sm'))])}
      ${group('', [cell({ label: 'Unread only', right: tog(false) }), cell({ label: 'Handled by AI agent', right: tog(false) })])}
      <div style="height:110px"></div>
    </div>
    <div class="sheet-cta"><button class="btn-red" ${go('inbox')}>Show 53 conversations</button></div>`);

  const newMessage = () => sheet(`${sheetNav('Cancel', 'inbox', 'New message')}
    <div class="scroll">
      <div class="to-field"><span>To:</span><span class="ph">Name or phone number</span>${ic('plus', 20, 2.2)}</div>
      ${group('Send from', [cell({ label: `<span class="chl">${chBadge('wa', 'sm')}WhatsApp</span>`, sub: 'Cloud API business number', right: chev() })],
        'WhatsApp only allows a free-form message within 24 hours of the customer’s last message. After that, start with an approved template.')}
      ${group('Recent', [
        `<div class="cell" ${go('chat')}>${avatar(convos[2], 36)}<div class="cell-main"><span dir="auto">نسرين مهند الشريف</span><small>+966 53 751 •••• · last message 3h ago</small></div><span class="win ok">Can reply</span></div>`,
        `<div class="cell" ${go('chat')}>${avatar(convos[6], 36)}<div class="cell-main"><span>Asma 🕊️</span><small>+966 56 418 •••• · 11h ago</small></div><span class="win ok">Can reply</span></div>`,
        `<div class="cell" ${go('chat')}>${avatar({ i: 'B', av: 5, c: 'wa' }, 36)}<div class="cell-main"><span>Baraa Bendary</span><small>+966 54 265 •••• · 3 days ago</small></div><span class="win">Template only</span></div>`,
      ])}
    </div>`);

  // ================= CONTACTS =================
  const addContact = () => sheet(`${sheetNav('Cancel', 'contacts', 'New contact', 'Save', 'contact')}
    <div class="scroll">
      <div class="add-photo"><div class="av-ph">${ic('user', 40, 1.6)}</div><span class="nav-link">Add photo</span></div>
      <div class="grp">${field('Name', 'Full name', true)}${field('Phone', '+966  5X XXX XXXX', true)}${field('Email', 'name@company.com', true)}</div>
      ${group('Channel', [cell({ label: `<span class="chl">${chBadge('wa', 'sm')}WhatsApp</span>`, right: chev() })])}
      ${group('Broadcasts', [cell({ label: 'Receives broadcasts', right: tog(true) })], 'Only add people who agreed to hear from the clinic.')}
      ${group('Tags & notes', [`<div class="tagrow"><span class="tg add">${ic('plus', 13, 2.4)} Add tag</span></div>`, `<div class="cell fld"><small>Note</small><span class="ph">Anything the team should know</span></div>`])}
    </div>`);

  // ================= CAMPAIGNS =================
  const campAudience = () => sheet(`${sheetNav(`${ic('back', 22, 2.2)}Back`, 'new-campaign', 'New campaign', 'Send', '')}
    <div class="scroll">
      <div class="steps"><span class="done">${ic('check', 12, 3)} Message</span><i class="done"></i><span class="on">2 Audience</span><i></i><span>3 Schedule</span></div>
      ${group('Who gets it', [
        radioRow('All WhatsApp contacts', '128 contacts', true),
        radioRow('Contacts with a tag', 'e.g. Veneers, Price enquiry', false),
        radioRow('Upload a list', 'CSV with phone numbers', false),
        radioRow('Pick contacts', 'Choose one by one', false),
      ])}
      ${group('', [cell({ label: 'Skip opted-out contacts', right: tog(true) }), cell({ label: 'Skip contacts messaged in last 24h', right: tog(false) })])}
      ${group('Fill in template variables', [
        cell({ label: '<code>{{1}}</code> Name', value: 'Contact name' }),
        cell({ label: '<code>{{2}}</code> Date', value: 'Appointment date' }),
        cell({ label: '<code>{{3}}</code> Time', value: 'Appointment time' }),
      ])}
      <div class="est"><span>${ic('users', 16, 2)} Estimated recipients</span><b>127</b></div>
      <div style="height:110px"></div>
    </div>
    <div class="sheet-cta"><button class="btn-red" ${go('campaign-schedule')}>Continue to schedule</button></div>`);

  const campSchedule = () => sheet(`${sheetNav(`${ic('back', 22, 2.2)}Back`, 'campaign-audience', 'New campaign')}
    <div class="scroll">
      <div class="steps"><span class="done">${ic('check', 12, 3)} Message</span><i class="done"></i><span class="done">${ic('check', 12, 3)} Audience</span><i class="done"></i><span class="on">3 Schedule</span></div>
      ${group('When', [radioRow('Send now', '', false), radioRow('Schedule', 'Clinic time (Riyadh)', true)])}
      <div class="grp">${cell({ icon: 'calendar', color: '#FF3B30', label: 'Date', value: 'Sat, 5 Dec 2026' })}${cell({ icon: 'clock', color: '#007AFF', label: 'Time', value: '10:00' })}</div>
      <div class="grp-label">Review</div>
      <div class="review">
        <div><small>Name</small><b>Ramadan check-up offer</b></div>
        <div><small>Template</small><b><code>app_remainder</code> · Arabic</b></div>
        <div><small>Audience</small><b>127 WhatsApp contacts</b></div>
        <div><small>Sends</small><b>Sat 5 Dec, 10:00</b></div>
      </div>
      <p class="grp-foot" style="margin-top:8px">Meta bills WhatsApp template messages per conversation. Check usage in Insights → Usage.</p>
      <div style="height:110px"></div>
    </div>
    <div class="sheet-cta"><button class="btn-red" ${go('campaigns')}>Schedule for 127 contacts</button></div>`);

  // ================= AUTOMATIONS =================
  const flow = () => push('Automations', 'automations', 'Conversation flow', `
    <p class="intro-p">What the booking bot says, step by step. Used on channels where the bot is on (Web chat).</p>
    <div class="flow">
      <div class="fstep"><span class="fn">1</span><div class="fcard"><b>Welcome message</b><p dir="rtl">مرحباً بكم في عيادات الفارابي الطبية، سعداء بتواصلنا معكم.</p><span class="fedit">${ic('pencil', 13, 2)} Edit</span></div></div>
      <div class="fstep"><span class="fn">2</span><div class="fcard"><b>Main menu</b><div class="fbtns" dir="rtl"><span>حجز موعد</span><span>الأسعار</span><span>الفروع</span><span>التحدث مع موظف</span></div><span class="fedit">${ic('pencil', 13, 2)} Edit</span></div></div>
      <div class="fstep"><span class="fn">3</span><div class="fcard"><b>Book appointment</b><p>Asks for branch → doctor → date and time, then confirms.</p><span class="fedit">${ic('pencil', 13, 2)} Edit</span></div></div>
      <div class="fstep"><span class="fn">4</span><div class="fcard"><b>Hand over to team</b><p dir="rtl">الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء</p><span class="fedit">${ic('pencil', 13, 2)} Edit</span></div></div>
    </div>
    <div class="btn-row"><button class="btn-tint">${ic('plus', 16, 2.4)} Add step</button></div>`);

  const behaviors = () => push('Automations', 'automations', 'Behaviors', `
    ${group('Handover', [
      cell({ label: 'Hand over when asked for a person', right: tog(true) }),
      cell({ label: 'Send handed-over chats to', value: 'Support' }),
      cell({ label: 'Handover message', sub: 'الرجاء الانتظار نقوم بتحويل المحادثه…' }),
    ])}
    ${group('Timing', [
      cell({ label: 'If the customer stops replying', value: 'After 10 min' }),
      cell({ label: 'Close inactive bot chats', value: 'After 24 h' }),
    ])}
    ${group('Business hours', [
      cell({ label: 'Sun – Thu', value: '9:00 – 21:00' }),
      cell({ label: 'Fri – Sat', value: 'Closed' }),
      cell({ label: 'Out-of-hours message', sub: 'We’ll reply when the clinic opens.' }),
    ], 'Times are clinic time (Riyadh).')}`);

  const followUp = () => push('Automations', 'automations', 'Follow-up', `
    ${group('', [cell({ label: 'Follow up when a customer goes quiet', sub: 'One gentle reminder if they stop replying mid-booking', right: tog(true) })])}
    ${group('Rules', [cell({ label: 'Wait before following up', value: '2 hours' }), cell({ label: 'Most follow-ups per chat', value: '1' }), cell({ label: 'Only during business hours', right: tog(true) })])}
    <div class="grp-label">Message</div>
    <div class="tpl-prev"><div class="tpl-bub" dir="rtl"><p>مرحباً، هل ما زلت ترغب في حجز موعد؟ نحن هنا لمساعدتك 🌿</p><span dir="ltr">Sent by the bot</span></div></div>
    <div class="mini-stats"><div><strong>2</strong><small>Sent (30 days)</small></div><div><strong>0</strong><small>Marked spam</small></div><div><strong>—</strong><small>Replied</small></div></div>`);

  const aiInstructions = () => push('AI agent', 'ai-agent', 'Instructions', `
    ${group('Identity', [field('Name · shown to your team in the inbox', '<span dir="rtl">مساعد خدمة العملاء لعيادات الفارابي</span>')])}
    <div class="grp-label">Main instructions <span class="cnt">1,919 / 20,000</span></div>
    <div class="editor">- Emergency words (chest pain, heavy bleeding, can’t breathe, fainting, or the Arabic equivalents like <span dir="rtl">ألم في الصدر، نزيف، ما أقدر أتنفس</span>): tell the patient to call 997 at once, then call handoff with reason "emergency".
- Call handoff with reason "asked_for_human" when the customer asks for a person, "frustrated" when they complain or are upset…
- Never make up facts. Prices, hours, branches and doctors come only from your tools or the clinic knowledge.

Style:
- Short, friendly messages. One question at a time.</div>
    <div class="grp-label">Extra notes <span class="cnt">2,998 / 20,000</span></div>
    <div class="editor rtl" dir="rtl">اسم الشركة: عيادات الفارابي
الموقع: https://farabiclinics.com/ar/

رسالة الترحيب (استخدمها في أول رد):
مرحباً بكم في عيادات الفارابي الطبية
سعداء بتواصلنا معكم.</div>
    <div class="btn-row"><button class="btn-red">Save changes</button></div>`, '<span class="nav-link bold">Save</span>');

  const aiRules = () => push('AI agent', 'ai-agent', 'Rules', `
    <p class="intro-p">Hard rules the AI agent always follows, whatever the customer says.</p>
    <div class="rules">
      <div class="rule red">${ic('headset', 18, 2)}<div><b>Emergencies</b><p>Tell the patient to call 997, then hand off as <code>emergency</code>.</p></div></div>
      <div class="rule">${ic('book', 18, 2)}<div><b>Never make up facts</b><p>Prices, hours, branches and doctors only from the knowledge base. Otherwise hand off as <code>missing_knowledge</code>.</p></div></div>
      <div class="rule">${ic('calendar', 18, 2)}<div><b>Changing or cancelling a booking</b><p>Follow the booking rules, or hand off as <code>missing_capability</code>.</p></div></div>
      <div class="rule">${ic('lock', 18, 2)}<div><b>Privacy</b><p>Never repeat the patient’s ID (iqama) number back in full.</p></div></div>
      <div class="rule">${ic('msg', 18, 2)}<div><b>Style</b><p>Short, friendly messages. One question at a time. Say a team member will reply soon when handing off.</p></div></div>
    </div>
    <div class="btn-row"><button class="btn-tint">${ic('plus', 16, 2.4)} Add rule</button></div>`);

  const knowledge = () => push('AI agent', 'ai-agent', 'Knowledge base', `
    <div class="searchbar">${ic('search', 17)}<span>Search questions and answers</span></div>
    <div class="chips"><span class="chip on">All</span><span class="chip">Prices</span><span class="chip">Branches</span><span class="chip">Doctors</span><span class="chip">Insurance</span></div>
    <div class="qa-list">
      <div class="qa"><small>Prices</small><b dir="rtl">كم سعر الفينير؟</b><p dir="rtl">الفينير 1000 ريال للسن.</p></div>
      <div class="qa"><small>Prices</small><b dir="rtl">كم سعر الايماكس؟</b><p dir="rtl">الايماكس 1500 ريال للسن.</p></div>
      <div class="qa"><small>Branches</small><b>Which branches are open on Friday?</b><p>Sample answer: add your branch hours here.</p></div>
      <div class="qa"><small>Insurance</small><b>Do you accept insurance?</b><p>Sample answer: list accepted insurers.</p></div>
    </div>
    <div class="btn-row"><button class="btn-tint">${ic('plus', 16, 2.4)} Add question</button></div>`);

  const escalations = () => {
    const r = (code, label, team, on = true) => `<div class="cell"><div class="cell-main"><span>${label}</span><small><code>${code}</code> → ${team}</small></div>${tog(on)}</div>`;
    return push('AI agent', 'ai-agent', 'Escalations', `
      <p class="intro-p">When the AI agent hands a chat to people, and which team gets it.</p>
      ${group('Hand off when', [
        r('asked_for_human', 'Customer asks for a person', 'Support'),
        r('frustrated', 'Customer is upset or complaining', 'Support'),
        r('stuck', 'Chat is going in circles', 'Support'),
        r('missing_capability', 'Needs something the AI can’t do', 'Call Canter'),
        r('missing_knowledge', 'Answer isn’t in the knowledge base', 'Support'),
        r('emergency', 'Emergency words', 'Call Canter · urgent'),
      ])}
      ${group('Automatic', [`<div class="cell"><div class="cell-main"><span>AI usage limit reached</span><small>Always hands off. Happened once this month.</small></div><span class="warn-pill">1</span></div>`])}`);
  };

  const testChat = () => `${statusBar()}${pushHead('AI agent', 'ai-agent', 'Test chat', '<span class="nav-link">Reset</span>')}
    <div class="test-banner">${ic('flask', 14, 2)} Test mode. Nothing is sent to customers.</div>
    <div class="scroll thread">
      <div class="msg out"><div class="bub" dir="rtl">السلام عليكم، كم سعر الفينير؟</div><div class="meta">You · as patient</div></div>
      <div class="tool-ev">${ic('book', 12, 2.2)} Looked up knowledge: Prices</div>
      <div class="msg in"><div class="bub ai" dir="rtl">وعليكم السلام 🌿 سعر الفينير 1000 ريال للسن. تحب أحجز لك موعد استشارة؟</div><div class="meta">${ic('spark', 11, 2)} AI agent · 1.2s</div></div>
      <div class="msg out"><div class="bub" dir="rtl">ابي اكلم موظف</div><div class="meta">You · as patient</div></div>
      <div class="tool-ev warn">${ic('headset', 12, 2.2)} Handoff · <code>asked_for_human</code> → Support</div>
      <div class="msg in"><div class="bub ai" dir="rtl">أكيد، بحولك لأحد الزملاء الحين وبيرد عليك قريب.</div><div class="meta">${ic('spark', 11, 2)} AI agent</div></div>
    </div>
    <div class="composer-a"><div class="cmp-row"><div class="cmp-box"><span class="ph">Write as a patient…</span></div><button class="send">${ic('send', 18, 2.6)}</button></div></div>${home()}`;

  // ================= INSIGHTS REPORTS =================
  const repConv = () => push('Insights', 'insights', 'Conversations', `${dateChip}
    ${panel('Conversations per status', legend([['Opened', '#B0262F'], ['Closed', '#2F8F7E']]), stackChart([{ data: closed, c: '#2F8F7E' }, { data: opened, c: '#B0262F' }], 110))}
    ${panel('Avg. resolution time', '<span class="muted">minutes</span>', empty('clock', 'No data yet', 'Shows once conversations are closed by agents.'))}
    ${panel('Satisfaction', '', empty('star', 'No ratings yet', 'Turn on the rating question in Behaviors.'))}
    ${panel('Topics', '', empty('tag', 'No topics tagged', 'Tag conversations with topics to see trends.'))}`, ic('download', 21));

  const repCamp = () => push('Insights', 'insights', 'Campaigns', `${dateChip}
    ${kpis([['Sent messages', '0', 'this period'], ['Read ratio', '0%', ''], ['Reply ratio', '0%', ''], ['Opt-outs', '0', '']])}
    ${panel('Number of campaigns', '', empty('mega', 'No campaigns in this period', 'Last campaign was on 12 Jul 2026.'))}
    ${panel('Click-through & revenue', '', `<p class="na">Not available for WhatsApp campaigns.</p>`)}`, ic('download', 21));

  const repContacts = () => push('Insights', 'insights', 'Contacts', `${dateChip}
    ${panel('Active contacts', '<span class="muted">peak 55</span>', barChart(activeC, 60, '#B0262F'))}
    ${panel('New WhatsApp contacts', '<span class="muted">peak 44</span>', barChart(newWA, 60, '#2F8F7E'))}
    ${panel('Contacts source', '', `<div class="donut-wrap"><div class="donut" style="background:conic-gradient(#2F8F7E 0 98%, #5E5CE6 98% 100%)"><div><strong>1.0K</strong><small>Contacts</small></div></div><div class="dl"><span><i style="background:#2F8F7E"></i>Messaged first</span><span><i style="background:#5E5CE6"></i>Imported</span></div></div>`)}`, ic('download', 21));

  const repUsage = () => push('Insights', 'insights', 'Usage', `${dateChip}
    ${panel('WhatsApp consumption', legend([['Conversation', '#2F8F7E'], ['Inbound', '#E07A1F']]), stackChart([{ data: convU, c: '#2F8F7E' }, { data: inbU, c: '#E07A1F' }], 800))}
    <div class="chips"><span class="chip on">All categories</span><span class="chip">Broadcasts</span><span class="chip">Conversation</span><span class="chip">Inbound</span></div>
    ${panel('Paid AI messages', '<span class="muted">0 this period</span>', `<div class="flat-line"><i></i></div><div class="axis"><span>4 Nov</span><span>18 Nov</span><span>4 Dec</span></div>`)}`, ic('download', 21));

  const repAI = () => push('Insights', 'insights', 'AI agent', `${dateChip}
    ${kpis([['AI chats', '2', ''], ['Resolved by AI', '50%', '1 of 2', true], ['Handed off', '1', ''], ['Follow-ups sent', '2', '0 spam']])}
    ${panel('Resolved vs handed off', legend([['Resolved', '#2F8F7E'], ['Handed off', '#B0262F']]), `<div class="bars">${opened.map((_, i) => `<div class="bar">${i === 0 ? '<i style="height:100%;background:#B0262F"></i>' : i === 24 ? '<i style="height:100%;background:#2F8F7E"></i>' : ''}</div>`).join('')}</div><div class="axis"><span>4 Nov</span><span>18 Nov</span><span>4 Dec</span></div>`)}
    ${panel('Handoffs by reason', '', `<div class="reason"><span>OpenAI usage limit reached</span><b>1</b></div><div class="rbar"><i style="width:100%"></i></div>`)}
    <div class="grp-label">Booking outcomes</div>
    <div class="grp tbl"><div class="tr th"><span>Action</span><span>Done</span><span>Failed</span><span>Rate</span></div>
      <div class="tr"><span>Book</span><span class="g">0</span><span>0</span><span>—</span></div>
      <div class="tr"><span>Cancel</span><span class="g">0</span><span>0</span><span>—</span></div>
      <div class="tr"><span>Reschedule</span><span class="g">0</span><span>0</span><span>—</span></div></div>`);

  // ================= SETTINGS PAGES =================
  const account = () => inSheet('Settings', 'settings', 'Account', `
    <div class="add-photo"><div class="me-lg xl">S<i></i></div><span class="nav-link">Change photo</span></div>
    <div class="grp">${field('Name', 'Sara Zaid')}${field('Name in Arabic', '<span dir="rtl">ساره زيد</span>')}${field('Email', 's•••@farabiclinics.com')}</div>
    ${group('', [cell({ label: 'Role', value: 'Agent', right: '' }), cell({ label: 'Teams', value: 'Support, Branches' })])}
    ${group('Security', [cell({ icon: 'key', color: '#8E8E93', label: 'Change password' }), cell({ icon: 'lock', color: '#34C759', label: 'Face ID to open the app', right: tog(true) }), cell({ icon: 'logout', color: '#FF9500', label: 'Sign out of other devices' })])}`);

  const language = () => inSheet('Settings', 'settings', 'Language', `
    ${group('App language', [
      `<div class="cell"><div class="cell-main"><span>English</span></div><span class="check">${ic('check', 18, 2.6)}</span></div>`,
      `<div class="cell"><div class="cell-main"><span dir="rtl">العربية</span><small>Arabic · right-to-left layout</small></div></div>`,
    ], 'Customer messages always show in the language they were written in.')}
    ${group('Translate incoming messages', [cell({ label: 'Show a Translate button', right: tog(true) }), cell({ label: 'Translate into', value: 'English' })])}`);

  const templates = () => inSheet('Settings', 'settings', 'Templates', `
    <p class="intro-p">WhatsApp templates are approved by Meta before you can use them in campaigns or to restart a chat.</p>
    <div class="grp">
      <div class="cell"><div class="cell-main"><span><code>app_remainder</code></span><small>Utility · Arabic · used in “Follow up”</small></div><span class="st ok">Approved</span></div>
      <div class="cell"><div class="cell-main"><span><code>hello_world</code></span><small>Utility · English · Meta sample</small></div><span class="st ok">Approved</span></div>
    </div>
    <div class="btn-row"><button class="btn-tint">${ic('plus', 16, 2.4)} New template</button></div>`, `<span class="nav-link">${ic('plus', 22, 2.2)}</span>`);

  const quickReplies = () => {
    const q = (k, t) => `<div class="cell"><div class="cell-main"><span><code class="kbd">/${k}</code></span><small dir="rtl">${t}</small></div>${chev()}</div>`;
    return inSheet('Settings', 'settings', 'Quick replies', `
      <div class="searchbar">${ic('search', 17)}<span>Search quick replies</span></div>
      <div class="grp">${q('wait', 'الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء')}${q('welcome', 'مرحباً بكم في عيادات الفارابي الطبية، سعداء بتواصلنا معكم.')}${q('prices', 'الفينير 1000 للسن والايماكس 1500 ريال للسن')}${q('branch', 'اي فرع ومتى يناسبك موعد؟')}${q('doctor', 'الطبيب يفيدك بالفرق')}</div>
      <p class="grp-foot" style="margin-top:8px">Type / in any reply to use them.</p>`, `<span class="nav-link">${ic('plus', 22, 2.2)}</span>`);
  };

  const topics = () => {
    const t = (n, c, k) => `<div class="cell"><span class="tdot" style="background:${c}"></span><div class="cell-main"><span>${n}</span></div><span class="cell-v">${k}</span>${chev()}</div>`;
    return inSheet('Settings', 'settings', 'Topics', `
      <p class="intro-p">Tag conversations with a topic to see what patients ask about most in Insights.</p>
      <div class="grp">${t('Booking', '#2F8F7E', '—')}${t('Prices', '#B0262F', '—')}${t('Complaint', '#FF9500', '—')}${t('Insurance', '#5E5CE6', '—')}${t('Test results', '#32ADE6', '—')}</div>`, `<span class="nav-link">${ic('plus', 22, 2.2)}</span>`);
  };

  const webchat = () => inSheet('Settings', 'settings', 'Web chat widget', `
    <div class="wc-prev"><div class="wc-site"><i></i><i></i><i class="s"></i></div><div class="wc-pop"><b>عيادات الفارابي</b><p dir="rtl">مرحباً بكم 🌿 كيف نقدر نساعدك؟</p></div><div class="wc-btn">${ic('chats', 22, 2)}</div></div>
    ${group('Look', [cell({ label: 'Color', right: '<span class="swatch"></span>' }), cell({ label: 'Position', value: 'Bottom right' }), cell({ label: 'Greeting', sub: 'مرحباً بكم 🌿 كيف نقدر نساعدك؟' })])}
    ${group('Behavior', [cell({ label: 'Booking bot answers first', right: tog(true) }), cell({ label: 'Ask for name and phone', right: tog(true) })])}
    ${group('Install', [cell({ icon: 'copy', color: '#8E8E93', label: 'Copy install code', sub: 'farabiclinics.com' })])}`);

  const integrations = () => {
    const i = (icon, color, n, s, st) => `<div class="cell">${sq(icon, color)}<div class="cell-main"><span>${n}</span><small>${s}</small></div>${st}</div>`;
    return inSheet('Settings', 'settings', 'Integrations', `
      ${group('Connected', [
        i('spark', '#111', 'OpenAI', 'Powers the AI agent', '<span class="warn-pill">Limit reached</span>'),
        i('chats', '#25D366', 'WhatsApp Cloud API', 'Business number', '<span class="st ok">On</span>'),
      ], 'The AI agent hands chats to people when the OpenAI usage limit is reached.')}
      ${group('Available', [
        i('calendar', '#FF3B30', 'Clinic booking system', 'Let the AI agent book, cancel and reschedule', chev()),
        i('bolt', '#FF9500', 'Zapier', 'Connect 6,000+ apps', chev()),
        i('plug', '#5E5CE6', 'Webhooks', 'Send events to your own server', chev()),
      ])}`);
  };

  const users = () => {
    const u = (i, c, n, role, st) => `<div class="cell"><div class="av" style="--s:38px;background:${c}"><span>${i}</span></div><div class="cell-main"><span>${n}</span><small>${role}</small></div><span class="ust ${st}"><i></i>${st === 'on' ? 'Online' : st === 'away' ? 'Away' : 'Offline'}</span></div>`;
    return inSheet('Settings', 'settings', 'Users', `
      <div class="searchbar">${ic('search', 17)}<span>Search people</span></div>
      <div class="grp">${u('S', '#2F8F7E', 'Sara Zaid', 'Agent · Support', 'on')}${u('MK', '#4F5BD5', 'Mubashir Khan', 'Admin', 'off')}${u('MA', '#B8732A', 'Mona Albalawi', 'Admin · Branches', 'away')}${u('A', '#7C4DCC', 'Ahmed', 'Agent · Call Canter', 'off')}</div>
      <div class="btn-row"><button class="btn-tint">${ic('plus', 16, 2.4)} Invite a teammate</button></div>`, `<span class="nav-link">${ic('plus', 22, 2.2)}</span>`);
  };

  const teams = () => {
    const t = (e, n, k, m) => `<div class="cell"><span class="team-ic">${e}</span><div class="cell-main"><span>${n}</span><small>${m}</small></div><span class="cell-v">${k} open</span>${chev()}</div>`;
    return inSheet('Settings', 'settings', 'Teams', `
      <p class="intro-p">Teams decide who sees which conversations in the inbox.</p>
      <div class="grp">${t(ic('phone', 16, 2), 'Support', 5, 'General questions')}${t(ic('headset', 16, 2), 'Call Canter', 4, 'Phone follow-ups, urgent')}${t(ic('home', 16, 2), 'Farabi Medical Branches', 122, 'Branch bookings')}</div>`, `<span class="nav-link">${ic('plus', 22, 2.2)}</span>`);
  };

  const general = () => inSheet('Settings', 'settings', 'General', `
    <div class="grp">${field('Clinic name', '<span dir="rtl">عيادات الفارابي</span>')}${field('Website', 'farabiclinics.com/ar')}</div>
    ${group('Region', [cell({ label: 'Time zone', value: 'Riyadh (GMT+3)' }), cell({ label: 'Default language', value: 'Arabic' })])}
    ${group('Hours', [cell({ label: 'Business hours', value: 'Sun – Thu' }), cell({ label: 'Holidays', value: 'None set' })], 'Used for “Out of hours” auto-assign and bot messages.')}`);

  const billing = () => inSheet('Settings', 'settings', 'Billing & usage', `
    <div class="plan"><small>Current plan</small><b>Sample plan</b><p>Your real plan and renewal date appear here.</p></div>
    ${group('This month', [cell({ label: 'WhatsApp conversations', value: 'See Usage', to: 'report-usage' }), cell({ label: 'Paid AI messages', value: '0' }), cell({ label: 'Seats', value: '4 users' })])}
    ${group('', [cell({ icon: 'card', color: '#34C759', label: 'Payment method' }), cell({ icon: 'file', color: '#8E8E93', label: 'Invoices' })], 'Plan changes are made on the web dashboard.')}`);

  // ================= AUTH =================
  const login = () => `${statusBar()}
    <div class="login">
      <div class="lg-logo">F</div>
      <h2>Farabi Social</h2>
      <p>Sign in to your clinic’s inbox</p>
      <div class="grp">${field('Email', 'name@farabiclinics.com', true)}${field('Password', '••••••••', true)}</div>
      <button class="btn-red" ${go('inbox')}>Sign in</button>
      <span class="nav-link center">Forgot password?</span>
      <small class="lg-foot">By signing in you agree to the clinic’s data and privacy rules.</small>
    </div>${home()}`;

  // ---------- register ----------
  const add = (afterId, list) => {
    const at = SCREENS.findIndex(s => s.id === afterId) + 1;
    SCREENS.splice(at, 0, ...list);
  };
  const S = (id, tab, t, fn, d, b = []) => ({ id, tab, t, fn, d, b });
  SCREENS.unshift(S('login', 'Sign in', 'Sign in', login, 'First screen after install. Face ID can be turned on afterwards in Account, so staff don’t retype passwords.'));
  add('chat-actions', [
    S('inbox-empty', 'Inbox', 'Inbox: all caught up', inboxEmpty, 'Empty state for Mine. Instead of a blank list, it offers the next unassigned chat.', ['Empty state with a clear next action']),
    S('search', 'Inbox', 'Search', search, 'Searches contacts, messages and private notes together. Arabic matches are highlighted.', ['Grouped results like iOS Spotlight']),
    S('filters', 'Inbox', 'Filters', filters, 'Status, assignee, teams, channels and the web’s “Unread only” switch in one sheet.', ['Sheet with a single “Show N” button']),
    S('new-message', 'Inbox', 'New message', newMessage, 'Start a chat. It shows who can still get a free-form reply and who needs a WhatsApp template (24-hour rule).', ['24-hour window labels']),
  ]);
  add('contact', [S('add-contact', 'Contacts', 'New contact', addContact, 'Add someone by hand, with broadcast consent on the same screen.', ['iOS Contacts-style form'])]);
  add('new-campaign', [
    S('campaign-audience', 'Campaigns', 'New campaign: Audience', campAudience, 'Step 2: choose recipients and map template variables to contact fields.'),
    S('campaign-schedule', 'Campaigns', 'New campaign: Schedule', campSchedule, 'Step 3: send now or schedule in clinic time, with a review before sending.'),
  ]);
  add('automations', [
    S('flow', 'Automations', 'Conversation flow', flow, 'The booking bot’s steps as cards, using your real welcome and handover messages.'),
    S('behaviors', 'Automations', 'Behaviors', behaviors, 'Handover, timeouts and business hours for the bot.'),
    S('follow-up', 'Automations', 'Follow-up', followUp, 'The automatic reminder when a patient goes quiet mid-booking.'),
  ]);
  add('ai-agent', [
    S('ai-instructions', 'Automations', 'AI: Instructions', aiInstructions, 'Main instructions and extra notes, from the web Profile page, in a readable editor.'),
    S('ai-rules', 'Automations', 'AI: Rules', aiRules, 'The hard rules from your instructions, shown as cards so they’re easy to check.'),
    S('knowledge', 'Automations', 'AI: Knowledge base', knowledge, 'Questions and answers the AI agent may use. Two price answers come from your chats; the rest are samples.'),
    S('escalations', 'Automations', 'AI: Escalations', escalations, 'Each handoff reason from your instructions, with the team it goes to.'),
    S('test-chat', 'Automations', 'AI: Test chat', testChat, 'Try the AI agent as a patient. Shows knowledge look-ups and handoffs inline.'),
  ]);
  add('insights', [
    S('report-conversations', 'Insights', 'Report: Conversations', repConv, 'Web Conversations report: status chart, resolution time, satisfaction and topics.'),
    S('report-campaigns', 'Insights', 'Report: Campaigns', repCamp, 'Web Campaigns report. Click-through and revenue aren’t available for WhatsApp.'),
    S('report-contacts', 'Insights', 'Report: Contacts', repContacts, 'Active contacts, new WhatsApp contacts and where contacts came from.'),
    S('report-usage', 'Insights', 'Report: Usage', repUsage, 'Web Consumption report: WhatsApp usage by category and paid AI messages.'),
    S('report-ai', 'Insights', 'Report: AI agent', repAI, 'Web AI Agent report: resolution, handoff reasons and booking outcomes.'),
  ]);
  add('settings', [
    S('account', 'Settings', 'Account', account, 'Profile, role and security, including Face ID.'),
    S('language', 'Settings', 'Language', language, 'English or Arabic (full right-to-left), plus translation of incoming messages.'),
  ]);
  add('notifications', [
    S('templates', 'Settings', 'Templates', templates, 'WhatsApp templates and their Meta approval status.'),
    S('quick-replies', 'Settings', 'Quick replies', quickReplies, 'Saved replies, used by typing / in the reply box. Built from your agents’ real messages.'),
    S('topics', 'Settings', 'Topics', topics, 'Topics feed the Topics chart in Insights.'),
  ]);
  add('channels', [
    S('webchat', 'Settings', 'Web chat widget', webchat, 'Live preview of the website widget and its settings.'),
    S('integrations', 'Settings', 'Integrations', integrations, 'OpenAI shows a warning, because the AI report shows the usage limit was reached.'),
    S('users', 'Settings', 'Users', users, 'Teammates with live status. Admin only.'),
    S('teams', 'Settings', 'Teams', teams, 'Your three teams from the web inbox, with open counts. Admin only.'),
    S('general', 'Settings', 'General', general, 'Clinic details, time zone and business hours. Admin only.'),
    S('billing', 'Settings', 'Billing & usage', billing, 'Plan and usage. Admin only; real plan details come from your billing system.'),
  ]);
})();
