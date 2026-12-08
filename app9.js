/* Farabi Social v0.9: Conversation flow + Behaviors, matching the web Chatbot tabs.
   12 fixed bot steps (EN/AR) with a live WhatsApp preview, and the 7 behaviors in their 3 groups.
   Load after app7.js and before app5.js. */
(() => {
  const E = window.EXTRA, ST = window.ST7;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const toast = m => window.APP_TOAST && APP_TOAST(m);
  const nav = (back, right = '') => `${statusBar()}<div class="c5-nav"><button class="c-back" data-back>${ph('caret-left', 24)}${back}</button>${right}</div>`;
  const ic = (n, c = 'var(--text)', bg = '#F4F3F5', f = false) => `<span class="ic7" style="color:${c};background:${bg}">${ph(n, 19, f)}</span>`;
  ST.flang = ST.flang || 'en';
  const TEAMS = ['Support', 'Call Canter', 'Farabi Medical Branches'];
  const VARS = { clinic: ['Farabi Clinics', 'عيادات الفارابي'], name: ['Sara Ahmed', 'سارة أحمد'], doctor: ['Dr. Faisal', 'د. فيصل'], day: ['Sunday 8 Dec', 'الأحد 8 ديسمبر'], time: ['5:00 pm', '5:00 مساءً'], branch: ['Olaya', 'العليا'] };
  const fill = (t, l) => String(t).replace(/\{(\w+)\}/g, (m, k) => VARS[k] ? `<u class="v8">${VARS[k][l === 'ar' ? 1 : 0]}</u>` : m);

  // ---------- the 12 steps ----------
  const T = (en, ar) => ({ en, ar });
  const FLOW = window.FLOW8 = [
    { id: 'welcome', t: 'Welcome & language', d: 'First message; asks the customer to choose a language', kind: 'welcome', g: 'Start', i: 'hand-waving',
      f: { greet: T('Welcome to {clinic}. I am your virtual assistant.\nPlease choose your language.', 'مرحباً بكم في {clinic}. أنا مساعدك الافتراضي.\nالرجاء اختيار اللغة.'), en: 'Continue in English', ar: 'الاستمرار بالعربية' } },
    { id: 'menu', t: 'Main menu', d: 'The options a customer can pick from', kind: 'menu', g: 'Start', i: 'list-bullets',
      f: { prompt: T('Please select the service you need assistance with.', 'الرجاء اختيار الخدمة التي تحتاج المساعدة فيها.'), appt: T('New Appointment', 'حجز موعد جديد'),
        opts: [
          { l: T('Edit Booking', 'تعديل حجز'), r: T('Thank you, we will contact you soon', 'شكراً لك، سنتواصل معك قريباً'), a: 'agent' },
          { l: T('Latest Offers', 'أحدث العروض'), r: T('Please visit the following links to check our latest offers:\nhttps://farabiclinics.com/ar/offers', 'تفضل بزيارة الرابط التالي للاطلاع على أحدث عروضنا:\nhttps://farabiclinics.com/ar/offers'), a: 'menu' },
          { l: T('Medical Insurance', 'التأمين الطبي'), r: T('Thank you, we will contact you soon', 'شكراً لك، سنتواصل معك قريباً'), a: 'agent' },
          { l: T('Branches & Locations', 'الفروع والمواقع'), r: T('Please click the link below to view our branches, their locations, and to find the one closest to you: https://farabiclinics.com/ar/branches', 'اضغط على الرابط التالي لمعرفة فروعنا ومواقعها وأقرب فرع لك: https://farabiclinics.com/ar/branches'), a: 'close' },
          { l: T('Other inquiries', 'استفسارات أخرى'), r: T('Thank you, we will contact you soon', 'شكراً لك، سنتواصل معك قريباً'), a: 'agent' },
        ] } },
    { id: 'region', t: 'Region', d: 'Choose a region', kind: 'pick', g: 'Booking', i: 'map-trifold', f: { prompt: T('Choose the region:', 'اختر المنطقة:') }, sample: T(['Riyadh', 'Jeddah', 'Eastern Province'], ['الرياض', 'جدة', 'المنطقة الشرقية']) },
    { id: 'service', t: 'Service', d: 'Choose a service', kind: 'pick', g: 'Booking', i: 'tooth', f: { prompt: T('Select the service', 'اختر الخدمة') }, sample: T(['Dental', 'Dermatology', 'Laser'], ['الأسنان', 'الجلدية', 'الليزر']) },
    { id: 'branch', t: 'Branch', d: 'Choose a branch', kind: 'pick', g: 'Booking', i: 'buildings', f: { prompt: T('Select the branch', 'اختر الفرع') }, sample: T(['Olaya', 'Malqa', 'Naseem'], ['العليا', 'الملقا', 'النسيم']) },
    { id: 'doctor', t: 'Doctor', d: 'Choose a doctor', kind: 'pick', g: 'Booking', i: 'stethoscope', f: { prompt: T('Select the doctor', 'اختر الطبيب') }, sample: T(['Dr. Faisal', 'Dr. Reem', 'Any doctor'], ['د. فيصل', 'د. ريم', 'أي طبيب']) },
    { id: 'day', t: 'Day', d: 'Choose a day', kind: 'pick', g: 'Booking', i: 'calendar-blank', f: { prompt: T('Select a day', 'اختر اليوم') }, sample: T(['Sun 8 Dec', 'Mon 9 Dec', 'Tue 10 Dec'], ['الأحد 8 ديسمبر', 'الاثنين 9 ديسمبر', 'الثلاثاء 10 ديسمبر']) },
    { id: 'time', t: 'Time', d: 'Choose a time slot', kind: 'pick', g: 'Booking', i: 'clock', f: { prompt: T('Select a time', 'اختر الوقت') }, sample: T(['4:30 pm', '5:00 pm', '6:30 pm'], ['4:30 م', '5:00 م', '6:30 م']) },
    { id: 'iqama', t: 'Iqama number', d: 'Collect the residence (Iqama) number', kind: 'input', g: 'Patient details', i: 'identification-card',
      f: { prompt: T('Please send your Iqama or national ID number.', 'الرجاء إرسال رقم الإقامة أو الهوية الوطنية.'), bad: T('That ID number looks invalid. Please send the 10 digits, starting with 1 or 2.', 'رقم الهوية غير صحيح. الرجاء إرسال 10 أرقام تبدأ بـ 1 أو 2.') }, demo: ['24519', '2451987730'] },
    { id: 'phone', t: 'Phone number', d: 'Collect the phone number', kind: 'input', g: 'Patient details', i: 'phone',
      f: { prompt: T('Kindly provide us with your mobile number.\nEx: 0512345678', 'الرجاء تزويدنا برقم جوالك.\nمثال: 0512345678'), bad: T('That mobile number looks invalid. Please send a Saudi mobile number like 0512345678.', 'رقم الجوال غير صحيح. الرجاء إرسال رقم جوال سعودي مثل 0512345678.') }, demo: ['05123', '0551234567'] },
    { id: 'name', t: 'Name', d: 'Collect the customer name', kind: 'input', g: 'Patient details', i: 'user', f: { prompt: T('Please send your full name.', 'الرجاء إرسال اسمك الكامل.') }, demo: [null, 'Sara Ahmed'] },
    { id: 'confirm', t: 'Confirmation', d: 'Message sent once the appointment is booked', kind: 'confirm', g: 'Finish', i: 'check-circle',
      f: { msg: T('Dear {name},\nYour appointment with {doctor} has been confirmed for {day} at {time}, {branch} branch.\nThank you for choosing {clinic}.', 'عزيزي {name}،\nتم تأكيد موعدك مع {doctor} يوم {day} الساعة {time} في فرع {branch}.\nشكراً لاختيارك {clinic}.') } },
  ];
  const AFTER = { menu: ['arrow-u-up-left', 'Show menu again'], close: ['check-circle', 'Close conversation'], agent: ['headset', 'Assign to an agent'] };
  const L = () => ST.flang, isAr = () => L() === 'ar';
  const tx = v => (v && typeof v === 'object' && 'en' in v) ? v[L()] : v;

  // ---------- WhatsApp-style bot preview ----------
  const now = '16:40';
  const bub = (html, o = {}) => `<div class="bb8 ${o.me ? 'cu' : 'bot'} ${o.cls || ''}" ${o.dir ? `dir="${o.dir}"` : ''}>${o.me ? '' : `<b class="bb8-n">${isAr() ? 'عيادات الفارابي' : 'Farabi Clinics'}</b>`}${o.media || ''}<p dir="auto">${html}</p><time>${o.t || now}${o.me ? ` ${ph('checks', 13)}` : ''}</time></div>`;
  const btns = list => `<div class="bb8-bt">${list.map(b => `<span dir="auto">${ph('arrow-bend-up-left', 13)}${esc(b)}</span>`).join('')}</div>`;
  const listMsg = (label, items) => `<div class="bb8-bt"><span class="ls">${ph('list-bullets', 14)}${esc(label)}</span></div><div class="bb8-ls">${items.map(x => `<i dir="auto">${esc(x)}<em></em></i>`).join('')}</div>`;
  const br = s => esc(s).replace(/\n/g, '<br>');
  const preview = st => {
    const f = st.f; let h = '';
    if (st.kind === 'welcome') h = bub(fill(br(tx(f.greet)), L())) + btns([f.en, f.ar]);
    else if (st.kind === 'menu') { const items = [tx(f.appt), ...f.opts.map(o => tx(o.l))]; h = bub(br(tx(f.prompt))) + listMsg(isAr() ? 'القائمة' : 'Menu', items) + (f.opts[1] ? bub(esc(tx(f.opts[1].l)), { me: true, t: '16:41' }) + bub(br(tx(f.opts[1].r))) + `<div class="bb8-ev">${ph(AFTER[f.opts[1].a][0], 12)} ${AFTER[f.opts[1].a][1]}</div>` : ''); }
    else if (st.kind === 'pick') h = bub(br(tx(f.prompt))) + listMsg(isAr() ? 'الخيارات' : 'Options', tx(st.sample));
    else if (st.kind === 'input') h = bub(br(tx(f.prompt))) + (st.demo[0] ? bub(st.demo[0], { me: true, t: '16:41' }) + bub(br(tx(f.bad)), { cls: 'warn' }) : '') + bub(esc(st.demo[1]), { me: true, t: '16:42' });
    else if (st.kind === 'confirm') h = bub(fill(br(tx(f.msg)), L()), { cls: 'ok' });
    return h;
  };
  const prevBox = (inner, title = 'Bot preview') => `<div class="bp8"><div class="bp8-h">${ph('whatsapp-logo', 15, true)}<b>${title}</b><span>as the customer sees it</span></div><div class="bp8-b" data-prev>${inner}</div></div>`;
  const langSeg = () => `<div class="lg8" data-lang8><button data-v="en" class="${L() === 'en' ? 'on' : ''}">English</button><button data-v="ar" class="${L() === 'ar' ? 'on' : ''}">العربية</button></div>`;

  // ---------- Conversation flow: overview ----------
  const snippet = st => { const f = st.f; const v = st.kind === 'welcome' ? f.greet : st.kind === 'confirm' ? f.msg : f.prompt; return fill(esc(tx(v)).split('\n')[0], L()); };
  E.flow = { t: 'Conversation flow', g: 'Automations', p: 'automations', d: 'Web Chatbot › Conversation flow: the 12 fixed steps of the booking bot, grouped as Start, Booking, Patient details and Finish. English / العربية switch shows each step’s message in that language; tap a step to edit it with a live WhatsApp preview.',
    fn: () => { let last = ''; return `${nav('Automations')}
      <div class="scroll">
        <div class="h7"><h1>Conversation flow</h1><p>What the booking bot says at each step. The order is fixed; leave a field empty to use the default.</p></div>
        <div class="pd7 mb7">${langSeg()}</div>
        <div class="fl8">${FLOW.map((s, i) => { const head = s.g !== last ? `<div class="fl8-g">${s.g}</div>` : ''; last = s.g;
          const extra = s.kind === 'menu' ? `<div class="fl8-o">${[tx(s.f.appt), ...s.f.opts.map(o => tx(o.l))].map((o, k) => `<span dir="auto" class="${k ? '' : 'pri'}">${esc(o)}</span>`).join('')}</div>` : s.kind === 'welcome' ? `<div class="fl8-o"><span>${esc(s.f.en)}</span><span dir="rtl">${esc(s.f.ar)}</span></div>` : s.kind === 'input' && s.f.bad ? `<small class="fl8-v">${ph('shield-check', 12)} Checks the answer, re-asks if invalid</small>` : '';
          return `${head}<div class="fl8-s ${s.edited ? 'ed' : ''}" data-step="${i}" style="--d:${i * 30}ms"><span class="fl8-n tnum">${i + 1}</span><div class="fl8-c"><div class="fl8-t"><b>${s.t}</b><em>${s.edited ? 'Edited' : 'Default'}</em>${ph('caret-right', 14)}</div><small>${s.d}</small><p dir="${isAr() ? 'rtl' : 'ltr'}">${snippet(s)}</p>${extra}</div></div>`; }).join('')}</div>
        <div style="height:40px"></div></div><div class="home-ind"></div>`; },
    init: (scr, signal) => scr.addEventListener('click', e => {
      const lg = e.target.closest('[data-lang8] button'); if (lg) { ST.flang = lg.dataset.v; APP.replace('flow'); return; }
      const s = e.target.closest('[data-step]'); if (s) { ST.step = +s.dataset.step; APP.open('flowstep'); }
    }, { signal }) };

  // ---------- Conversation flow: one step ----------
  const ta = (label, key, val, o = {}) => `<label class="f7 ta7"><span>${label}<i class="cnt7 tnum"><b>${val.length}</b> / ${o.max || 1024}</i></span><textarea rows="${o.rows || 3}" dir="${isAr() && !o.ltr ? 'rtl' : 'auto'}" data-max="${o.max || 1024}" data-k="${key}">${esc(val)}</textarea>${o.vars ? `<div class="vr8">${o.vars.map(v => `<button data-var="${v}" data-for="${key}">{${v}}</button>`).join('')}</div>` : ''}${o.hint ? `<small>${o.hint}</small>` : ''}</label>`;
  const inp = (label, key, val, o = {}) => `<label class="f7"><span>${label}</span><input value="${esc(val)}" dir="${o.dir || 'auto'}" data-k="${key}">${o.hint ? `<small>${o.hint}</small>` : ''}</label>`;
  const optCard = (o, j) => `<div class="op8" data-opt="${j}"><div class="op8-h"><span class="tnum">${j + 1}</span>${inp('Option label', `opt.${j}.l`, tx(o.l))}<button class="op8-x" data-del="${j}" aria-label="Delete">${ph('trash', 17)}</button></div>
      ${ta('Reply', `opt.${j}.r`, tx(o.r), { rows: 2 })}
      <div class="f7"><span>After replying</span></div><div class="af8" data-after="${j}">${Object.entries(AFTER).map(([k, [icn, t]]) => `<button data-v="${k}" class="${o.a === k ? 'on' : ''}">${ph(icn, 15)}<span>${{ menu: 'Menu again', close: 'Close chat', agent: 'Assign agent' }[k]}</span></button>`).join('')}</div></div>`;
  const stepFields = st => {
    const f = st.f;
    if (st.kind === 'welcome') return ta('Greeting', 'greet', tx(f.greet), { vars: ['clinic'] }) + inp('English button', 'en', f.en, { dir: 'ltr' }) + inp('Arabic button', 'ar', f.ar, { dir: 'rtl', hint: 'Both buttons always show, so customers can pick either language' });
    if (st.kind === 'menu') return ta('Prompt', 'prompt', tx(f.prompt)) + inp('New appointment', 'appt', tx(f.appt), { hint: 'Always the first option. It starts the booking steps.' })
      + `<div class="gl8"><b>Custom options</b><span class="tnum" data-ocount>${f.opts.length} / 8</span></div><div class="gf7 tight">Each option answers with a text message, then shows the menu again, closes the conversation or assigns an agent.</div><div data-opts>${f.opts.map(optCard).join('')}</div><button class="add8" data-addopt ${f.opts.length >= 8 ? 'disabled' : ''}>${ph('plus', 16)} Add option</button>`;
    if (st.kind === 'pick') return ta('Prompt', 'prompt', tx(f.prompt), { rows: 2 }) + `<div class="sp8">${ic('database', '#2F8F7E', '#E6F3F0')}<div><b>Choices come from your clinic system</b><small>Live ${st.t.toLowerCase()} list from the booking system. Example: ${tx(st.sample).join(', ')}</small></div></div>`;
    if (st.kind === 'input') return ta('Prompt', 'prompt', tx(f.prompt)) + (f.bad ? ta('If invalid', 'bad', tx(f.bad), { hint: 'Sent when the answer doesn’t look right, then the bot asks again' }) : '');
    if (st.kind === 'confirm') return ta('Confirmation', 'msg', tx(f.msg), { rows: 5, vars: ['name', 'doctor', 'day', 'time', 'branch', 'clinic'], hint: 'Tap a field to insert it. It’s filled in with the booking details.' });
  };
  const setVal = (st, key, v) => {
    const f = st.f; const p = key.split('.');
    if (p[0] === 'opt') { const o = f.opts[+p[1]]; o[p[2]][L()] = v; return; }
    if (f[key] && typeof f[key] === 'object') f[key][L()] = v; else f[key] = v;
  };
  E.flowstep = { t: 'Flow step', g: 'Automations', p: 'flow', d: 'One step of the bot. The WhatsApp preview at the top updates as you type, in English or Arabic. The main menu edits its 5 of 8 custom options: label, reply and what happens after replying. Previous / next move through the 12 steps.',
    fn: () => { const i = ST.step || 0, st = FLOW[i], pv = FLOW[i - 1], nx = FLOW[i + 1]; return `${nav('Flow', `<button class="edit5" data-savestep>Save</button>`)}
      <div class="scroll fm7">
        <div class="h7 st8"><span class="st8-n">Step ${i + 1} of 12 · ${st.g}</span><h1>${st.t}</h1><p>${st.d}</p></div>
        ${prevBox(preview(st))}
        <div class="pd7 mb7">${langSeg()}</div>
        <div data-fields>${stepFields(st)}</div>
        <div class="sv7"><button class="cta6" data-savestep>Save changes</button></div>
        <div class="pn8">${pv ? `<button data-go8="${i - 1}">${ph('caret-left', 15)}<span><small>Previous</small>${pv.t}</span></button>` : '<span></span>'}${nx ? `<button data-go8="${i + 1}" class="nx"><span><small>Next</small>${nx.t}</span>${ph('caret-right', 15)}</button>` : ''}</div>
        <div style="height:30px"></div></div><div class="home-ind"></div>`; },
    init: (scr, signal) => {
      const st = FLOW[ST.step || 0], pv = () => scr.querySelector('[data-prev]').innerHTML = preview(st);
      scr.addEventListener('input', e => { const el = e.target.closest('[data-k]'); if (el) { setVal(st, el.dataset.k, el.value); pv(); } }, { signal });
      const caret = e => { const t = e.target; if (t.tagName === 'TEXTAREA') { t.dataset.caret = t.selectionStart; t.dataset.caretEnd = t.selectionEnd; } };
      ['keyup', 'mouseup', 'touchend', 'select'].forEach(ev => scr.addEventListener(ev, caret, { signal }));
      scr.addEventListener('click', e => {
        const lg = e.target.closest('[data-lang8] button'); if (lg) { ST.flang = lg.dataset.v; APP.replace('flowstep'); return; }
        const g = e.target.closest('[data-go8]'); if (g) { ST.step = +g.dataset.go8; APP.replace('flowstep'); return; }
        if (e.target.closest('[data-savestep]')) { st.edited = true; toast(`${st.t} saved`); return; }
        const vb = e.target.closest('[data-var]'); if (vb) { const t = scr.querySelector(`textarea[data-k="${vb.dataset.for}"]`); const focused = t.dataset.caret != null, s0 = focused ? +t.dataset.caret : t.value.length, s1 = focused ? +t.dataset.caretEnd : s0; t.value = t.value.slice(0, s0) + `{${vb.dataset.var}}` + t.value.slice(s1); t.dataset.caret = t.dataset.caretEnd = s0 + vb.dataset.var.length + 2; t.dispatchEvent(new Event('input', { bubbles: true })); t.focus(); return; }
        const af = e.target.closest('[data-after] button'); if (af) { const j = +af.parentElement.dataset.after; st.f.opts[j].a = af.dataset.v; af.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === af)); pv(); return; }
        const del = e.target.closest('[data-del]'); if (del) { st.f.opts.splice(+del.dataset.del, 1); rerender(); toast('Option removed'); return; }
        if (e.target.closest('[data-addopt]') && st.f.opts.length < 8) { st.f.opts.push({ l: T('New option', 'خيار جديد'), r: T('Thank you, we will contact you soon', 'شكراً لك، سنتواصل معك قريباً'), a: 'agent' }); rerender(); const last = scr.querySelector('[data-opts] .op8:last-child'); last.scrollIntoView({ behavior: 'smooth', block: 'center' }); last.querySelector('input').select(); }
      }, { signal });
      const rerender = () => { scr.querySelector('[data-fields]').innerHTML = stepFields(st); pv(); };
    } };

  // ---------- Behaviors ----------
  const BEH = window.BEH8 = [
    { k: 'idle', sec: 'When routing to a team or a user', t: 'If customer is idle', s: 'Route conversations that have been idle for too long', i: 'timer', on: true, type: 'idle', min: 30, team: 'Call Canter' },
    { k: 'route', t: 'When routing to team', s: 'Send this message when the bot routes the contact to a team', i: 'headset', on: true, type: 'msg', m: T('Please wait while we transfer the conversation to a customer service agent.', 'الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء') },
    { k: 'hours', t: 'Out of working hours', s: 'Send this message when the customer contacts outside working hours', i: 'moon-stars', on: true, type: 'msg', m: T('We are currently outside working hours. We will get back to you as soon as possible.', 'جميع عملائنا خارج اوقات العمل حاليا سيتم التواصل معكم في أقرب وقت ممكن') },
    { k: 'wait', t: 'Waiting for an agent', s: 'Sent when the customer messages after routing but before an agent replies', i: 'hourglass-medium', on: true, type: 'msg', m: T('Thanks for waiting. One of our team will reply soon to help you. Thank you for your cooperation.', 'شكراً لانتظارك، سيقوم أحد موظفينا بالرد عليك قريباً لمساعدتك. شكراً لتعاونك.') },
    { k: 'wrong', sec: 'Handling of wrong entry', t: 'Customer replied with wrong entry', s: 'Send this message when the customer sends an unexpected reply', i: 'question', on: true, type: 'msg', assign: true, ateam: 'Support', m: T('Sorry, we couldn’t identify your selection. Please choose one of the available options from the previous menu so we can assist you. Thank you for your cooperation.', 'عذراً، لم نتمكن من التعرف على اختيارك. الرجاء اختيار أحد الخيارات المتاحة من القائمة السابقة لنتمكن من مساعدتك. شكراً لتعاونك.') },
    { k: 'rating', sec: 'When a conversation is closed', t: 'Conversation rating', s: 'Ask for feedback when a teammate closes the conversation', i: 'star', on: false, type: 'rating', m: T('Thank you for contacting Farabi Clinics 💚\nWe’d love to hear how we did. Choose one of the options below; your opinion helps us improve our services and give you the care you deserve.', 'شكرًا لتواصلك مع عيادات الفارابي 💚\nنسعد بتقييمك لتجربتك معنا عبر اختيار أحد الخيارات أدناه. رأيك يساعدنا على تحسين خدماتنا وتقديم رعاية تليق بك.'), opts: ['😞 Bad', '😐 Okay', '😃 Great'] },
    { k: 'reconnect', t: 'Reconnect with same agent', s: 'Assign returning customers to the same agent they spoke with before', i: 'arrows-counter-clockwise', on: false, type: 'plain' },
  ];
  BEH.forEach(b => { b.media = b.media || 'text'; });
  const pill = on => `<span class="bs8 ${on ? 'on' : ''}"><i></i>${on ? 'Enabled' : 'Disabled'}</span>`;
  const tg = (on, attr) => `<span class="toggle ${on ? 'on' : ''}" ${attr}><i></i></span>`;
  E.behav = { t: 'Behaviors', g: 'Automations', p: 'automations', d: 'Web Chatbot › Behaviors, in its three groups. Each card shows Enabled / Disabled and can be switched right there; tap a card to edit its message with a live WhatsApp preview.',
    fn: () => `${nav('Automations')}
      <div class="scroll">
        <div class="h7"><h1>Behaviors</h1><p>What the bot says and does around handoffs, wrong answers and closed chats.</p></div>
        ${BEH.map((b, i) => `${b.sec ? `<div class="gl7">${b.sec}</div>` : ''}<div class="bh8 ${b.on ? '' : 'off'}" data-beh="${i}" style="--d:${i * 35}ms">${ic(b.i, b.on ? 'var(--brand)' : '#8E8E93', b.on ? 'var(--brand-soft)' : '#F1F0F3')}<div class="bh8-m"><div class="bh8-t"><b>${b.t}</b>${pill(b.on)}</div><small>${b.s}</small>${b.type === 'idle' ? `<span class="bh8-x">${ph('timer', 12)} ${b.min} min → ${b.team}</span>` : b.type !== 'plain' ? `<span class="bh8-x" dir="auto">${esc(b.m[L()].split('\n')[0])}</span>` : ''}${b.k === 'wrong' && b.assign ? `<span class="bh8-x">${ph('arrow-bend-down-right', 12)} Then assign to ${b.ateam}</span>` : ''}</div>${tg(b.on, `data-btog="${i}"`)}</div>`).join('')}
        <div style="height:40px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => scr.addEventListener('click', e => {
      const t = e.target.closest('[data-btog]'); if (t) { const b = BEH[+t.dataset.btog]; b.on = !b.on; APP.replace('behav'); toast(`${b.t}: ${b.on ? 'on' : 'off'}`); return; }
      const c = e.target.closest('[data-beh]'); if (c) { ST.beh = +c.dataset.beh; APP.open('behavior'); }
    }, { signal }) };

  const mediaBlock = b => b.media === 'image' ? `<div class="md8 img">${ph('image', 26)}</div>` : b.media === 'video' ? `<div class="md8 img vid">${ph('play', 22, true)}</div>` : b.media === 'document' ? `<div class="md8 doc">${ph('file-pdf', 22, true)}<span>Farabi-guide.pdf<small>PDF · 240 KB</small></span></div>` : '';
  const behPrev = b => {
    if (b.type === 'idle') return `<div class="bb8-ev">${ph('timer', 12)} No reply for ${b.min} minutes</div><div class="bb8-ev">${ph('arrow-bend-down-right', 12)} Moved to ${esc(b.team)}</div>`;
    if (b.type === 'plain') return `<div class="bb8-ev">${ph('user', 12)} Customer writes again a week later</div><div class="bb8-ev">${ph('arrows-counter-clockwise', 12)} Back to <bdi>ساره زيد</bdi>, the agent they spoke with</div>`;
    const lead = b.k === 'wrong' ? bub(isAr() ? 'ممم' : 'hmm', { me: true, t: '16:39' }) : b.k === 'wait' ? bub(isAr() ? 'متى بيردون؟' : 'When will someone reply?', { me: true, t: '16:39' }) : '';
    return lead + bub(br(b.m[L()]) || `<i class="ph8">${isAr() ? 'اكتب رسالة' : 'Start typing your message'}</i>`, { media: mediaBlock(b) }) + (b.type === 'rating' ? btns(b.opts) : '') + (b.k === 'wrong' && b.assign ? `<div class="bb8-ev">${ph('arrow-bend-down-right', 12)} ${isAr() ? 'حُوّلت المحادثة إلى' : 'Moved to'} ${esc(b.ateam)}</div>` : '');
  };
  const behFields = b => {
    if (b.type === 'idle') return `<div class="f7"><span>Idle after (minutes)</span></div><div class="stp8"><button data-stp="-5" aria-label="Less">${ph('minus', 18)}</button><b class="tnum" data-min>${b.min}</b><button data-stp="5" aria-label="More">${ph('plus', 18)}</button></div>
      <div class="f7"><span>Assign to team</span></div><div class="pd7"><div class="pl7" data-team8>${TEAMS.map(t => `<button data-v="${t}" class="${b.team === t ? 'on' : ''}">${t}</button>`).join('')}</div></div>`;
    if (b.type === 'plain') return `<div class="sp8 mx8">${ic('info', '#4F5BD5', '#EEF0FC')}<div><b>How it works</b><small>When someone who chatted before writes again, the chat goes straight to the same agent if they’re online. Otherwise it follows normal routing.</small></div></div>`;
    return `<div class="f7"><span>Message type</span></div><div class="pd7 mb7"><div class="mt8" data-media>${[['text', 'text-t', 'Text'], ['image', 'image', 'Image'], ['video', 'video-camera', 'Video'], ['document', 'file-text', 'Document']].map(([k, icn, t]) => `<button data-v="${k}" class="${b.media === k ? 'on' : ''}">${ph(icn, 16)}<span>${t}</span></button>`).join('')}</div></div>
      ${b.media !== 'text' ? `<div class="pd7 mb7"><button class="up8" data-toast="Picker opens on your phone">${ph('upload-simple', 18)} Choose ${{ document: 'a document', image: 'an image', video: 'a video' }[b.media]}</button></div>` : ''}
      ${ta(b.media === 'text' ? 'Message' : 'Caption', 'm', b.m[L()], { rows: 4 })}
      ${b.type === 'rating' ? `<div class="f7"><span>Rating options</span></div><div class="ro8">${b.opts.map((o, j) => `<input value="${esc(o)}" data-ro="${j}" dir="auto">`).join('')}</div>` : ''}
      ${b.k === 'wrong' ? `<div class="g7 as8"><div class="r7"><div class="r7-m"><b>Assign to team when customer sends wrong entry</b><small data-ast>${b.assign ? `The chat moves to ${esc(b.ateam)} after this message` : 'The bot keeps the chat and waits for a valid choice'}</small></div>${tg(b.assign, 'data-asg')}</div>
        ${b.assign ? `<div class="as8-t"><span>Team</span><div class="pl7" data-ateam>${TEAMS.map(t => `<button data-v="${t}" class="${b.ateam === t ? 'on' : ''}">${t}</button>`).join('')}</div></div>` : ''}</div>` : ''}`;
  };
  E.behavior = { t: 'Behavior', g: 'Automations', p: 'behav', d: 'Editing one behavior: Enable switch, then its settings: idle minutes and team, or the message in English / العربية as Text, Image, Video or Document (1,024 characters), and rating options. The preview shows it as the customer sees it.',
    fn: () => { const b = BEH[ST.beh || 0]; return `${nav('Behaviors', `<button class="edit5" data-saveb>Save</button>`)}
      <div class="scroll fm7">
        <div class="h7 st8"><span class="st8-n">${(BEH.slice(0, (ST.beh || 0) + 1).reverse().find(x => x.sec) || {}).sec}</span><h1>${b.t}</h1><p>${b.s}</p></div>
        ${prevBox(behPrev(b))}
        <div class="g7 en8"><div class="r7"><div class="r7-m"><b>Enable this behavior</b><small data-bst>${b.on ? 'On for all channels where the bot is on' : 'Off: nothing is sent'}</small></div>${tg(b.on, 'data-ben')}</div></div>
        ${b.type === 'msg' || b.type === 'rating' ? `<div class="pd7 mb7">${langSeg()}</div>` : ''}
        <div data-bfields class="${b.on ? '' : 'dim8'}">${behFields(b)}</div>
        <div class="sv7"><button class="cta6" data-saveb>Save changes</button></div><div style="height:30px"></div></div><div class="home-ind"></div>`; },
    init: (scr, signal) => {
      const b = BEH[ST.beh || 0], pv = () => scr.querySelector('[data-prev]').innerHTML = behPrev(b), rf = () => { scr.querySelector('[data-bfields]').innerHTML = behFields(b); pv(); };
      scr.addEventListener('input', e => { const t = e.target; if (t.dataset.k === 'm') { b.m[L()] = t.value; pv(); } if (t.dataset.ro) { b.opts[+t.dataset.ro] = t.value; pv(); } }, { signal });
      scr.addEventListener('click', e => {
        const lg = e.target.closest('[data-lang8] button'); if (lg) { ST.flang = lg.dataset.v; APP.replace('behavior'); return; }
        if (e.target.closest('[data-ben]')) { b.on = !b.on; scr.querySelector('[data-ben]').classList.toggle('on', b.on); scr.querySelector('[data-bst]').textContent = b.on ? 'On for all channels where the bot is on' : 'Off: nothing is sent'; scr.querySelector('[data-bfields]').classList.toggle('dim8', !b.on); return; }
        const sp = e.target.closest('[data-stp]'); if (sp) { b.min = Math.max(5, Math.min(240, b.min + +sp.dataset.stp)); scr.querySelector('[data-min]').textContent = b.min; pv(); return; }
        const tm = e.target.closest('[data-team8] button'); if (tm) { b.team = tm.dataset.v; tm.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === tm)); pv(); return; }
        const md = e.target.closest('[data-media] button'); if (md) { b.media = md.dataset.v; rf(); return; }
        if (e.target.closest('[data-asg]')) { b.assign = !b.assign; rf(); return; }
        const at = e.target.closest('[data-ateam] button'); if (at) { b.ateam = at.dataset.v; rf(); return; }
        if (e.target.closest('[data-saveb]')) toast(`${b.t} saved`);
      }, { signal });
    } };


  // ---------- Login (minimal) ----------
  E.login = { t: 'Sign in', g: 'Start', d: 'A quiet sign-in: logo, a clear title, email and password with show/hide, Remember me, Forgot password (sheet) and one black button. Wrong input shakes and says what’s wrong. العربية switches the whole app to Arabic. Any email and password works in the prototype.',
    fn: () => `${statusBar()}
      <div class="scroll lg9">
        <div class="lg9-bar"><button class="lg9-lang" data-lang9>${ph('translate', 16)} <span data-noi18n>${window.I18N && I18N.lang === 'ar' ? 'English' : 'العربية'}</span></button></div>
        <div class="lg9-head"><span class="lg9-logo"><img src="farabi-logo.png" alt="Al Farabi Clinics"></span><h1>Sign in</h1><p>Welcome back. Use your clinic email to open your inbox.</p></div>
        <form class="lg9-form" novalidate>
          <label class="lf9" data-f="email"><span class="lf9-l">Email</span><span class="lf9-box"><input type="email" autocomplete="username" inputmode="email" dir="ltr" placeholder="name@farabiclinics.com"></span></label>
          <label class="lf9" data-f="pw"><span class="lf9-l">Password</span><span class="lf9-box"><input type="password" autocomplete="current-password" dir="ltr" placeholder="Enter your password"><button type="button" class="lf9-eye" data-eye aria-label="Show password">${ph('eye', 19)}</button></span></label>
          <p class="lg9-err" role="alert"></p>
          <div class="lg9-row"><span class="lg9-keep on" data-keep><i>${ph('check', 12)}</i>Remember me</span><button type="button" class="lg9-fg" data-open="reset">Forgot password?</button></div>
          <button class="lg9-go" type="submit"><span class="t">Sign in</span><i class="sp"></i></button>
        </form>
        <div class="lg9-foot"><p>Trouble signing in? <button data-open="reset">Get help</button></p><small>Al Farabi Clinics · Authorized team members only</small></div>
      </div><div class="home-ind"></div>`,
    init: (scr, signal) => {
      const f = scr.querySelector('.lg9-form'), em = f.querySelector('[data-f=email] input'), pw = f.querySelector('[data-f=pw] input'), err = f.querySelector('.lg9-err'), go = f.querySelector('.lg9-go');
      const T = s => (window.I18N ? I18N.t(s) : s);
      const bad = (el, msg) => { err.textContent = T(msg); el.closest('.lf9').classList.add('bad'); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); el.focus(); };
      [em, pw].forEach(i => i.addEventListener('input', () => { i.closest('.lf9').classList.remove('bad'); err.textContent = ''; }, { signal }));
      f.addEventListener('submit', e => { e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(em.value.trim())) return bad(em, em.value.trim() ? 'That email doesn’t look right. Use your clinic email.' : 'Enter your email.');
        if (pw.value.length < 4) return bad(pw, pw.value ? 'That password is too short.' : 'Enter your password.');
        if (go.classList.contains('loading')) return;
        go.classList.add('loading');
        setTimeout(() => {
          // Preloader: ring draws around the logo while a typing bubble pulses, then the inbox fades in underneath
          const ar = window.I18N && I18N.lang === 'ar', host = scr.parentElement, pl = document.createElement('div');
          pl.className = 'pl9' + (ar ? ' ar' : '');
          pl.innerHTML = `<div class="pl9-c"><div class="pl9-mark"><svg viewBox="0 0 96 96" aria-hidden="true"><circle class="tr" cx="48" cy="48" r="45"/><circle class="arc" cx="48" cy="48" r="45"/></svg><img src="farabi-logo.png" alt=""></div><div class="pl9-bub"><i></i><i></i><i></i></div><p>${ar ? 'جارٍ فتح صندوق الوارد' : 'Opening your inbox'}</p></div>`;
          pl.style.cssText = `top:${scr.offsetTop}px;left:${scr.offsetLeft}px;width:${scr.offsetWidth}px;height:${scr.offsetHeight}px;border-radius:${getComputedStyle(scr).borderRadius}`;
          host.appendChild(pl);
          scr.querySelector('.lg9').classList.add('leave');
          setTimeout(() => { pl.classList.add('done'); }, 1500);
          setTimeout(() => { APP.root('inbox'); pl.classList.add('out'); }, 1800);
          setTimeout(() => { pl.remove(); toast('Welcome back, Sara'); }, 2200);
        }, 420);
      }, { signal });
      scr.addEventListener('click', e => {
        const eye = e.target.closest('[data-eye]'); if (eye) { const show = pw.type === 'password'; pw.type = show ? 'text' : 'password'; eye.innerHTML = ph(show ? 'eye-slash' : 'eye', 19); return; }
        const k = e.target.closest('[data-keep]'); if (k) { e.preventDefault(); k.classList.toggle('on'); return; }
        if (e.target.closest('[data-lang9]') && window.I18N) I18N.set(I18N.lang === 'ar' ? 'en' : 'ar');
      }, { signal });
    } };
  window.SH7.forgot = () => ({ t: 'Reset your password', s: 'We’ll email you a link to set a new one. It works for 30 minutes.', body: `<label class="f7"><span>Work email</span><input type="email" dir="ltr" placeholder="name@farabiclinics.com" value="${esc((document.querySelector('#scr [data-f=email] input') || {}).value || '')}"></label><div class="gf7" style="padding:0 2px">Can’t get in at all? Ask your admin to reset your account.</div>`, foot: `<button class="sh7-go" data-done="Reset link sent. Check your inbox.">Send reset link</button>` });

  // order / parents
  const O = window.ORDER7; O.unshift('login'); O.splice(O.indexOf('flow') + 1, 0, 'flowstep'); O.splice(O.indexOf('behav') + 1, 0, 'behavior');
  Object.assign(window.PARENT7, { flowstep: 'flow', behavior: 'behav' });
  window.GROUP7.login = 'Start'; window.GROUP7.inbox = 'Inbox';
})();
