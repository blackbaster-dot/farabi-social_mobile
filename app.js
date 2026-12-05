/* Farabi Social – iOS design directions prototype
   Plain JS, no build step. Each direction renders the same five screens
   with its own layout choices + styling (see styles.css: .dir-a / .dir-b / .dir-c). */

// ---------- Icons (Lucide-style strokes) ----------
const P = {
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  chats: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  mega: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  spark: '<path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  chev: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  more: '<circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/><circle cx="5" cy="12" r="1.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  send: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
  tag: '<path d="M12 2H2v10l9.3 9.3a1 1 0 0 0 1.4 0l8.6-8.6a1 1 0 0 0 0-1.4z"/><circle cx="7" cy="7" r="1.4"/>',
  userplus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  refresh: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checks: '<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  msg: '<path d="M7 9h10M7 13h6"/><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  filter: '<path d="M3 6h18M6 12h12M10 18h4"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/>',
  clip: '<path d="m21.4 11-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>',
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  paper: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
};
const ic = (n, s = 20, w = 1.8) =>
  `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;

// Channel glyphs
const CH = {
  wa: { name: 'WhatsApp', color: '#25D366',
    svg: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 4.2a7.8 7.8 0 0 0-6.7 11.8L4.2 19.8l3.9-1a7.8 7.8 0 1 0 3.9-14.6zm4.5 11c-.2.5-1.1 1-1.6 1-.4.1-.9.1-1.5-.1-1.3-.4-3.2-1.6-4.3-3.3-.5-.7-.9-1.6-.9-2.4s.4-1.3.6-1.5c.2-.2.4-.2.6-.2h.4c.1 0 .3 0 .5.4l.7 1.6c.1.1.1.3 0 .4l-.3.5-.3.3c-.1.1-.2.3 0 .5.5.8 1.1 1.5 1.9 2 .6.4 1 .5 1.2.6.2.1.3 0 .5-.1l.6-.7c.1-.2.3-.2.5-.1l1.5.7c.2.1.4.2.4.3.1.1.1.6-.1 1.1z"/></svg>' },
  ig: { name: 'Instagram', color: 'linear-gradient(45deg,#F9A13A,#E1306C 50%,#833AB4)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="5" y="5" width="14" height="14" rx="4"/><circle cx="12" cy="12" r="3.2"/><circle cx="16.3" cy="7.7" r=".6" fill="#fff"/></svg>' },
  web: { name: 'Web chat', color: '#2E8BF0',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9"><circle cx="12" cy="12" r="7"/><path d="M5 12h14M12 5a10 10 0 0 1 0 14M12 5a10 10 0 0 0 0 14"/></svg>' },
  fb: { name: 'Messenger', color: 'linear-gradient(45deg,#0A7CFF,#A033FF)',
    svg: '<svg viewBox="0 0 24 24"><path fill="#fff" d="m6.5 14.6 3.4-3.6 2 2 3.6-2-3.5 3.7-2-2z"/></svg>' },
};
const chBadge = (c, cls = '') => `<span class="ch ${cls}" style="background:${CH[c].color}">${CH[c].svg}</span>`;

// ---------- Data (from the web screenshots) ----------
const AV = ['#4F5BD5', '#2F8F7E', '#7C4DCC', '#3D8F7A', '#C07A2A', '#B8732A', '#2F6FA8', '#3B7D58'];
const convos = [
  { n: 'Inspiringgg', i: 'L', c: 'ig', t: '19:20', you: true, msg: 'الطبيب يفيدك بالفرق، ما عندي معلومات طبيه كافيه، اي فرع ومتى يناسبك موعد؟', to: 'ساره زيد', st: 'closed', av: 0, sel: true },
  { n: 'Customer', i: '·', c: 'wa', t: '17:58', you: true, msg: 'Please wait while we transfer the conversation…', to: 'عيادات الفارابي', st: 'unassigned', av: 1 },
  { n: 'نسرين مهند الشريف', i: 'نم', c: 'wa', t: '17:22', you: true, msg: 'Please wait while we transfer the conversation…', to: 'عيادات الفارابي', st: 'unassigned', av: 2, un: 1 },
  { n: 'Shorouq1', i: 'S', c: 'ig', t: '15:48', msg: 'طمنوه ❤️ #فهد_بن_فصلا', to: 'عيادات الفارابي', st: 'open', av: 3, un: 1, opt: true },
  { n: 'Joory', i: 'J', c: 'ig', t: '18:02', you: true, msg: 'لا اليوم مافيه', to: 'ساره زيد', st: 'closed', av: 4 },
  { n: '+966 55 26• ••••', i: 'ء', c: 'wa', t: '09:31', msg: 'السلام عليكم ابي اخذ موعد', to: 'عيادات الفارابي', st: 'unassigned', av: 5, un: 1 },
  { n: 'Asma 🕊️', i: 'A', c: 'wa', t: '09:30', msg: 'تمام شكراً', to: 'Support', st: 'open', av: 6 },
];
const thread = [
  { k: 'out', t: '19:12', x: 'الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء' },
  { k: 'out', t: '19:16', q: 'والقشور؟', x: 'الفينير 1000 للسن والايماكس 1500 ريال للسن' },
  { k: 'sys', x: 'Conversation closed by ساره زيد' },
  { k: 'in', t: '19:19', x: 'وش الفرق بينهم' },
  { k: 'sys', x: 'Reopened · Assigned to ساره زيد' },
  { k: 'out', t: '19:19', x: 'الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء' },
  { k: 'out', t: '19:20', q: 'وش الفرق بينهم', x: 'الطبيب يفيدك بالفرق، ما عندي معلومات طبيه كافيه، اي فرع ومتى يناسبك موعد؟' },
  { k: 'sys', x: 'Conversation closed by ساره زيد' },
];
const campaigns = [
  { n: 'test broadcast', tpl: 'hello_world', d: '12 Jul 2026, 19:59', ok: 1, fail: 1, total: 2 },
  { n: 'TEST AGAIN', tpl: 'hello_world', d: '21 Jun 2026, 11:29', ok: 2, fail: 0, total: 2 },
  { n: 'muba test', tpl: 'hello_world', d: '21 Jun 2026, 11:22', ok: 1, fail: 0, total: 1 },
  { n: 'Follow up', tpl: 'app_remainder', d: '17 Jun 2026, 18:56', ok: 3, fail: 0, total: 3 },
];
const opened = [12, 9, 6, 16, 24, 18, 15, 4, 14, 5, 12, 10, 8, 17, 10, 11, 3, 12, 14, 20, 24, 13, 11, 6, 14, 21, 62, 58, 46, 25, 8];
const closed = [8, 8, 4, 13, 15, 14, 12, 4, 8, 6, 10, 8, 10, 12, 8, 9, 2, 10, 9, 18, 16, 10, 4, 6, 10, 107, 10, 10, 12, 6, 3];

// ---------- Directions ----------
const DIRS = {
  a: {
    name: 'Clinic Calm', tag: 'Native iOS, quiet and trustworthy',
    desc: 'Closest to Apple’s own apps. Large titles, grouped lists, system blur and Inter type. Farabi red is kept for actions and agent bubbles only, so the content stays calm. Easy for new staff to pick up, and the cheapest to build in SwiftUI.',
    best: 'Front-desk staff, fast onboarding, lowest build cost',
    type: 'Inter · IBM Plex Sans Arabic',
    sw: ['#B0262F', '#F2F2F7', '#FFFFFF', '#1C1C1E', '#34C759'],
  },
  b: {
    name: 'Night Shift', tag: 'Dark, dense command console',
    desc: 'Dark navy taken from the web sidebar. Status rails, team scopes you can swipe and a floating glass tab bar. Fits more conversations on screen, and the AI agent sits in the composer. Built for agents who keep the inbox open all day.',
    best: 'Power users, call centre, evening shifts, AI-assisted replies',
    type: 'Inter · Space Grotesk numerals · IBM Plex Sans Arabic',
    sw: ['#0B0F1A', '#151B2C', '#E5484D', '#3DD6B5', '#F5B43C'],
  },
  c: {
    name: 'Warm Studio', tag: 'Soft, warm, a little editorial',
    desc: 'Sand and cream surfaces, a serif display face and generous cards. The inbox opens with a bento summary, and conversations sit on soft tiles. Teal comes in as a second colour next to clinic red. Feels like a hospitality brand, not a ticket queue.',
    best: 'Managers and owners, a premium clinic feel, marketing-led teams',
    type: 'Fraunces display · Inter · IBM Plex Sans Arabic',
    sw: ['#9E1F2A', '#F6F0E8', '#FFFDF9', '#0E8A7A', '#2A1E1A'],
  },
};

// ---------- Shared bits ----------
const statusBar = () => `
  <div class="sb"><span class="sb-time">9:41</span>
    <span class="sb-r">
      <svg width="18" height="11" viewBox="0 0 18 11"><rect x="0" y="7" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5" width="3" height="6" rx="1" fill="currentColor"/><rect x="10" y="2.5" width="3" height="8.5" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="11" rx="1" fill="currentColor"/></svg>
      <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.1-1.1A10 10 0 0 0 8 .6 10 10 0 0 0 .9 3.5L2 4.6a8.5 8.5 0 0 1 6-2.4zm0 3.2c1.4 0 2.7.5 3.7 1.4l1.1-1.1a7 7 0 0 0-9.6 0l1.1 1.1c1-.9 2.3-1.4 3.7-1.4zm0 3.1c.6 0 1.1.2 1.5.6L8 10.6 6.5 9.1c.4-.4.9-.6 1.5-.6z"/></svg>
      <svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor"/><rect x="24" y="4" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".4"/></svg>
    </span></div>`;
const avatar = (cv, size = 48, ch = true) => `
  <div class="av" style="--s:${size}px;background:${AV[cv.av]}"><span>${cv.i}</span>${ch ? chBadge(cv.c, 'on-av') : ''}</div>`;
const home = () => `<div class="home-ind"></div>`;

const TABS = [['chats', 'Inbox', 53], ['users', 'Contacts'], ['mega', 'Campaigns'], ['spark', 'AI agent'], ['chart', 'Insights']];
const tabbar = (d, active) => {
  if (d === 'c') {
    const t = [['chats', 'Inbox', 53], ['users', 'People'], null, ['mega', 'Broadcast'], ['chart', 'Insights']];
    return `<div class="tabbar">${t.map((x, i) => x === null
      ? `<button class="tab-fab">${ic('plus', 24, 2.2)}</button>`
      : `<div class="tab ${i === active ? 'on' : ''}">${ic(x[0], 22)}${x[2] ? `<b class="tb-badge">${x[2]}</b>` : ''}<span>${x[1]}</span></div>`).join('')}</div>`;
  }
  return `<div class="tabbar">${TABS.map((x, i) =>
    `<div class="tab ${i === active ? 'on' : ''}">${ic(x[0], d === 'b' ? 21 : 24, i === active ? 2.1 : 1.7)}${x[2] ? `<b class="tb-badge">${x[2]}</b>` : ''}<span>${x[1]}</span></div>`).join('')}</div>`;
};

// ---------- Screen 1: Inbox ----------
function inbox(d) {
  const rows = convos.map(cv => {
    const pre = cv.you ? `<em>You:</em> ` : '';
    const pill = `<span class="to">${ic('chev', 11, 2.4)}<span dir="auto">${cv.to}</span></span>`;
    if (d === 'c') return `
      <div class="row card-row ${cv.sel ? 'sel' : ''}">
        ${avatar(cv, 46)}
        <div class="row-main">
          <div class="row-top"><b dir="auto">${cv.n}</b><time>${cv.t}</time></div>
          <p dir="auto">${pre}${cv.msg}</p>
          <div class="row-bot">${pill}${cv.un ? `<i class="unread">${cv.un}</i>` : ''}</div>
        </div>
      </div>`;
    return `
      <div class="row st-${cv.st} ${cv.sel ? 'sel' : ''}">
        ${d === 'b' ? '<span class="rail"></span>' : ''}
        ${avatar(cv, d === 'b' ? 42 : 52)}
        <div class="row-main">
          <div class="row-top"><b dir="auto">${cv.n}</b>${cv.opt ? '<span class="opt">Opted out</span>' : ''}<time>${cv.t}</time></div>
          <div class="row-mid"><p dir="auto">${pre}${cv.msg}</p>${cv.un ? `<i class="unread">${cv.un}</i>` : ''}</div>
          ${pill}
        </div>
      </div>`;
  }).join('');

  if (d === 'a') return `
    ${statusBar()}
    <div class="nav-a"><span class="nav-link">Filter</span><div class="nav-icons">${ic('checks', 22)}${ic('plus', 24)}</div></div>
    <div class="scroll">
      <div class="lt-wrap"><h2 class="lt">Inbox</h2><button class="scope">All conversations · 960 ${ic('down', 14, 2.4)}</button></div>
      <div class="searchbar">${ic('search', 17)}<span>Search conversations</span>${ic('mic', 17)}</div>
      <div class="seg"><span class="on">All</span><span>Open</span><span>Closed</span></div>
      <div class="chips"><span class="chip on">All 30</span><span class="chip">${chBadge('wa', 'xs')}WhatsApp</span><span class="chip">${chBadge('ig', 'xs')}Instagram</span><span class="chip">${chBadge('web', 'xs')}Web</span><span class="chip">${chBadge('fb', 'xs')}Messenger</span></div>
      <div class="list">${rows}</div>
    </div>
    ${tabbar(d, 0)}${home()}`;

  if (d === 'b') return `
    ${statusBar()}
    <div class="head-b">
      <div class="me"><span>S</span><i></i></div>
      <div class="hb-title"><h2>Inbox</h2><small><i class="dot-on"></i>Online · Sara Zaid</small></div>
      <button class="icon-btn">${ic('search', 19)}</button><button class="icon-btn">${ic('filter', 19)}</button>
    </div>
    <div class="scopes">
      <span class="sc on">All <b>960</b></span><span class="sc">Mine <b>12</b></span><span class="sc warn">Unassigned <b>53</b></span><span class="sc">${ic('spark', 12, 2)} AI <b>2</b></span><span class="sc">Support <b>5</b></span><span class="sc">Call Canter <b>4</b></span><span class="sc">Branches <b>122</b></span>
    </div>
    <div class="ul-tabs"><span class="on">Open</span><span>Closed</span><span>All</span><span class="ul-ch">${chBadge('wa', 'xs')}${chBadge('ig', 'xs')}${chBadge('web', 'xs')}${chBadge('fb', 'xs')}</span></div>
    <div class="scroll"><div class="list">${rows}</div></div>
    ${tabbar(d, 0)}${home()}`;

  // c
  return `
    ${statusBar()}
    <div class="scroll">
      <div class="head-c">
        <div><small>Good evening, Sara</small><h2>Inbox</h2></div>
        <div class="me-c">S<i></i></div>
      </div>
      <div class="bento">
        <div class="b-big"><small>Unread</small><strong>53</strong><span>across 4 channels</span>
          <div class="b-ch">${chBadge('wa', 'sm')}${chBadge('ig', 'sm')}${chBadge('web', 'sm')}${chBadge('fb', 'sm')}</div></div>
        <div class="b-col">
          <div class="b-sm teal"><small>Unassigned</small><strong>12</strong></div>
          <div class="b-sm"><small>${ic('spark', 12, 2)} AI handling</small><strong>2</strong></div>
        </div>
      </div>
      <div class="pills-c"><span class="on">All</span><span>Mine</span><span>Open</span><span>Closed</span><span>${ic('search', 15)}</span></div>
      <div class="sec-c"><h3>Today</h3><span>30 chats</span></div>
      <div class="list">${rows}</div>
    </div>
    ${tabbar(d, 0)}${home()}`;
}

// ---------- Screen 2: Conversation ----------
function chat(d) {
  const msgs = thread.map(m => {
    if (m.k === 'sys') return `<div class="sys"><span dir="auto">${m.x}</span></div>`;
    const q = m.q ? `<div class="quote"><b>Inspiringgg</b><span dir="rtl">${m.q}</span></div>` : '';
    return `<div class="msg ${m.k}">${q}<div class="bub" dir="rtl">${m.x}</div>
      <div class="meta">${m.t}${m.k === 'out' ? ic('checks', 13, 2.2) : ''}</div></div>`;
  }).join('');
  const cv = convos[0];

  const header = d === 'c'
    ? `<div class="chat-head">
        <button class="round">${ic('back', 20, 2.2)}</button>
        <div class="ch-center">${avatar(cv, 40)}<div><b>Inspiringgg</b><small><i class="dot closed"></i>Closed · Handed over</small></div></div>
        <button class="round">${ic('more', 20, 2.4)}</button>
      </div>`
    : `<div class="chat-head">
        <button class="back">${ic('back', 26, 2.2)}${d === 'a' ? '<span>53</span>' : ''}</button>
        ${avatar(cv, d === 'a' ? 38 : 36)}
        <div class="ch-id"><b>Inspiringgg ${chBadge('ig', 'xs')}</b><small><i class="dot closed"></i>Closed${d === 'b' ? ' · <code>HANDED_OVER</code>' : ' · ساره زيد'}</small></div>
        <button class="icon-btn">${ic('userplus', 20)}</button><button class="icon-btn">${ic('more', 20, 2.4)}</button>
      </div>`;

  const footer = {
    a: `<div class="closed-bar"><span>${ic('check', 15, 2.4)} Conversation closed</span><button class="btn-red">${ic('refresh', 15, 2.2)} Reopen to reply</button></div>`,
    b: `<div class="composer-b">
          <div class="ai-sugg">${ic('spark', 14, 2)}<span dir="rtl">الفروع المتاحة: العليا، الملقا، النرجس. أي فرع يناسبك؟</span><button>Use</button></div>
          <div class="cmp-row">${ic('plus', 22, 2)}<div class="cmp-in"><span>Reply to Inspiringgg…</span>${ic('bolt', 17, 2)}</div><button class="send">${ic('send', 18, 2.6)}</button></div>
        </div>`,
    c: `<div class="composer-c">
          <div class="qr"><span>${ic('bolt', 13, 2.2)} Branches</span><span>Prices</span><span>Book appointment</span><span>Hours</span></div>
          <div class="cmp-row"><button class="round sm">${ic('clip', 18)}</button><div class="cmp-in"><span>Write a reply…</span></div><button class="send">${ic('paper', 18, 2.1)}</button></div>
        </div>`,
  }[d];

  return `${statusBar()}${header}
    ${d === 'c' ? `<div class="assign-strip"><span>${ic('users', 14)} Assigned to <b dir="rtl">ساره زيد</b></span><span>${ic('tag', 14)} Add tag</span></div>` : ''}
    <div class="scroll thread"><div class="day"><span>Today</span></div>${msgs}</div>
    ${footer}${home()}`;
}

// ---------- Screen 3: Contact ----------
function contact(d) {
  const cv = convos[0];
  const rows = [
    ['phone', 'Account ID', '1658874792507604', 'copy'],
    ['msg', 'Messages', '20'],
    ['clock', 'Last active', '4 Dec 2026, 19:19'],
    ['plus', 'Added', '25 Oct 2026, 21:06'],
    ['globe', 'Source', 'Messaged you first'],
  ];
  const detail = rows.map(r => `<div class="kv">${d !== 'b' ? `<span class="kv-ic">${ic(r[0], 17)}</span>` : ''}<span class="k">${r[1]}</span><span class="v">${r[2]}${r[3] ? ic(r[3], 14) : ''}</span></div>`).join('');

  const nav = d === 'c'
    ? `<div class="chat-head"><button class="round">${ic('back', 20, 2.2)}</button><div class="ch-center"><b>Contact</b></div><button class="round">${ic('more', 20, 2.4)}</button></div>`
    : `<div class="nav-plain"><span class="nav-link">${ic('back', 24, 2.2)}${d === 'a' ? 'Inbox' : ''}</span><b>${d === 'b' ? 'Contact' : ''}</b><span class="nav-link">Edit</span></div>`;

  return `${statusBar()}${nav}
    <div class="scroll">
      <div class="hero">
        ${avatar(cv, d === 'b' ? 72 : 96)}
        <div class="hero-txt"><h2>Inspiringgg</h2><p>${chBadge('ig', 'xs')} Instagram · Customer since Oct 2026</p></div>
      </div>
      ${d === 'b' ? `<div class="statgrid"><div><strong>20</strong><small>Messages</small></div><div><strong>1h</strong><small>Last active</small></div><div><strong>3</strong><small>Conversations</small></div></div>` : ''}
      <div class="actions">
        <button class="act primary">${ic('chats', 20)}<span>Open chat</span></button>
        <button class="act">${ic('tag', 20)}<span>Tag</span></button>
        <button class="act">${ic('note', 20)}<span>Note</span></button>
        <button class="act">${ic('mega', 20)}<span>Broadcast</span></button>
      </div>
      <div class="grp-label">Details</div>
      <div class="grp">${detail}</div>
      <div class="grp-label">Broadcasts</div>
      <div class="grp"><div class="kv"><span class="k">Receives broadcasts</span><span class="toggle on"><i></i></span></div></div>
      <div class="grp-label">Tags & notes</div>
      <div class="grp"><div class="tagrow"><span class="tg">Veneers</span><span class="tg">Price enquiry</span><span class="tg add">${ic('plus', 13, 2.4)} Add</span></div>
        <div class="kv note"><span class="k" dir="rtl">مهتم بالفينير والايماكس، يحتاج استشارة طبيب</span></div></div>
      <div class="grp danger"><div class="kv"><span class="k">${ic('trash', 17)} Delete contact</span></div></div>
      <div style="height:40px"></div>
    </div>${home()}`;
}

// ---------- Screen 4: Campaigns ----------
function campaignsScreen(d) {
  const c0 = campaigns[0];
  const list = campaigns.map((c, i) => `
    <div class="camp ${i === 0 ? 'feat' : ''}">
      <div class="camp-ic">${ic('paper', 18)}</div>
      <div class="camp-main"><b>${c.n}</b><small><code>${c.tpl}</code> · ${c.d.split(',')[0]}</small></div>
      <div class="camp-end"><span class="sent-pill"><i></i>Sent</span><small>${c.ok}/${c.total}</small></div>
    </div>`).join('');

  const head = d === 'a'
    ? `<div class="nav-a"><span></span><div class="nav-icons">${ic('search', 22)}</div></div>
       <div class="lt-wrap"><h2 class="lt">Campaigns</h2></div>`
    : d === 'b'
      ? `<div class="head-b"><div class="hb-title"><h2>Campaigns</h2><small>4 total · WhatsApp templates</small></div><button class="icon-btn">${ic('search', 19)}</button></div>`
      : `<div class="head-c"><div><small>Broadcast</small><h2>Campaigns</h2></div><div class="me-c">S<i></i></div></div>`;

  return `${statusBar()}
    ${d === 'c' ? '<div class="scroll">' + head : head + '<div class="scroll">'}
      <div class="feat-card">
        <div class="fc-top"><span class="fc-lbl">Latest campaign</span><span class="sent-pill"><i></i>Sent</span></div>
        <h3>${c0.n}</h3>
        <p><code>${c0.tpl}</code> · All contacts · Mubashir Khan</p>
        <div class="progress"><i style="width:50%" class="ok"></i><i style="width:50%" class="bad"></i></div>
        <div class="fc-stats"><span><b class="g">1</b> sent</span><span><b class="r">1</b> failed</span><span><b>2</b> recipients</span></div>
        <div class="fail-note">${ic('x', 13, 2.4)} Baraa Bendary: WhatsApp Business account issue</div>
      </div>
      <div class="sec-c"><h3>All campaigns</h3><span>Sender ${ic('down', 12, 2.4)}</span></div>
      <div class="camp-list">${list}</div>
      <div style="height:120px"></div>
    </div>
    <button class="fab">${ic('plus', 22, 2.4)}${d === 'c' ? '' : '<span>New campaign</span>'}</button>
    ${tabbar(d, d === 'c' ? 3 : 2)}${home()}`;
}

// ---------- Screen 5: Insights ----------
function insights(d) {
  const max = 110;
  const bars = opened.map((o, i) => `<div class="bar"><i class="cl" style="height:${(closed[i] / max) * 100}%"></i><i class="op" style="height:${(o / max) * 100}%"></i></div>`).join('');
  const chans = [['web', 506], ['ig', 379], ['wa', 128], ['fb', 14]];
  const tot = 1027;
  return `${statusBar()}
    ${d === 'a' ? `<div class="nav-a"><span class="nav-link">Nov 4 – Dec 4</span><div class="nav-icons">${ic('copy', 20)}</div></div><div class="lt-wrap"><h2 class="lt">Insights</h2></div>`
      : d === 'b' ? `<div class="head-b"><div class="hb-title"><h2>Insights</h2><small>Nov 4 – Dec 4, 2026</small></div><button class="icon-btn">${ic('down', 19)}</button></div>`
        : ''}
    <div class="scroll">
      ${d === 'c' ? `<div class="head-c"><div><small>Last 30 days</small><h2>Insights</h2></div><div class="me-c">S<i></i></div></div>` : ''}
      <div class="seg wide"><span class="on">Overview</span><span>Chats</span><span>Contacts</span><span>AI</span></div>
      <div class="kpis">
        <div class="kpi"><small>AI chats</small><strong>2</strong><span class="delta">+2</span></div>
        <div class="kpi accent"><small>Resolved by AI</small><strong>50%</strong><span class="delta">1 of 2</span></div>
        <div class="kpi"><small>Handed off</small><strong>1</strong><span class="delta">Usage limit</span></div>
        <div class="kpi"><small>Follow-ups sent</small><strong>2</strong><span class="delta">0 spam</span></div>
      </div>
      <div class="panel">
        <div class="panel-h"><b>Conversations per status</b><span class="lg"><i class="op"></i>Opened <i class="cl"></i>Closed</span></div>
        <div class="bars">${bars}</div>
        <div class="axis"><span>4 Nov</span><span>18 Nov</span><span>4 Dec</span></div>
      </div>
      <div class="panel">
        <div class="panel-h"><b>Contacts by channel</b><span class="muted">1,027</span></div>
        <div class="stack">${chans.map(c => `<i style="flex:${c[1]};background:${CH[c[0]].color}"></i>`).join('')}</div>
        ${chans.map(c => `<div class="chrow">${chBadge(c[0], 'sm')}<span>${CH[c[0]].name}</span><b>${c[1]}</b><small>${Math.round(c[1] / tot * 100)}%</small></div>`).join('')}
      </div>
      <div style="height:110px"></div>
    </div>
    ${tabbar(d, 4)}${home()}`;
}

// ---------- Render ----------
const SCREENS = [
  ['Inbox', inbox, 'Conversations from every channel, with team scopes and filters'],
  ['Conversation', chat, 'RTL Arabic thread with system events and replies'],
  ['Contact', contact, 'Profile, details, broadcast opt-in, tags'],
  ['Campaigns', campaignsScreen, 'WhatsApp template broadcasts and delivery'],
  ['Insights', insights, 'Mobile view of the reports'],
];

const ST = { d: 'a', s: 0, view: 'single' };   // view: 'single' | 'all'
const pad = n => String(n + 1).padStart(2, '0');

function render(d = ST.d, scr = ST.s, view = ST.view) {
  Object.assign(ST, { d, s: scr, view });
  const D = DIRS[d];
  document.body.dataset.dir = d;
  document.body.dataset.view = view;
  document.getElementById('intro').innerHTML = `
    <div class="intro-l">
      <div class="intro-k">Direction ${d.toUpperCase()}</div>
      <h2>${D.name}</h2>
      <p class="intro-tag">${D.tag}</p>
      <p>${D.desc}</p>
    </div>
    <div class="intro-r">
      <div class="meta-blk"><small>Palette</small><div class="sws">${D.sw.map(s => `<i style="background:${s}" title="${s}"></i>`).join('')}</div></div>
      <div class="meta-blk"><small>Type</small><span>${D.type}</span></div>
      <div class="meta-blk"><small>Best for</small><span>${D.best}</span></div>
    </div>`;

  const phone = fn => `<div class="phone dir-${d}"><div class="island"></div><div class="screen">${fn(d)}</div></div>`;
  const viewToggle = `<div class="view-toggle">
      <button data-view="single" class="${view === 'single' ? 'on' : ''}">One screen</button>
      <button data-view="all" class="${view === 'all' ? 'on' : ''}">All screens</button></div>`;

  if (view === 'all') {
    document.getElementById('stage').innerHTML = `<div class="stage-bar">${viewToggle}</div>
      <div class="row-all">${SCREENS.map(([t, fn, sub], i) => `
      <figure class="shot" data-open="${i}">
        ${phone(fn)}
        <figcaption><b>${pad(i)} · ${t}</b><span>${sub}</span></figcaption>
      </figure>`).join('')}</div>`;
  } else {
    const [t, fn, sub] = SCREENS[scr];
    document.getElementById('stage').innerHTML = `
      <div class="single">
        <aside class="screen-nav">
          ${viewToggle}
          <div class="sn-label">Screens</div>
          ${SCREENS.map(([tt, , ss], i) => `
            <button class="sn-item ${i === scr ? 'on' : ''}" data-screen="${i}">
              <span class="sn-num">${pad(i)}</span>
              <span class="sn-txt"><b>${tt}</b><small>${ss}</small></span>
            </button>`).join('')}
          <div class="sn-hint">↑ ↓ change screen · ← → change direction</div>
        </aside>
        <div class="single-stage">
          <button class="nav-arrow" data-step="-1" aria-label="Previous screen"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button>
          <figure class="shot big">${phone(fn)}</figure>
          <button class="nav-arrow" data-step="1" aria-label="Next screen"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>
        </div>
        <div class="single-cap"><span>${pad(scr)} / ${pad(SCREENS.length - 1)}</span><b>${t}</b><small>${sub}</small></div>
      </div>`;
  }
  document.querySelectorAll('#switch button').forEach(b => b.classList.toggle('on', b.dataset.dir === d));
  try { localStorage.setItem('farabi-state', JSON.stringify(ST)); } catch (e) {}
  history.replaceState(null, '', `#${d}/${view === 'all' ? 'all' : scr + 1}`);
}

