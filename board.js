/* Figma boards: renders every screen (and key sheets) of the real app as static 390×844 frames on one page,
   so a URL-to-Figma plugin can import a whole section as editable layers in one go.
   board.html            → index of boards
   board.html?set=inbox  → that section; add &lang=ar for Arabic. */
(() => {
  const S = (id, label, pre, sheet, arg, post) => ({ id, label, pre, sheet, arg, post });
  // fill a field so the static snapshot keeps the text (innerHTML does not carry typed values)
  const fill = (scr, sel, v) => { const e = scr.querySelector(sel); if (!e) return; e.value = v; if (e.tagName === 'TEXTAREA') e.textContent = v; else e.setAttribute('value', v); e.dispatchEvent(new Event('input', { bubbles: true })); };
  const P = fn => fn; // readability for post hooks
  const D = (id, label) => ({ id, label, dark: 1, pre: () => window.THEME17 && THEME17.set(true) });
  const SETS = {
    inbox: ['Login, Inbox & Chat', [S('login', 'Login'),
      S('reset', 'Reset password · email', () => { window.RP12 = { email: 'sara.ahmed@farabiclinics.com' }; }, null, null, P(scr => fill(scr, '[data-f=email] input', 'sara.ahmed@farabiclinics.com'))),
      S('resetcode', 'Reset password · code', null, null, null, P(scr => [4, 8, 2, 9].forEach((d, i) => { const b = scr.querySelectorAll('.otp12 input')[i]; b.setAttribute('value', d); b.classList.add('fill'); }))),
      S('resetnew', 'Reset password · new password', null, null, null, P(scr => { fill(scr, '[data-f=pw1] input', 'Farabi2026'); fill(scr, '[data-f=pw2] input', 'Farabi2026'); })),
      S('resetdone', 'Reset password · done', null, null, null, P(scr => scr.querySelectorAll('.rp12-ok circle, .rp12-ok path').forEach(e => e.style.cssText = 'stroke-dashoffset:0;animation:none'))),
      S('inbox', 'Inbox'), S('inbox', 'Inbox · waiting for a reply', null, 'queue21'), S('inbox', 'Inbox · swipe actions', null, null, null, P(scr => { const ws = scr.querySelectorAll('.sw21'); if (ws[1]) { ws[1].classList.add('sw21-l'); ws[1].querySelector('.row').style.transform = 'translateX(-164px)'; } if (ws[2]) { ws[2].classList.add('sw21-r'); ws[2].querySelector('.row').style.transform = 'translateX(84px)'; } })),
      S('inbox', 'Inbox · pull to refresh', null, null, null, P(scr => { const sc = scr.querySelector('.scroll'), el = document.createElement('div'); el.className = 'ptr14 ld14'; el.style.cssText = `top:${Math.round(sc.getBoundingClientRect().top - scr.getBoundingClientRect().top) + 26}px;height:110px;--p:1;z-index:7`; el.innerHTML = PTR14.VIEWS.inbox.html + `<small class="cap14">${lang === 'ar' ? 'جارٍ التحديث…' : 'Refreshing…'}</small>`; scr.appendChild(el); sc.style.transform = 'translateY(124px)'; })), S('inbox', 'Inbox · team picker', null, 'scope'), S('inbox', 'Inbox · filter', null, 'ifilter'), S('search', 'Search'), S('compose', 'New message'),
      S('chat', 'Conversation'), S('chat', 'Conversation · more', null, 'chatmore'), S('chat', 'Conversation · assign', null, 'assign'), S('chat', 'Conversation · tags', null, 'tags'), S('chat', 'Conversation · send', null, 'attach'), S('chatinfo', 'Chat details')]],
    contacts: ['Contacts', [S('contacts', 'Contacts'),
      S('contacts', 'Contacts · A–Z jump', null, null, null, P(scr => { const az = scr.querySelector('.az5'), k = az.querySelector('[data-az2="M"]') || az.querySelector('[data-az2]:not(.dim)'); const t = scr.querySelector('#L-M'), sc = scr.querySelector('.scroll'); if (t && sc) { const row = t.nextElementSibling || t; sc.scrollTop = row.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - t.offsetHeight; }
        az.classList.add('drag'); k.classList.add('cur'); const b = document.createElement('div'); b.className = 'azb13 on'; b.textContent = k.dataset.az2; const r = k.getBoundingClientRect(), sr = scr.getBoundingClientRect(); b.style.top = (r.top + r.height / 2 - sr.top) + 'px'; scr.appendChild(b);
        // keep the scrolled position in the static copy
        const inner = sc.firstElementChild; if (inner) { const y = sc.scrollTop; sc.scrollTop = 0; sc.querySelectorAll(':scope > *').forEach(c => c.style.transform = `translateY(${-y}px)`); } })), S('contacts', 'Contacts · sort', null, 'csort'), S('contacts', 'Contacts · export', null, 'cexport'), S('contact', 'Contact'), S('contact', 'Contact · delete', null, 'delcontact'), S('addcontact', 'Add contact'), S('editcontact', 'Edit contact'), S('import', 'Import contacts')]],
    campaigns: ['Campaigns', [S('campaigns', 'Campaigns'), S('campaigns', 'Campaigns · find', null, 'cfilter'), S('campaign', 'Campaign details'), S('campaign', 'Campaign · template', null, 'viewtpl', 'hello_world'), S('builder', 'New campaign', null, null, null, P(scr => fill(scr, '[data-cname]', 'Eid whitening offer')))]],
    automations: ['Automations & AI agent', [S('automations', 'Automations'), S('flow', 'Conversation flow'),
      ...(window.FLOW8 || []).map((st, i) => S('flowstep', `Flow step ${i + 1} · ${st.t}`, () => { ST7.step = i; })),
      S('behav', 'Behaviors'), ...(window.BEH8 || []).map((b, i) => S('behavior', `Behavior · ${b.t}`, () => { ST7.beh = i; })),
      S('agent', 'AI agent'), S('agent', 'AI agent · OpenAI plan', null, 'integ', 'openai'), S('agent', 'AI agent · unpublish', null, 'unpublish'), S('agentprofile', 'Agent profile'), S('agentcaps', 'Agent capabilities'), S('rules', 'Rules'), S('rule', 'New rule', () => { AI15.rule = -1; }), S('rule', 'Rule · edit', () => { AI15.rule = 0; }), S('rules', 'Rules · delete', null, 'rdel15'), S('knowledge', 'Knowledge base'), S('kbedit', 'Add answer', () => { AI15.kb = -1; }), S('kbedit', 'Add answer · applies to', () => { AI15.kb = -1; }, 'kbapply'), S('kbedit', 'Edit answer', () => { AI15.kb = 0; }), S('knowledge', 'Knowledge base · filter', null, 'kbscope'), S('escal', 'Escalations'), S('escrule', 'Escalation rule'), S('followup', 'Follow-up'), S('testchat', 'Test chat'), S('testchat', 'Test chat · actions', null, 'tcact')]],
    insights: ['Insights & reports', [S('insights', 'Insights'), S('insights', 'Insights · date range', null, 'range'), S('rep-camp', 'Campaign reports'), S('rep-cont', 'Contact reports'), S('rep-cons', 'Consumption'), S('rep-ai', 'AI agent reports')]],
    settings: ['Settings', [S('settings', 'Settings'), S('settings', 'Settings · status', null, 'status'),
      S('reviews', 'Reviews', () => { Object.assign(RVF13, { tab: 'none', q: '', loc: 'all', star: 'all', sort: 'new', text: false }); }), S('reviews', 'Reviews · location', null, 'rvloc'), S('reviews', 'Reviews · stars', null, 'rvstar'),
      S('review', 'Review · reply', () => { RV13.cur = 1; }, null, null, P(scr => { const t = scr.querySelector('[data-rvtxt]'); if (t) { t.value = 'نعتذر عن تجربتك ونقدّر ملاحظتك. نرجو التواصل معنا على الواتساب لنتابع الموضوع.'; t.textContent = t.value; } const b = scr.querySelector('[data-rvpost]'); if (b) b.disabled = false; })),
      S('review', 'Review · replied', () => { RV13.cur = 4; }), S('review', 'Review · delete reply', () => { RV13.cur = 4; }, 'rvdel'),
      S('appupdate', 'App update'), S('notifs', 'Activity'), S('general', 'General'), S('billing', 'Billing'), S('settings', 'Settings · sign out', null, 'signout'), S('users', 'Users', () => { Object.assign(UF16, { tab: 'active', role: 'all', status: 'all', team: 'all', q: '' }); }), S('users', 'Users · inactive', () => { UF16.tab = 'inactive'; }), S('users', 'Users · pending', () => { UF16.tab = 'pending'; }), S('users', 'Users · role filter', () => { UF16.tab = 'active'; }, 'uf16', 'role'), S('users', 'Users · invite', null, 'invite'), S('useredit', 'User · edit', () => { window.U16cur = 5; }), S('teams', 'Teams'), S('teams', 'Teams · new team', null, 'newteam'), S('team16', 'Team settings', () => { window.T16cur = 0; }), S('team16', 'Team settings · working hours', () => { window.T16cur = 0; }, null, null, P(scr => { const sc = scr.querySelector('.scroll'); const y = sc.scrollHeight - sc.clientHeight; sc.querySelectorAll(':scope > *').forEach(c => c.style.transform = `translateY(${-y}px)`); })),
      S('templates', 'Templates'), S('templates', 'Templates · category', null, 'tf16', 'cat'), S('templates', 'Templates · delete', null, 'tpdel16', '0'), S('newtpl', 'Template · edit', () => { window.TPL_EDIT = { k: 'hello_world' }; }),
      S('newtpl', 'New template', null, null, null, P(scr => { fill(scr, '[data-k=name]', 'eid_offer'); scr.querySelector('[data-sel=head11] [data-v=image]').click(); fill(scr, '[data-k=body]', 'Hello {{1}}, enjoy *20% off* teeth cleaning this Eid at _Farabi Clinics_.'); fill(scr, '[data-k=foot]', 'Reply STOP to opt out'); scr.querySelector('[data-sel=btn11] [data-v=quick]').click(); fill(scr, '[data-qr="0"]', 'Book now'); })),
      S('quickreplies', 'Quick replies'), S('topics', 'Topics'), S('channels', 'Channels'), S('webchat', 'Web chat'), S('integrations', 'Integrations'), S('account', 'Account'), S('notifset', 'Notifications')]],
    dark: ['Dark theme', [D('inbox', 'Inbox · dark'), D('contacts', 'Contacts · dark'), D('campaigns', 'Campaigns · dark'), D('automations', 'Automations · dark'), D('insights', 'Insights · dark'), D('settings', 'Profile · dark')]],
    key: ['Key screens', [S('login', 'Login'), S('inbox', 'Inbox'), S('chat', 'Conversation'), S('contacts', 'Contacts'), S('contact', 'Contact'), S('campaigns', 'Campaigns'), S('automations', 'Automations'), S('flow', 'Conversation flow'), S('behav', 'Behaviors'), S('insights', 'Insights'), S('settings', 'Settings'), S('inbox', 'Inbox · team picker', null, 'scope')]],
  };
  // "all": every section on one page, each under its own heading
  SETS.all = ['All screens', Object.entries(SETS).filter(([k]) => k !== 'key').flatMap(([k, [t, l]]) => l.map((f, i) => i ? f : Object.assign({}, f, { sec: t })))];
  const q = new URLSearchParams(location.search), set = q.get('set'), lang = (window.I18N && I18N.lang) || 'en';
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const page = (title, body) => { document.title = title; document.body.className = 'bd' + (lang === 'ar' ? ' ar' : ''); document.body.innerHTML = body; };

  if (!set || !SETS[set]) {
    const link = (k, l) => `<a href="board.html?set=${k}${l === 'ar' ? '&lang=ar' : ''}">${l === 'ar' ? 'العربية' : 'English'}</a>`;
    page('Farabi Social · Figma boards', `<header class="bd-h"><h1>Farabi Social · Figma boards</h1><p>Each board shows one section as phone frames. Import a board's link into Figma with the html.to.design or Builder.io plugin.</p></header>
      <main class="bd-ix">${Object.entries(SETS).map(([k, [t, list]]) => `<div class="bd-ixr"><b>${t}</b><span>${list.length} frames</span>${link(k, 'en')}${link(k, 'ar')}</div>`).join('')}</main>`);
    return;
  }
  const [title, list] = SETS[set];
  (async () => {
    try { await document.fonts.ready; } catch (e) {}
    const scr = document.querySelector('#scr'), out = [];
    for (const f of list) {
      if (f.pre) f.pre();
      APP.show(f.id);
      if (f.sheet) SHEET.open(f.sheet, f.arg);
      await sleep(80);
      if (f.post) { try { f.post(scr); } catch (e) { console.warn(f.label, e); } await sleep(60); }
      if (f.sec) out.push(`<h2 class="bd-sec">${f.sec}</h2>`);
      out.push(`<figure class="bd-f${f.dark ? ' dk17-tb' : ''}"><figcaption>${f.label}</figcaption><div class="phone hx bd-ph"><div class="screen bd-s${scr.classList.contains('dk17') ? ' dk17' : ''}">${scr.innerHTML}</div></div></figure>`);
      if (f.dark && window.THEME17) THEME17.set(false);
      if (f.sheet) SHEET.drop();
    }
    page(`Farabi Social · ${title}${lang === 'ar' ? ' · Arabic' : ''}`, `<header class="bd-h"><h1>${title}${lang === 'ar' ? ' · العربية' : ''}</h1><p>Farabi Social v${(window.APP_VERSION || {}).name} · ${list.length} frames · 390 × 844</p></header><main class="bd-g">${out.join('')}</main>`);
    document.documentElement.setAttribute('data-board-ready', '1');
  })();
})();
