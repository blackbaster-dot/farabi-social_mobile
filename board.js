/* Figma boards: renders every screen (and key sheets) of the real app as static 390×844 frames on one page,
   so a URL-to-Figma plugin can import a whole section as editable layers in one go.
   board.html            → index of boards
   board.html?set=inbox  → that section; add &lang=ar for Arabic. */
(() => {
  const S = (id, label, pre, sheet, arg) => ({ id, label, pre, sheet, arg });
  const SETS = {
    inbox: ['Login, Inbox & Chat', [S('login', 'Login'), S('inbox', 'Inbox'), S('inbox', 'Inbox · team picker', null, 'scope'), S('inbox', 'Inbox · filter', null, 'ifilter'), S('search', 'Search'), S('compose', 'New message'),
      S('chat', 'Conversation'), S('chat', 'Conversation · more', null, 'chatmore'), S('chat', 'Conversation · assign', null, 'assign'), S('chat', 'Conversation · tags', null, 'tags'), S('chat', 'Conversation · send', null, 'attach'), S('chatinfo', 'Chat details')]],
    contacts: ['Contacts', [S('contacts', 'Contacts'), S('contacts', 'Contacts · sort', null, 'csort'), S('contacts', 'Contacts · export', null, 'cexport'), S('contact', 'Contact'), S('contact', 'Contact · delete', null, 'delcontact'), S('addcontact', 'Add contact'), S('editcontact', 'Edit contact'), S('import', 'Import contacts')]],
    campaigns: ['Campaigns', [S('campaigns', 'Campaigns'), S('campaigns', 'Campaigns · find', null, 'cfilter'), S('campaign', 'Campaign details'), S('campaign', 'Campaign · template', null, 'viewtpl', 'hello_world'), S('builder', 'New broadcast')]],
    automations: ['Automations & AI agent', [S('automations', 'Automations'), S('flow', 'Conversation flow'), S('flowstep', 'Flow step · Main menu', () => { ST7.step = 1; }), S('flowstep', 'Flow step · Phone', () => { ST7.step = 9; }), S('behav', 'Behaviors'), S('behavior', 'Behavior · Routing message', () => { ST7.beh = 1; }), S('behavior', 'Behavior · Rating', () => { ST7.beh = 5; }),
      S('agent', 'AI agent'), S('agentprofile', 'Agent profile'), S('rules', 'Rules'), S('knowledge', 'Knowledge base'), S('escal', 'Escalations'), S('followup', 'Follow-up'), S('testchat', 'Test chat')]],
    insights: ['Insights & reports', [S('insights', 'Insights'), S('insights', 'Insights · date range', null, 'range'), S('rep-camp', 'Campaign reports'), S('rep-cont', 'Contact reports'), S('rep-cons', 'Consumption'), S('rep-ai', 'AI agent reports')]],
    settings: ['Settings', [S('settings', 'Settings'), S('settings', 'Settings · status', null, 'status'), S('notifs', 'Activity'), S('general', 'General'), S('billing', 'Billing'), S('users', 'Users'), S('users', 'Users · invite', null, 'invite'), S('teams', 'Teams'),
      S('templates', 'Templates'), S('quickreplies', 'Quick replies'), S('topics', 'Topics'), S('channels', 'Channels'), S('webchat', 'Web chat'), S('integrations', 'Integrations'), S('account', 'Account'), S('notifset', 'Notifications')]],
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
      if (f.sec) out.push(`<h2 class="bd-sec">${f.sec}</h2>`);
      out.push(`<figure class="bd-f"><figcaption>${f.label}</figcaption><div class="phone hx bd-ph"><div class="screen bd-s">${scr.innerHTML}</div></div></figure>`);
      if (f.sheet) SHEET.drop();
    }
    page(`Farabi Social · ${title}${lang === 'ar' ? ' · Arabic' : ''}`, `<header class="bd-h"><h1>${title}${lang === 'ar' ? ' · العربية' : ''}</h1><p>Farabi Social v${(window.APP_VERSION || {}).name} · ${list.length} frames · 390 × 844</p></header><main class="bd-g">${out.join('')}</main>`);
    document.documentElement.setAttribute('data-board-ready', '1');
  })();
})();