if (document.getElementById('switch')) {
document.getElementById('switch').addEventListener('click', e => {
  const b = e.target.closest('button'); if (b) render(b.dataset.dir);
});
document.getElementById('stage').addEventListener('click', e => {
  const v = e.target.closest('[data-view]'); if (v) return render(ST.d, ST.s, v.dataset.view);
  const sc = e.target.closest('[data-screen]'); if (sc) return render(ST.d, +sc.dataset.screen, 'single');
  const st = e.target.closest('[data-step]'); if (st) return render(ST.d, (ST.s + +st.dataset.step + SCREENS.length) % SCREENS.length, 'single');
  const op = e.target.closest('[data-open]'); if (op) return render(ST.d, +op.dataset.open, 'single');
});
document.addEventListener('keydown', e => {
  const order = ['a', 'b', 'c']; const cur = order.indexOf(ST.d); const n = SCREENS.length;
  if (e.key === 'ArrowRight') render(order[(cur + 1) % 3]);
  if (e.key === 'ArrowLeft') render(order[(cur + 2) % 3]);
  if (e.key === 'ArrowDown') { e.preventDefault(); render(ST.d, (ST.s + 1) % n, 'single'); }
  if (e.key === 'ArrowUp') { e.preventDefault(); render(ST.d, (ST.s + n - 1) % n, 'single'); }
});

// Start state: #b/3, #c/all, or last visit
(function init() {
  const [hd, hs] = (location.hash || '').slice(1).split('/');
  let saved = {}; try { saved = JSON.parse(localStorage.getItem('farabi-state') || '{}'); } catch (e) {}
  const d = DIRS[hd] ? hd : (DIRS[saved.d] ? saved.d : 'a');
  let view = hs === 'all' ? 'all' : (hs ? 'single' : (saved.view || 'single'));
  let s = hs && hs !== 'all' ? Math.min(Math.max(+hs - 1 || 0, 0), SCREENS.length - 1) : (saved.s || 0);
  render(d, s, view);
})();

}
