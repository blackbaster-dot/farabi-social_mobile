/* Farabi Social v1.21: AI agent, matched to the web (Automations › AI agent).
   Sections: Profile (with Auto-assign new chats), Agent (data sources and what it can do), Rules (Instructions,
   Clarifications, Spam detection, Guardrails), Knowledge base (topics, scopes, edit answer), Escalations (default team,
   teams by reason, handoff message, custom rules), Follow-up and idle close, Test chat (with actions), AI reports.
   Load after app13.js and before app5.js. Uses the helpers app7 exposes as window.UI7. */
(() => {
  const E = window.EXTRA, SH = window.SH7 || {}, U = window.UI7;
  if (!U) return;
  const { nav, head, grp, ic, row, area, pills, seg, esc } = U;
  const T = s => (window.I18N ? I18N.t(s) : s);
  const toast = m => window.APP_TOAST && APP_TOAST(T(m));
  const TEAMS = ['Support', 'Call Canter', 'Farabi Medical Branches'];
  const A = () => window.A6 || (window.A6 = { mode: 'off', ch: { wa: true, fb: true, ig: true, web: true } });
  const MODES = () => window.MODES6 || { off: ['Off', 'New chats go to the menu bot.'], always: ['Always', 'Every new chat goes to the AI agent.'], offline: ['When no one is online', 'Only when no team member is online.'], hours: ['Out of hours', 'Only when no team is on shift.'] };
  const tg = (on, attr) => `<span class="toggle ${on ? 'on' : ''}" ${attr}><i></i></span>`;
  const NAME = 'مساعد خدمة العملاء لعيادات الفارابي';
  const sub = t => `<div class="sb15">${t}</div>`;
  const card = (iconName, title, desc, body, right = '') => `<div class="cd15"><div class="cd15-h">${ic(iconName, 'var(--brand)', 'var(--brand-soft)')}<div><b>${title}</b>${desc ? `<small>${desc}</small>` : ''}</div>${right}</div>${body}</div>`;
  const langTabs = (id, ar, en, ph1, ph2, max = 1024) => `<div class="lt15">${U.tabs(id, [['ar', 'العربية'], ['en', 'English']], 'ar')}</div>
    <div data-pane="${id}" data-v="ar"><label class="f7 ta7 nl15"><span><i class="cnt7 tnum"><b>${ar.length}</b> / ${max.toLocaleString()}</i></span><textarea rows="3" dir="rtl" data-max="${max}" placeholder="${esc(ph1)}">${esc(ar)}</textarea></label></div>
    <div data-pane="${id}" data-v="en" class="hide"><label class="f7 ta7 nl15"><span><i class="cnt7 tnum"><b>${en.length}</b> / ${max.toLocaleString()}</i></span><textarea rows="3" dir="ltr" data-max="${max}" placeholder="${esc(ph2)}">${esc(en)}</textarea></label></div>`;
  const stepper = (key, v, min, max, step = 5) => `<div class="stp15" data-stp15="${key}" data-min="${min}" data-max="${max}" data-step="${step}"><button data-d="-1" aria-label="Less">${ph('minus', 18)}</button><b class="tnum">${v}</b><button data-d="1" aria-label="More">${ph('plus', 18)}</button></div>`;
  const ST = window.AI15 = window.AI15 || { fuOn: true, fuMin: 15, idleOn: true, idleMin: 60, spam: true, defTeam: 'Call Canter', caps: { look: true, branch: true, book: true, close: true, tag: false, note: true } };

  // ---------- hub: same sections as the web side menu ----------
  const SECTIONS = [
    ['agentprofile', 'user', 'Profile', () => `Name, instructions, notes · Auto-assign ${MODES()[A().mode][0]}`],
    ['agentcaps', 'puzzle-piece', 'Agent', () => 'Data from Farabi, booking, branch info, outcomes'],
    ['rules', 'list-bullets', 'Rules', () => `${RULES.length} instructions the agent follows`],
    ['knowledge', 'address-book', 'Knowledge base', () => '160 answers in 7 topics'],
    ['escal', 'headset', 'Escalations', () => `Default team ${ST.defTeam} · ${ESC.length} custom rules`],
    ['followup', 'clock', 'Follow-up', () => `${ST.fuOn ? `Reminder after ${ST.fuMin} min` : 'Reminder off'} · ${ST.idleOn ? `close after ${ST.idleMin} min` : 'idle close off'}`],
    ['testchat', 'chat-circle-dots', 'Test chat', () => 'Talk to the agent as a customer would'],
    ['rep-ai', 'chart-line-up', 'AI reports', () => 'Chats, handoffs, bookings and spam'],
  ];
  const CARDS15 = () => [
    ['agentprofile', 'user', 'Profile', `Instructions · Auto-assign ${MODES()[A().mode][0]}`],
    ['agentcaps', 'puzzle-piece', 'Agent', `${Object.values(ST.caps).filter(Boolean).length} of ${Object.keys(ST.caps).length} abilities on`],
    ['rules', 'list-bullets', 'Rules', `${RULES.length} instructions`],
    ['knowledge', 'address-book', 'Knowledge base', '160 answers in 7 topics'],
    ['escal', 'headset', 'Escalations', `${ESC.length} rules · ${ST.defTeam}`],
    ['followup', 'clock', 'Follow-up', ST.fuOn ? `Reminder after ${ST.fuMin} min` : 'Reminder off'],
  ];
  E.agent = { t: 'AI agent', g: 'Automations', p: 'automations', d: 'The AI agent: name, Live and Unpublish, a few numbers and why it handed off, then every section of the agent as cards you swipe sideways: Profile, Agent, Rules, Knowledge base, Escalations and Follow-up. Try it opens the test chat.',
    fn: () => `${nav('Automations', `<button class="edit5 red6" data-sheet="unpublish">Unpublish</button>`)}
      <div class="scroll">
        <div class="ag6-hero"><div class="orb6 lg"><i></i></div><h1 dir="rtl">${NAME}</h1><p><span class="live6"><i></i>Live</span> on 4 channels · answers in Arabic and English</p></div>
        <div class="ag6-stats"><div><b class="tnum">2</b><small>AI chats</small></div><div><b class="tnum">1</b><small>Solved alone</small></div><div><b class="tnum">1</b><small>Handed off</small></div><div><b class="tnum">2</b><small>Follow-ups</small></div></div>
        <div class="sec6"><h3>Why it handed off</h3></div>
        <div class="why6"><div class="why6-r"><span>OpenAI usage limit reached</span><b>1</b></div><div class="why6-b"><i style="width:100%"></i></div><button data-sheet="integ" data-arg="openai">Check the OpenAI plan ${ph('caret-right', 12)}</button></div>
        <div class="sec6"><h3>Set up the agent</h3></div>
        <div class="hs kn6 kn15">${CARDS15().map(([id, i, t, s]) => `<div class="kn6-c" data-open="${id}"><span>${ph(i, 20)}</span><b>${t}</b><small>${s}</small></div>`).join('')}</div>
        <div class="sec6"><h3>Try it</h3></div>
        <div class="try6"><div class="try6-q" dir="rtl">كم سعر الفينير؟</div><div class="try6-a" dir="rtl">${ph('sparkle', 12, true)} سعر الفينير 1000 ريال للسن. تحب أحجز لك موعد استشارة؟</div>
          <button data-open="testchat">Open a test chat ${ph('caret-right', 12)}</button></div>
        <div style="height:40px"></div>
      </div><div class="home-ind"></div>` };

  // ---------- Profile ----------
  const INSTR = `You are the booking assistant for the clinic. You help patients book an appointment and answer simple questions about the clinic.
Booking steps:
1. Find the region, service, branch, doctor, day and time with your booking tools. Offer the options the tools return; never invent them.
2. Ask for the patient's full name and ID (iqama) number.
3. Call prepare_booking. The patient then sees a summary with Confirm and Change buttons, and the booking is made only when they tap Confirm.
You can also cancel or change a booking: follow the cancel and change rules below.
For anything else that is not a simple clinic question, call handoff.

Language:
- Reply in the same language as the customer's last message. Saudi Arabic dialect is fine.
- Use the clinic, branch, service and doctor names in that language.`;
  const NOTES = 'اسم الشركة: عيادات الفارابي\nالموقع: https://farabiclinics.com/ar/\n\nرسالة الترحيب (استخدمها في أول رد):\nمرحباً بكم في عيادات الفارابي الطبية\nسعداء بتواصلنا معكم .\n\nعن الشركة:';
  const modeList = () => `<div class="rd15" data-aimode>${Object.entries(MODES()).map(([k, [l, d]]) => `<button class="${A().mode === k ? 'on' : ''}" data-v="${k}"><i></i><span><b>${l}</b><small>${d}</small></span></button>`).join('')}</div>
    <div class="chs15"><span>Channels</span><div data-aich15>${[['wa', 'WhatsApp'], ['fb', 'Facebook'], ['ig', 'Instagram'], ['web', 'Web chat']].map(([k, l]) => `<button class="${A().ch[k] ? 'on' : ''}" data-v="${k}"><i>${ph('check', 12)}</i>${l}</button>`).join('')}</div><small>Auto-assign only works on these channels. You can still assign a chat to the AI by hand on any channel.</small></div>`;
  E.agentprofile = { t: 'Profile', g: 'Automations', p: 'agent', d: 'Who the agent is and how it talks: name, main instructions and extra notes with 20,000 counters, and Auto-assign new chats (Off, Always, When no one is online, Out of hours) with its channels.',
    fn: () => `${nav('AI agent')}
      <div class="scroll fm7 ai15">${head('Profile', 'Who the agent is and how it should talk to customers.')}
        ${card('user', 'Identity', '', `<label class="f7"><span>Name <em>*</em></span><input value="${esc(NAME)}" dir="auto"><small>Shown to your team in the inbox.</small></label>`)}
        ${card('scroll', 'Main instructions', 'How the agent should behave, its tone and what it should do.', area('', INSTR, { rows: 12, mono: true, max: 20000, dir: 'ltr' }))}
        ${card('note-pencil', 'Extra notes', 'Free text the agent can read. Use the knowledge base for questions and answers.', area('', NOTES, { rows: 7, max: 20000, dir: 'rtl' }))}
        <div id="autoassign">${card('swap', 'Auto-assign new chats', 'Send new chats to the AI agent instead of the menu bot.', modeList() + `<div class="ft15"><small>Applies to new conversations only, and only on channels where the bot is on.</small><button class="go15" data-save="Auto-assign saved">Save</button></div>`)}</div>
        <div class="sv7 stk16"><button class="cta6" data-save="Profile saved">Save profile</button></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => scr.addEventListener('click', e => {
      const m = e.target.closest('[data-aimode] > button'); if (m) { A().mode = m.dataset.v; m.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === m)); return; }
      const c = e.target.closest('[data-aich15] > button'); if (c) { A().ch[c.dataset.v] = !A().ch[c.dataset.v]; c.classList.toggle('on', A().ch[c.dataset.v]); }
    }, { signal }) };

  // ---------- Agent (capabilities) ----------
  const cap = (i, t, s, extra = '') => `<div class="cp15">${ic(i, 'var(--brand)', 'var(--brand-soft)')}<div class="cp15-m"><b>${t}${extra}</b><small>${s}</small></div></div>`;
  const capBox = (key, t, s, i) => `<div class="g7 cpb15 ${ST.caps[key] ? '' : 'off'}"><div class="cp15">${ic(i, ST.caps[key] ? 'var(--brand)' : '#8E8E93', ST.caps[key] ? 'var(--brand-soft)' : '#F1F0F3')}<div class="cp15-m"><b>${t}</b><small>${s}</small></div>${tg(ST.caps[key], `data-cap="${key}"`)}</div></div>`;
  const always = (i, t, s) => `<div class="g7 cpb15"><div class="cp15">${ic(i, 'var(--brand)', 'var(--brand-soft)')}<div class="cp15-m"><b>${t}</b><small>${s}</small></div><span class="aw15">Always on</span></div></div>`;
  const group = (key, label, items) => `<div class="g7 cpg15 ${ST.caps[key] ? '' : 'off'}"><div class="cpg15-h"><span>${label}</span>${tg(ST.caps[key], `data-cap="${key}"`)}</div>${items}</div>`;
  E.agentcaps = { t: 'Agent', g: 'Automations', p: 'agent', d: 'What the agent can see, look up and do: data sources from Farabi, information retrieval (answer questions, booking look-ups, branch info) and outcomes (create, reschedule and cancel bookings, close, tag, note, hand off).',
    fn: () => `${nav('AI agent')}
      <div class="scroll ai15">${head('Agent', 'What the agent can see, look up and do for the customer.')}
        <div class="sx15">${ph('database', 17)}<div><b>Data sources</b><small>The agent reads this data live from the Farabi system.</small></div></div>
        <div class="ds15 hs">${[['map-pin', 'Regions'], ['buildings', 'Branches'], ['stethoscope', 'Doctors'], ['file-text', 'Services']].map(([i, t]) => `<div>${ic(i)}<b>${t}</b><span>From Farabi</span></div>`).join('')}</div>
        <div class="sx15"><div><b>Information retrieval</b><small>Questions the agent answers and records it looks up.</small></div></div>
        ${always('question', 'Answer questions', 'Answers from the knowledge base, rules and extra notes.')}
        ${group('look', 'Booking', cap('calendar-check', 'Check availability', 'Finds free times for a doctor or service.') + cap('calendar-blank', 'Look up bookings', 'Lists the customer’s upcoming appointments.'))}
        ${capBox('branch', 'Branch info', 'Shares branch addresses, hours and contact details.', 'buildings')}
        <div class="sx15"><div><b>Outcomes</b><small>Actions the agent completes for the customer. Each one makes a change.</small></div></div>
        ${group('book', 'Booking', cap('calendar-check', 'Create booking', 'Books a new appointment after the customer confirms.') + cap('clock-counter-clockwise', 'Reschedule booking', 'Moves an appointment to a new time after the customer confirms.', '<em class="wo15">WhatsApp only</em>') + cap('x-circle', 'Cancel booking', 'Cancels an appointment after the customer confirms.', '<em class="wo15">WhatsApp only</em>'))}
        ${capBox('close', 'Close chat', 'Closes the chat when the customer is done.', 'check-circle')}
        ${capBox('tag', 'Tag chat', 'Adds existing tags to the chat.', 'tag')}
        ${capBox('note', 'Internal note', 'Leaves a note for the team in the chat.', 'note')}
        ${always('headset', 'Hand off to a person', 'Passes the chat to your team when it can’t help.')}
        <div style="height:40px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => scr.addEventListener('click', e => { const c = e.target.closest('[data-cap]'); if (!c) return; const k = c.dataset.cap; ST.caps[k] = !ST.caps[k]; APP.replace('agentcaps'); toast(`${ST.caps[k] ? 'On' : 'Off'}`); }, { signal }) };

  // ---------- Rules ----------
  const RULES = window.RULES15 = [
    { t: 'Be friendly', b: "- Tone: Use a Friendly, Conversational Tone and Avoid Formal language.\n- None robotic: Avoid procedural phrases like 'Please select one of the following' or 'Please enter'.", on: true },
    { t: 'never commit', b: 'As an appointment booking agent, you should never commit when the outcome is list_availablities or Info.', on: true },
    { t: 'Service', b: 'افهم الخدمة من كلام العميل وسياق المحادثة، واربط فقط المرادفات المكافئة بالخدمة المسجلة. لا تفترض نوع علاج أو مادة أو بلد تصنيع أو عدد أسنان لم يذكره العميل.', on: true },
    { t: 'Specialties', b: 'Our specialties are the following:\n- الاسنان\n- الجلدية', on: true },
    { t: 'Calling', b: "If the customer asks for a specific branch's phone number or how to call a branch, execute the actual Call request escalation to Call Center (team 18919) immediately in the SAME TURN.", on: true },
    { t: 'Refund', b: 'اذا طلب العميل الغاء موافقات التامينات، اطـ قم بالآتي:\n1: اطلب المعلومات التالية من العميل', on: false },
    { t: 'رتوش', b: 'اذا سأل العميل عن "الرتوش" فاطلب من العميل توضيح الخدمة المطلوبة:\n- ابر تجميل', on: true },
    { t: 'مسار الحجز السريع (Booking flow)', b: 'الهدف: إتمام الطلب بدقة وبأقل عدد رسائل.\n1) استخدم سياق المحادثة، واسأل عن الناقص فقط. فرّق بين حجز جديد، تعديل موعد قائم، إلغاء موعد، واستفسار.', on: true },
    { t: 'أسماء الفروع الشائعة عند المرضى (Branch aliases)', b: 'دليل الفروع وأسمائها البديلة — تمت مطابقة 30 فرعًا بين الموقع الرسمي وقاعدة Branch في 24 أكتوبر 2026.', on: true },
    { t: 'أقرب فرع والتحويل الذكي (Nearest branch & smart handoff)', b: '1) أقرب فرع: إذا ذكر المريض حيًا أو مدينة أو شارعًا غير موجود في قائمة الفروع، لا تقل أبدًا "لا يوجد لدينا فرع في حيّك" وتتوقف.', on: true },
    { t: 'Repeated Questions Escalation', b: 'لا تعتبر تعدد أسئلة العميل، أو سؤاله عن عدة خدمات، أو تصحيح بياناته، أو تغيير اليوم/الفرع سببًا للتحويل بحد ذاته.', on: true },
    { t: 'Automatic Conversion of Arabic-Indic Numerals to English Numerals', b: 'If the client enters a phone number or any other numeric value using Arabic-Indic numerals (e.g., ١١٣٦٢٤٠٣٥٣), automatically convert the numerals to English digits (1136240353) before processing the input.', on: true },
    { t: 'Verify Doctor and Appointment Availability Before Making Suggestions', b: 'When a client asks for an appointment with a specific doctor or at a specific time, always verify availability before suggesting any alternatives.', on: true },
    { t: 'Insurance Inquiries — Mandatory Escalation', b: 'Whenever a client asks about insurance or requests any insurance-related information or verification, immediately transfer the conversation to the team specified in the escalation rule.', on: true },
    { t: 'التأمينات', b: 'اذا سأل العميل عن ما إذا كان التأمين ساريًا أو مقبولًا\nاطلب من العميل ...', on: true },
    { t: 'Branch', b: 'If the customer asked or shared any information about "العريجاء" branch, then ask the customer to clarify which branch are they referring to.', on: true },
    { t: 'Promotional content', b: 'Spam only when the message is an unsolicited advertisement from a third party, promoting a product, service, offer or website that has nothing to do with Alfarabi clinic’s care of the customer.', on: true },
    { t: 'Automated business reply', b: 'Spam only when the message is a generic auto-responder from another business replying to a message our clinic sent, for example "Thank you for contacting XYZ company, we will get back to you ASAP".', on: true },
    { t: 'الحدود الطبية والمالية والخصوصية', b: '1) لا تقدّم تشخيصًا طبيًا أو جرعات أدوية أو رأيًا في علاج محدد؛ وجّه المريض لحجز كشف. في حالات الطوارئ اطلب التوجه فورًا لأقرب طوارئ أو الاتصال بـ 997.', on: true },
  ];
  const RHEAD = ['lightbulb', 'Instructions', 'Things the agent should always do, like asking for the file number first.'];
  const ruleRow = (r, i) => `<div class="ru15 ${r.on ? '' : 'off'}" data-rule="${i}"><div class="ru15-m"><b dir="auto">${esc(r.t)}</b><p dir="auto">${esc(r.b)}</p></div><div class="ru15-r"><em>${r.on ? 'Live' : 'Paused'}</em>${tg(r.on, `data-rtog="${i}"`)}</div></div>`;
  E.rules = { t: 'Rules', g: 'Automations', p: 'agent', d: 'Short named rules the agent follows on top of its main instructions, as one list like the web: Instructions with a count and Add rule. Each rule is Live or Paused; tap to edit.',
    fn: () => `${nav('AI agent')}
      <div class="scroll ai15">${head('Rules', 'Short named rules the agent follows on top of its main instructions.')}
        <div class="rs15"><div class="rs15-h">${ic(RHEAD[0], 'var(--brand)', 'var(--brand-soft)')}<div><b>${RHEAD[1]} <span class="tnum">${RULES.length}</span></b><small>${RHEAD[2]}</small></div></div>
          <button class="add24" data-radd>${ph('plus', 16)}<span>Add rule</span></button>
          <div class="g7 rl15">${RULES.map((r, j) => ruleRow(r, j)).join('')}</div></div>
        <div style="height:40px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => scr.addEventListener('click', e => {
      const t = e.target.closest('[data-rtog]'); if (t) { const r = RULES[+t.dataset.rtog]; r.on = !r.on; const row = t.closest('.ru15'); row.classList.toggle('off', !r.on); t.classList.toggle('on', r.on); row.querySelector('em').textContent = T(r.on ? 'Live' : 'Paused'); toast(`${r.t}: ${r.on ? 'Live' : 'Paused'}`); return; }
      if (e.target.closest('[data-radd]')) { ST.rule = -1; APP.open('rule'); return; }
      const r = e.target.closest('[data-rule]'); if (r) { ST.rule = +r.dataset.rule; APP.open('rule'); }
    }, { signal }) };
  E.rule = { t: 'Rule', g: 'Automations', p: 'rules', d: 'New rule, as on the web: a title and the rule (up to 8,000 characters), then Cancel or Save. Editing a rule adds Delete.',
    fn: () => { const isNew = !(ST.rule >= 0); const r = isNew ? { t: '', b: '', on: true } : RULES[ST.rule];
      return `${nav('Rules', `<button class="edit5" data-rsave>Save</button>`)}
      <div class="scroll fm7 ai15">${head('Rules', 'Short named rules the agent follows on top of its main instructions.')}
        <div class="nr24"><div class="nr24-h"><b>${isNew ? 'New rule' : 'Edit rule'}</b><button class="nr24-x" data-rcancel aria-label="${T('Cancel')}">${ph('x', 18)}</button></div>
          <label class="f7"><span>Title</span><input data-rt value="${esc(r.t)}" dir="auto"></label>
          <label class="f7 ta7"><span>Rule<i class="cnt7 tnum"><b>${r.b.length.toLocaleString()}</b> / 8,000</i></span><small class="nr24-s">Write it as a plain instruction to the agent.</small><textarea rows="7" dir="auto" data-max="8000">${esc(r.b)}</textarea></label>
          <div class="nr24-f">${isNew ? '' : `<button class="del15" data-rdel>${ph('trash', 16)} Delete</button>`}<span></span><button class="nr24-c" data-rcancel>Cancel</button><button class="nr24-g" data-rsave>Save</button></div></div>
        <div style="height:30px"></div></div><div class="home-ind"></div>`; },
    init: (scr, signal) => {
      scr.addEventListener('click', e => {
        if (e.target.closest('[data-rcancel]')) return APP.goBack();
        if (e.target.closest('[data-rsave]')) {
          const t = scr.querySelector('[data-rt]').value.trim(), b = scr.querySelector('textarea').value.trim();
          if (!t) { scr.querySelector('[data-rt]').focus(); return toast('Give the rule a title'); }
          if (ST.rule >= 0) Object.assign(RULES[ST.rule], { t, b }); else RULES.push({ t, b, on: true });
          toast(ST.rule >= 0 ? 'Rule saved' : 'Rule added'); return APP.goBack();
        }
        if (e.target.closest('[data-rdel]')) SHEET.open('rdel15');
      }, { signal });
    } };
  SH.rdel15 = () => ({ t: 'Delete this rule?', s: 'The agent stops following it right away.', danger: true, foot: `<button class="sh7-btn sec" data-shx>Cancel</button><button class="sh7-btn danger" data-rdelgo>Delete rule</button>`,
    init: (el, close) => el.querySelector('[data-rdelgo]').addEventListener('click', () => { RULES.splice(ST.rule, 1); close(); setTimeout(() => { APP.goBack(); toast('Rule deleted'); }, 200); }) });

  // ---------- Knowledge base ----------
  const TOPICS = [['All', 160], ['General', 63], ['Insurance', 2], ['Pricing', 4], ['Policies', 26], ['Working hours', 0], ['Services', 15], ['Other', 50]];
  const KB = window.KB15 = [
    { topic: 'General', scope: 'branch', branch: 'Al Andalus Medina', q: 'معلومات فرع Al Andalus Medina (1)', a: 'Google maps link: https://share.google/EINOPB6cw742EYAK3 Branch Working Hours: everyday except fridays: 08:00 am - 12:00 am | Friday: 04:00 pm - 10:00 pm Address: 7774 عبدالعزيزبن ابى رواد، الراية، المدينة المنورة 42312، المملكة العربية السعودية', on: true },
    { topic: 'General', scope: 'branch', branch: 'Al Andalus Medina', q: 'معلومات فرع Al Andalus Medina (2)', a: 'موقع الفرع : https://share.google/1AVAnKqLU37MjK9Dg رقم الهاتف : 0112027500', on: true },
    { topic: 'General', scope: 'branch', branch: 'Al Andalus Medina', q: 'معلومات فرع Al Andalus Medina (3)', a: 'دليل أطباء فرع الاندلس المدينه المنورة (المصدر: موقع عيادات الفارابي الرسمي). استخدمه للإجابة عن: من الأطباء المتاحون في الفرع، تخصص كل طبيب، خبرته ومؤهلاته.', on: true },
    { topic: 'Pricing', scope: 'all', branch: '', q: 'كم سعر الفينير؟', a: 'الفينير 1000 ريال للسن والإيماكس 1500 ريال للسن. الأسعار قد تختلف حسب الحالة بعد الكشف.', on: true },
    { topic: 'Insurance', scope: 'all', branch: '', q: 'هل تقبلون التأمين؟', a: 'نعم نقبل أغلب شركات التأمين. للتحقق من تغطيتك يتم تحويلك لفريق خدمة العملاء.', on: true },
    { topic: 'Policies', scope: 'all', branch: '', q: 'ما سياسة إلغاء الموعد؟', a: 'يمكن إلغاء الموعد أو تعديله قبل 24 ساعة دون أي رسوم.', on: true },
    { topic: 'Services', scope: 'all', branch: '', q: 'هل عندكم تبييض أسنان بالليزر؟', a: 'نعم، نوفر تبييض الأسنان بالليزر في أغلب الفروع. الجلسة تستغرق حوالي ساعة.', on: true },
    { topic: 'Other', scope: 'all', branch: '', q: 'هل يوجد مواقف للسيارات؟', a: 'نعم، تتوفر مواقف مجانية في جميع الفروع.', on: false },
  ];
  const KF = { topic: 'All', scope: 'all', q: '' };
  // what an answer can apply to: the whole clinic, or one branch, doctor or service
  const APPLY = window.APPLY24 = [
    ['clinic', 'All clinics', [['All clinics', 'Every branch, doctor and service', 'buildings']]],
    ['branch', 'Branches', [['Olaya', 'Riyadh'], ['Al Malqa', 'Riyadh'], ['Al Rawdah', 'Riyadh'], ['Al Uraija', 'Riyadh'], ['Al Andalus Medina', 'Medina'], ['Al Hamra', 'Jeddah']]],
    ['doctor', 'Doctors', [['Dr. Faisal Al Harbi', 'Dentist · Olaya'], ['Dr. Noura Al Qahtani', 'Dermatologist · Al Malqa'], ['Dr. Khalid Al Otaibi', 'Orthodontist · Al Rawdah'], ['Dr. Reem Al Shehri', 'Dentist · Al Andalus Medina'], ['Dr. Ahmed Al Zahrani', 'Implants · Al Hamra']]],
    ['service', 'Services', [['Teeth cleaning', 'Dental'], ['Veneers', 'Dental'], ['Laser whitening', 'Dental'], ['Dental implants', 'Dental'], ['Braces', 'Orthodontics'], ['Dermatology consultation', 'Skin'], ['Botox and fillers', 'Skin']]],
  ];
  const APICON = { clinic: 'buildings', branch: 'map-pin', doctor: 'stethoscope', service: 'tooth' };
  const scopeName = k => k.scope === 'all' ? T('All clinics') : `${T({ branch: 'Branch', doctor: 'Doctor', service: 'Service' }[k.scope] || 'Branch')}: ${k.branch}`;
  const kbList = () => { const q = KF.q.toLowerCase(); const l = KB.map((k, i) => [k, i]).filter(([k]) => (KF.topic === 'All' || k.topic === KF.topic) && (KF.scope === 'all' || (KF.scope === 'clinicwide' ? k.scope === 'all' : k.scope === KF.scope)) && (!q || (k.q + ' ' + k.a + ' ' + k.branch).toLowerCase().includes(q)));
    return l.length ? l.map(([k, i]) => `<div class="kb15 ${k.on ? '' : 'off'}" data-kb="${i}"><div class="kb15-t"><span class="kt15">${T(k.topic)}</span><span class="ks15">${esc(scopeName(k))}</span>${k.on ? '' : `<span class="ks15 p">Paused</span>`}</div><b dir="auto">${esc(k.q)}</b><p dir="auto">${esc(k.a)}</p></div>`).join('')
      : `<div class="empty5">${ph('address-book', 28)}<b>${T('No answers here')}</b><small>${T('Try another topic or clear the search')}</small></div>`; };
  E.knowledge = { t: 'Knowledge base', g: 'Automations', p: 'agent', d: 'Questions and answers the agent uses to reply: topic chips with counts, search, scope (all branches or one branch), and Add answer. Tap one to edit it.',
    fn: () => `${nav('AI agent', `<button class="ib16" data-kbadd aria-label="${T('Add answer')}">${ph('plus', 22)}</button>`)}
      <div class="scroll ai15"><div class="h7 kbh16"><h1>${T('Knowledge base')}</h1></div>
        <div class="kbs15"><label class="sr7">${ph('magnifying-glass', 17)}<input placeholder="${T('Search')}" dir="auto" data-kbq15 value="${esc(KF.q)}"></label><button class="ib16 sc16 ${KF.scope !== 'all' ? 'on' : ''}" data-sheet="kbscope" aria-label="${T('Applies to')}">${ph('funnel-simple', 19)}</button></div>
        <div class="hs chips kt15w" data-kbt>${TOPICS.map(([t, n]) => `<span class="chip ${KF.topic === t ? 'on' : ''}" data-v="${t}">${T(t)} <b class="tnum">${n}</b></span>`).join('')}</div>
        <div class="kbl15" data-kbl>${kbList()}</div><div style="height:40px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => {
      const re = () => { scr.querySelector('[data-kbl]').innerHTML = kbList(); };
      scr.querySelector('[data-kbq15]').addEventListener('input', e => { KF.q = e.target.value.trim(); re(); }, { signal });
      scr.addEventListener('click', e => {
        const c = e.target.closest('[data-kbt] .chip'); if (c) { KF.topic = c.dataset.v; scr.querySelectorAll('[data-kbt] .chip').forEach(x => x.classList.toggle('on', x === c)); re(); return; }
        if (e.target.closest('[data-kbadd]')) { ST.kb = -1; APP.open('kbedit'); return; }
        const k = e.target.closest('[data-kb]'); if (k) { ST.kb = +k.dataset.kb; APP.open('kbedit'); }
      }, { signal });
      window.KB15re = () => { const b = scr.querySelector('[data-sheet=kbscope]'); if (b) b.classList.toggle('on', KF.scope !== 'all'); re(); };
    } };
  SH.kbscope = () => ({ t: 'Applies to', body: `<div class="op7">${[['all', 'All scopes', 'Every answer'], ['clinicwide', 'All clinics', 'Answers for the whole clinic'], ['branch', 'One branch', 'Answers for a single branch'], ['doctor', 'One doctor', 'Answers about a single doctor'], ['service', 'One service', 'Answers about a single service']].map(([v, t, s]) => `<button data-v="${v}" class="${KF.scope === v ? 'on' : ''}"><span class="ox7"><b>${T(t)}</b><small>${T(s)}</small></span><i class="ck7">${ph('check', 13)}</i></button>`).join('')}</div>`,
    init: (el, close) => el.querySelector('.op7').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; KF.scope = b.dataset.v; window.KB15re && KB15re(); setTimeout(close, 150); }) });
  E.kbedit = { t: 'Answer', g: 'Automations', p: 'knowledge', d: 'Add or edit an answer: topic, applies to (all branches or one branch, with its name), question, answer (4,000 characters) and Live.',
    fn: () => { const k = ST.kb >= 0 ? KB[ST.kb] : { topic: 'General', scope: 'all', branch: '', q: '', a: '', on: true }; const isNew = ST.kb < 0;
      return `${nav('Knowledge base', `<button class="edit5" data-kbsave>Save</button>`)}
      <div class="scroll fm7 ai15">${head(isNew ? 'Add answer' : 'Edit answer', '')}
        <div class="f7"><span>Topic</span></div><div class="pd7 mb7 hsx16">${pills('kbtopic15', TOPICS.slice(1).map(([t]) => [t, T(t)]), k.topic)}</div>
        <div class="f7"><span>Applies to</span></div><button class="dd24" data-sheet="kbapply" data-ap="${k.scope}" data-apv="${esc(k.branch)}">${ph(APICON[k.scope === 'all' ? 'clinic' : k.scope] || 'buildings', 18)}<span class="dd24-v" dir="auto">${esc(k.scope === 'all' ? T('All clinics') : k.branch)}</span><small>${k.scope === 'all' ? '' : T({ branch: 'Branch', doctor: 'Doctor', service: 'Service' }[k.scope])}</small>${ph('caret-down', 16)}</button>
        <label class="f7"><span>Question</span><input data-kbqq value="${esc(k.q)}" placeholder="What does the customer ask?" dir="auto"></label>
        ${area('Answer', k.a, { rows: 7, max: 4000, dir: 'auto', p: 'What the agent should answer' })}
        <div class="g7"><div class="r7"><div class="r7-m"><b>Live</b><small>Paused answers are kept but not used</small></div>${tg(k.on, 'data-kblive')}</div></div>
        <div class="sv7"><button class="cta6" data-kbsave>${isNew ? 'Add answer' : 'Save'}</button>${isNew ? '' : `<button class="del15" data-kbdel>${ph('trash', 16)} Delete answer</button>`}</div><div style="height:30px"></div></div><div class="home-ind"></div>`; },
    init: (scr, signal) => {
      let live = ST.kb >= 0 ? KB[ST.kb].on : true;
      scr.addEventListener('click', e => {
        if (e.target.closest('[data-kblive]')) { live = !live; e.target.closest('[data-kblive]').classList.toggle('on', live); return; }
        if (e.target.closest('[data-kbsave]')) {
          const q = scr.querySelector('[data-kbqq]').value.trim(), a = scr.querySelector('textarea').value.trim();
          if (!q || !a) { (q ? scr.querySelector('textarea') : scr.querySelector('[data-kbqq]')).focus(); return toast('Fill in the question and the answer'); }
          const v = { topic: (scr.querySelector('[data-sel=kbtopic15] .on') || {}).dataset?.v || 'General', scope: scr.querySelector('[data-ap]').dataset.ap, branch: scr.querySelector('[data-ap]').dataset.apv, q, a, on: live };
          if (ST.kb >= 0) Object.assign(KB[ST.kb], v); else KB.unshift(v);
          toast(ST.kb >= 0 ? 'Answer saved' : 'Answer added'); return APP.goBack();
        }
        if (e.target.closest('[data-kbdel]')) SHEET.open('kbdel15');
      }, { signal });
    } };
  SH.kbapply = () => { const b = document.querySelector('#scr [data-ap]'), cur = b ? (b.dataset.ap === 'all' ? 'clinic|All clinics' : `${b.dataset.ap}|${b.dataset.apv}`) : 'clinic|All clinics';
    return { t: 'Applies to', body: `<label class="sr7 ap24-q">${ph('magnifying-glass', 17)}<input placeholder="${T('Search branches, doctors, services')}" dir="auto" data-apq></label><div class="ap24">${APPLY.map(([k, g, items]) => `<div class="ap24-g" data-apg>${k === 'clinic' ? '' : `<div class="gl7">${T(g)} <span class="tnum">${items.length}</span></div>`}<div class="op7">${items.map(([n, s2]) => `<button data-k="${k}" data-n="${esc(n)}" class="${cur === `${k}|${n}` ? 'on' : ''}">${ic(APICON[k], 'var(--brand)', 'var(--brand-soft)')}<span class="ox7"><b dir="auto">${T(n)}</b><small>${T(s2)}</small></span><i class="ck7">${ph('check', 13)}</i></button>`).join('')}</div></div>`).join('')}</div>`,
      init: (el, close) => {
        el.querySelector('[data-apq]').addEventListener('input', e => { const q = e.target.value.trim().toLowerCase(); el.querySelectorAll('[data-apg]').forEach(g => { let any = 0; g.querySelectorAll('[data-n]').forEach(x => { const m = !q || x.textContent.toLowerCase().includes(q); x.style.display = m ? '' : 'none'; any |= m; }); g.style.display = any ? '' : 'none'; }); });
        el.querySelector('.ap24').addEventListener('click', e => { const o = e.target.closest('[data-n]'); if (!o) return; const d = document.querySelector('#scr [data-ap]'); if (d) { const k = o.dataset.k, n = o.dataset.n; d.dataset.ap = k === 'clinic' ? 'all' : k; d.dataset.apv = k === 'clinic' ? '' : n; d.querySelector('.dd24-v').textContent = T(n); d.querySelector('small').textContent = k === 'clinic' ? '' : T({ branch: 'Branch', doctor: 'Doctor', service: 'Service' }[k]); d.querySelector('svg').outerHTML = ph(APICON[k], 18); } el.querySelectorAll('[data-n]').forEach(x => x.classList.toggle('on', x === o)); setTimeout(close, 150); });
      } }; };
  SH.kbdel15 = () => ({ t: 'Delete this answer?', s: 'The agent stops using it right away.', danger: true, foot: `<button class="sh7-btn sec" data-shx>Cancel</button><button class="sh7-btn danger" data-kbdelgo>Delete answer</button>`,
    init: (el, close) => el.querySelector('[data-kbdelgo]').addEventListener('click', () => { KB.splice(ST.kb, 1); close(); setTimeout(() => { APP.goBack(); toast('Answer deleted'); }, 200); }) });

  // ---------- Escalations ----------
  const REASONS15 = [['asked', 'Asked for a person', 'The customer asked to talk to a person.'], ['upset', 'Customer is upset', 'The customer is angry or unhappy.'], ['stuck', 'Agent is stuck', 'The chat is going in circles and the agent can’t move it forward.'], ['know', 'Missing knowledge', 'The agent doesn’t know the answer.'], ['cap', 'Missing capability', 'The customer wants something the agent can’t do.']];
  ST.byReason = ST.byReason || Object.fromEntries(REASONS15.map(([k]) => [k, 'Call Canter']));
  ST.handoff = ST.handoff || { ar: '', en: '' };
  const ESC = window.ESC15 = [
    { t: 'Call request', team: 'Call Canter', b: 'طلب رقم هاتف فرع أو وسيلة الاتصال الهاتفي بفرع محدد هو طلب تحويل بشري، مثل «أبغى رقم فرع ساري»، «رقم فرع اليرموك» أو «كيف أتصل بفرع الخليج؟». نفّذ إجراء التصعيد الفعلي فورًا.', on: true },
    { t: 'Insurance check (تشييك التأمين) — أي طلب تحقق من التأمين', team: 'Call Canter', b: 'HIGHEST PRIORITY — at any point in the conversation, route ANY insurance inquiry to Call Center immediately in the SAME TURN by executing the actual escalation action.', on: true },
    { t: 'Refund', team: 'Call Canter', b: 'If a customer asked about cancelling insurance, then route the conversation to the team.', on: true },
    { t: 'Doctor follow-up', team: 'Call Canter', b: 'When a patient asks to contact, reach, or follow up with a doctor, execute the actual escalation to Call Center immediately in the SAME TURN.', on: true },
    { t: 'شكوى', team: 'Call Canter', b: 'إذا طلب العميل رفع شكوى أو متابعة شكوى، اعتذر باختصار ونفّذ إجراء التحويل الفعلي إلى Call Center فورًا في نفس الدور.', on: true },
    { t: 'تحويل التامين', team: 'Call Canter', b: 'إذا ذكر العميل أن معه تحويلًا من شركة التأمين ويريد التوجه إلى فرع أو التحقق من التحويل، نفّذ التصعيد الفعلي إلى Call Center فورًا.', on: true },
    { t: 'متابعة ما بعد الزيارة والطلبات الإدارية', team: 'Call Canter', b: 'عند طلب متابعة تخص زيارة أو علاجًا سابقًا وتتطلب تحققًا من الفرع أو الموظفة: وصول أو جاهزية تركيبة/تلبيسة/عمل معمل، متابعة إجازة مرضية لم تصل.', on: true },
  ];
  const teamBtn = (key, v) => `<button class="tm15" data-sheet="team15" data-arg="${key}"><span>${esc(v || 'Channel’s team')}</span>${ph('caret-down', 14)}</button>`;
  E.escal = { t: 'Escalations', g: 'Automations', p: 'agent', d: 'When the agent hands a chat to a person and which team gets it: a default team, a team for each reason, the handoff message in Arabic and English, and custom escalation rules with their team.',
    fn: () => `${nav('AI agent')}
      <div class="scroll ai15">${head('Escalations', 'When the agent hands a chat to a person, and which team gets it.')}
        ${card('headset', 'Default team', 'Gets every handoff that has no team of its own. Empty means the channel’s team.', `<div class="pd15">${teamBtn('def', ST.defTeam)}</div>`)}
        ${card('arrow-bend-down-right', 'Teams by reason', 'Send each kind of handoff to the right team. Empty means the default team.', `<div class="rr15">${REASONS15.map(([k, t, s]) => `<div class="rr15-i"><div><b>${t}</b><small>${s}</small></div>${teamBtn(k, ST.byReason[k])}</div>`).join('')}</div>`)}
        ${card('chat-circle-text', 'Handoff message', 'Sent to the customer when the chat goes to a person. Leave empty to use the built-in text.', `<div class="pd15">${langTabs('ho15', ST.handoff.ar, ST.handoff.en, 'مثال: سيرد عليك أحد أعضاء فريقنا قريبًا.', 'e.g. Someone from our team will reply soon.')}</div><div class="ft15"><span></span><button class="go15" data-save="Handoff message saved">Save</button></div>`)}
        <div class="rs15"><div class="rs15-h">${ic('flow-arrow', 'var(--brand)', 'var(--brand-soft)')}<div><b>Custom escalation rules <span class="tnum">${ESC.length}</span></b><small>Hand off in your own cases, like insurance approvals, and pick the team.</small></div><button class="add15" data-eadd aria-label="Add rule">${ph('plus', 16)}</button></div>
          <div class="g7 rl15">${ESC.map((r, i) => `<div class="ru15 ${r.on ? '' : 'off'}" data-esc="${i}"><div class="ru15-m"><b dir="auto">${esc(r.t)} <span class="tt15">${esc(r.team)}</span></b><p dir="auto">${esc(r.b)}</p></div><div class="ru15-r">${tg(r.on, `data-etog="${i}"`)}</div></div>`).join('')}</div></div>
        <div style="height:40px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => scr.addEventListener('click', e => {
      const t = e.target.closest('[data-etog]'); if (t) { const r = ESC[+t.dataset.etog]; r.on = !r.on; t.classList.toggle('on', r.on); t.closest('.ru15').classList.toggle('off', !r.on); return; }
      if (e.target.closest('[data-eadd]')) { ST.esc = -1; APP.open('escrule'); return; }
      const r = e.target.closest('[data-esc]'); if (r) { ST.esc = +r.dataset.esc; APP.open('escrule'); }
    }, { signal }) };
  SH.team15 = key => ({ t: 'Team', s: key === 'def' ? 'Default team for handoffs' : (REASONS15.find(r => r[0] === key) || [])[1], body: `<div class="op7">${['', ...TEAMS].map(v => `<button data-v="${esc(v)}" class="${(key === 'def' ? ST.defTeam : ST.byReason[key]) === v ? 'on' : ''}"><span class="ox7"><b>${v ? esc(v) : T(key === 'def' ? 'Channel’s team' : 'Default team')}</b></span><i class="ck7">${ph('check', 13)}</i></button>`).join('')}</div>`,
    init: (el, close) => el.querySelector('.op7').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; if (key === 'def') ST.defTeam = b.dataset.v; else ST.byReason[key] = b.dataset.v; setTimeout(() => { close(); APP.replace('escal'); }, 150); }) });
  E.escrule = { t: 'Escalation rule', g: 'Automations', p: 'escal', d: 'Add or edit a custom escalation: name, when to hand off, the team and Live.',
    fn: () => { const r = ST.esc >= 0 ? ESC[ST.esc] : { t: '', b: '', team: 'Call Canter', on: true }; const isNew = ST.esc < 0;
      return `${nav('Escalations', `<button class="edit5" data-esave>Save</button>`)}
      <div class="scroll fm7 ai15">${head(isNew ? 'New escalation rule' : 'Edit escalation rule', 'Hand off in your own cases and pick the team.')}
        <label class="f7"><span>Name</span><input data-et value="${esc(r.t)}" placeholder="e.g. Insurance approval" dir="auto"></label>
        ${area('When to hand off', r.b, { rows: 7, max: 4000, dir: 'auto', p: 'Describe the case so the agent recognises it.' })}
        <div class="f7"><span>Team</span></div><div class="pd7 mb7">${pills('eteam15', TEAMS, r.team)}</div>
        <div class="g7"><div class="r7"><div class="r7-m"><b>Live</b></div>${tg(r.on, 'data-elive')}</div></div>
        <div class="sv7"><button class="cta6" data-esave>${isNew ? 'Add rule' : 'Save rule'}</button>${isNew ? '' : `<button class="del15" data-edel>${ph('trash', 16)} Delete rule</button>`}</div><div style="height:30px"></div></div><div class="home-ind"></div>`; },
    init: (scr, signal) => {
      let live = ST.esc >= 0 ? ESC[ST.esc].on : true;
      scr.addEventListener('click', e => {
        if (e.target.closest('[data-elive]')) { live = !live; e.target.closest('[data-elive]').classList.toggle('on', live); return; }
        if (e.target.closest('[data-esave]')) { const t = scr.querySelector('[data-et]').value.trim(); if (!t) { scr.querySelector('[data-et]').focus(); return toast('Give the rule a name'); }
          const v = { t, b: scr.querySelector('textarea').value.trim(), team: (scr.querySelector('[data-sel=eteam15] .on') || {}).dataset?.v || 'Call Canter', on: live };
          if (ST.esc >= 0) Object.assign(ESC[ST.esc], v); else ESC.push(v); toast(ST.esc >= 0 ? 'Rule saved' : 'Rule added'); return APP.goBack(); }
        if (e.target.closest('[data-edel]')) { ESC.splice(ST.esc, 1); toast('Rule deleted'); APP.goBack(); }
      }, { signal });
    } };

  // ---------- Follow-up and idle close ----------
  E.followup = { t: 'Follow-up', g: 'Automations', p: 'agent', d: 'What the agent does when the customer stops replying: one follow-up reminder after 5 to 1,380 minutes, and closing idle chats, each with its message in Arabic and English.',
    fn: () => `${nav('AI agent')}
      <div class="scroll ai15">${head('Follow-up and idle close', 'What the agent does when the customer stops replying.')}
        ${card('bell-ringing', 'Follow-up message', 'Send one reminder when the customer goes quiet.', `<div class="fz15 ${ST.fuOn ? '' : 'dim15'}" data-fz="fu"><div class="f7"><span>After (minutes)</span></div><div class="pd15">${stepper('fuMin', ST.fuMin, 5, 1380)}<small class="hn15">Between 5 and 1380 minutes of silence.</small></div><div class="pd15">${langTabs('fu15', '', '', 'مثال: هل ما زلت معنا؟ يمكنني مساعدتك في إكمال حجزك.', 'e.g. Are you still there? I can help you finish your booking.')}</div></div>
          <div class="ft15"><span></span><button class="go15" data-save="Follow-up saved">Save changes</button></div>`, tg(ST.fuOn, 'data-fon="fuOn"'))}
        ${card('power', 'Close idle chats', 'Close the chat when the customer doesn’t reply to the follow-up.', `<div class="fz15 ${ST.idleOn ? '' : 'dim15'}" data-fz="idle"><div class="f7"><span>Close after (minutes)</span></div><div class="pd15">${stepper('idleMin', ST.idleMin, 5, 1380)}<small class="hn15">Counted from the follow-up message.</small></div><div class="pd15">${langTabs('ic15', 'شكرًا لتواصلك مع عيادات الفارابي، تم إغلاق المحادثة. راسلنا في أي وقت 🌿', 'Thanks for contacting Farabi Clinics. We’ve closed this chat; message us any time 🌿', 'رسالة الإغلاق', 'Closing message')}</div></div>
          <div class="ft15"><span></span><button class="go15" data-save="Idle close saved">Save changes</button></div>`, tg(ST.idleOn, 'data-fon="idleOn"'))}
        <div style="height:40px"></div></div><div class="home-ind"></div>`,
    init: (scr, signal) => scr.addEventListener('click', e => {
      const f = e.target.closest('[data-fon]'); if (f) { const k = f.dataset.fon; ST[k] = !ST[k]; f.classList.toggle('on', ST[k]); scr.querySelector(`[data-fz="${k === 'fuOn' ? 'fu' : 'idle'}"]`).classList.toggle('dim15', !ST[k]); return; }
      const b = e.target.closest('[data-stp15] button'); if (b) { const s = b.parentElement, k = s.dataset.stp15, mn = +s.dataset.min, mx = +s.dataset.max, st = +s.dataset.step; ST[k] = Math.max(mn, Math.min(mx, ST[k] + st * +b.dataset.d)); s.querySelector('b').textContent = ST[k]; }
    }, { signal }) };

  // ---------- Test chat: banner and an actions log ----------
  const TC = E.testchat;
  if (TC) {
    const fn0 = TC.fn, init0 = TC.init;
    TC.d = 'Talk to the agent as a customer would. Uses the saved settings; nothing is booked, cancelled or sent to a real customer. Actions shows what the agent did or would do.';
    TC.fn = () => fn0().replace('<button class="edit5" data-reset7>Reset</button>', `<button class="edit5" data-sheet="tcact">${ph('list-bullets', 16)} Actions</button><button class="edit5" data-reset7>${ph('arrow-counter-clockwise', 16)} Reset</button>`)
      .replace('<div class="c-bar">', `<div class="tcb15">${ph('info', 16)} <span>Uses the saved settings. Nothing is booked, cancelled or sent to a real customer.</span></div><div class="c-bar">`);
    TC.init = (scr, signal) => {
      window.TCACT15 = [];
      if (init0) init0(scr, signal);
      const th = scr.querySelector('[data-tc]');
      const log = (txt, isEv) => {
        const r = isEv ? ['headset', `Hand off to ${ST.byReason.asked || ST.defTeam} · asked for a person`] : /997|ألم|نزيف/.test(txt) ? ['shield-check', 'Guardrail: emergency advice'] : /فروع|branch|العليا/.test(txt) ? ['buildings', 'Looked up branches'] : /ريال|price|سعر/.test(txt) ? ['address-book', 'Answered from the knowledge base · Pricing'] : /موظف|team|فريق|person|تحويل/.test(txt) ? ['headset', `Hand off to ${ST.byReason.asked || ST.defTeam} · asked for a person`] : null;
        const last = window.TCACT15[window.TCACT15.length - 1]; if (r && !(last && last[1] === r[1])) window.TCACT15.push(r);
      };
      const mo = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && (n.classList.contains('bot') || n.classList.contains('ev') || n.querySelector('.ev'))) log(n.textContent || '', n.classList.contains('ev')); })));
      mo.observe(th, { childList: true }); signal.addEventListener('abort', () => mo.disconnect());
      scr.addEventListener('click', e => { if (e.target.closest('[data-reset7]')) window.TCACT15 = []; }, { signal, capture: true });
    };
  }
  SH.tcact = () => ({ t: 'Actions', s: 'What the agent did or would do.', body: (window.TCACT15 || []).length ? `<div class="ta15">${TCACT15.map(([i, t]) => `<div>${ic(i, 'var(--brand)', 'var(--brand-soft)')}<b>${T(t)}</b></div>`).join('')}</div>` : `<div class="empty5 sm15"><b>${T('No actions yet')}</b><small>${T('Ask about prices, branches or a person to see what the agent does.')}</small></div>` });

  // order and parents
  const O = window.ORDER7; if (O) { const i = O.indexOf('agentprofile'); if (i >= 0) O.splice(i + 1, 0, 'agentcaps'); const r = O.indexOf('rules'); if (r >= 0) O.splice(r + 1, 0, 'rule'); const k = O.indexOf('knowledge'); if (k >= 0) O.splice(k + 1, 0, 'kbedit'); const s = O.indexOf('escal'); if (s >= 0) O.splice(s + 1, 0, 'escrule'); }
  Object.assign(window.PARENT7 || {}, { agentcaps: 'agent', rule: 'rules', kbedit: 'knowledge', escrule: 'escal' });
})();
