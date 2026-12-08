/* Farabi Social v0.6: Campaigns, Automations, Insights (+ campaign detail, builder, AI agent).
   No iOS stock modals or grouped lists: custom pages, data-led visuals. Registers into window.EXTRA for app5.js. */
(() => {
  const chb = c => `<span class="chb" style="background:${CH[c].color}">${CH[c].svg}</span>`;
  const me = () => `<div class="me">S<i></i></div>`;
  const tabbarRef = () => window.APP_TABBAR;          // provided by app5.js
  const sum = a => a.reduce((x, y) => x + y, 0);
  const fmt = n => n.toLocaleString('en-US');

  // ================= CAMPAIGNS =================
  const CAMPS = [
    { n: 'test broadcast', tpl: 'hello_world', d: '12 Jul', time: '19:59', m: 'Jul', ok: 1, fail: 1, total: 2, by: 'Mubashir Khan', real: true },
    { n: 'TEST AGAIN', tpl: 'hello_world', d: '21 Jun', time: '11:29', m: 'Jun', ok: 2, fail: 0, total: 2, by: 'Mubashir Khan' },
    { n: 'muba test', tpl: 'hello_world', d: '21 Jun', time: '11:22', m: 'Jun', ok: 1, fail: 0, total: 1, by: 'Mubashir Khan' },
    { n: 'Follow up', tpl: 'app_remainder', d: '17 Jun', time: '18:56', m: 'Jun', ok: 3, fail: 0, total: 3, by: 'Mubashir Khan' },
  ];
  const dots = c => Array.from({ length: c.total }, (_, i) => `<i class="${i < c.ok ? 'ok' : 'bad'}"></i>`).join('');
  const campaigns = () => {
    const SENT = CAMPS.filter(c => !c.mine); // the dot grid shows the sample history; new campaigns appear in the timeline
    const tot = sum(SENT.map(c => c.total)), ok = sum(SENT.map(c => c.ok)), bad = tot - ok;
    let lastM = '';
    const timeline = CAMPS.map((c, i) => {
      const MN = { Jun: 'June', Jul: 'July', Dec: 'December' }; const head = c.m !== lastM ? `<div class="tl6-m">${MN[c.m] || c.m} 2026</div>` : ''; lastM = c.m;
      return `${head}<div class="tl6-i" data-open="campaign" style="--d:${i * 50}ms"><span class="tl6-dot ${c.fail ? 'bad' : ''}"></span>
        <div class="tl6-c"><div class="tl6-r1"><b>${c.n}</b><time>${c.d} · ${c.time}</time></div>
          <div class="tl6-r2"><code>${c.tpl}</code><span class="dots6">${c.mine ? '' : dots(c)}</span><span class="tl6-n">${c.sch ? `<em class="sch6">Scheduled</em>` : `${c.ok}/${c.total}${c.fail ? ` · <em>${c.fail} failed</em>` : ''}`}</span></div></div></div>`;
    }).join('');
    return `${statusBar()}
      <div class="i-nav">${me()}<div class="acts"><button data-sheet="cfilter" aria-label="Search">${ph('magnifying-glass', 22)}</button><button data-open="builder" aria-label="New campaign">${ph('plus', 24)}</button></div></div>
      <div class="scroll">
        <div class="lt5"><h1>Campaigns</h1><span class="sub6">WhatsApp broadcasts</span></div>
        <button class="new6" data-open="builder"><span class="new6-ic">${ph('plus', 20)}</span><div><b>New campaign</b><small>Name it, pick a template, an audience and a time</small></div>${ph('caret-right', 16)}</button>
        <div class="hero6">
          <div class="hero6-top"><span>Every recipient so far</span><b class="tnum">${ok}<small>/${tot} delivered</small></b></div>
          <div class="grid6">${SENT.map(c => Array.from({ length: c.total }, (_, i) => `<i class="${i < c.ok ? 'ok' : 'bad'}" title="${c.n}"></i>`).join('')).join('')}</div>
          <div class="hero6-leg"><span><i class="ok"></i>Delivered ${ok}</span><span><i class="bad"></i>Failed ${bad}</span><button data-open="campaign">Fix failed ${ph('caret-right', 12)}</button></div>
        </div>
        <div class="tl6">${timeline}</div>
        <p class="foot6">Delivery counts for the June campaigns are sample data.</p>
      </div>
      ${tabbarRef()(2)}<div class="home-ind"></div>`;
  };

  const campaign = () => {
    const c = CAMPS[0];
    return `${statusBar()}
      <div class="c5-nav"><button class="c-back" data-back>${ph('caret-left', 24)}Campaigns</button><button class="edit5" data-open="builder">Duplicate</button></div>
      <div class="scroll">
        <div class="cd6-head"><span class="pill6 ok"><i></i>Sent</span><h1>${c.n}</h1><p>Sun 12 Jul 2026 · 19:59 · by ${c.by}</p></div>
        <div class="ring6">
          <svg viewBox="0 0 120 120" class="ring6-svg"><circle cx="60" cy="60" r="50" class="trk"/><circle cx="60" cy="60" r="50" class="ok" style="--p:${c.ok / c.total}"/><circle cx="60" cy="60" r="50" class="bad" style="--p:${c.fail / c.total};--o:${c.ok / c.total}"/></svg>
          <div class="ring6-c"><b class="tnum">${Math.round(c.ok / c.total * 100)}%</b><small>delivered</small></div>
          <div class="ring6-l"><div><i class="ok"></i><b>${c.ok}</b><small>Delivered</small></div><div><i class="bad"></i><b>${c.fail}</b><small>Failed</small></div><div><i></i><b>0</b><small>Queued</small></div></div>
        </div>
        <div class="sec6" data-sheet="viewtpl" data-arg="${c.tpl}"><h3>What they received</h3><code>${c.tpl} ${ph('eye', 12)}</code></div>
        <div class="wa6"><div class="wa6-b"><b>Hello World</b><p>Welcome and congratulations!! This message demonstrates your ability to send a WhatsApp message notification.</p><span>WhatsApp Business Platform sample message · 19:59 ${ph('checks', 13)}</span></div></div>
        <div class="sec6"><h3>Recipients</h3><span>2</span></div>
        <div class="hs chips rcf6" data-sel="rcf">${[['all', 'All', 2], ['ok', 'Sent', 1], ['bad', 'Failed', 1], ['q', 'Queued', 0], ['skip', 'Skipped', 0]].map(([v, l, n], i) => `<span class="chip ${i ? '' : 'on'}" data-v="${v}">${l} <b>${n}</b></span>`).join('')}</div>
        <div class="rc6" data-rc>
          <div class="rc6-i ok"><div class="av6" style="background:#2F6FA8">M</div><div class="rc6-m"><b>Mubashir</b><small dir="ltr">+92 313 929 ••••</small></div><span class="pill6 ok"><i></i>Delivered</span></div>
          <div class="rc6-i bad"><div class="av6" style="background:#B8732A">B</div><div class="rc6-m"><b>Baraa Bendary</b><small dir="ltr">+966 54 265 ••••</small><em>WhatsApp Business account issue. Check the number’s status in Meta.</em></div><span class="pill6 bad"><i></i>Failed</span></div>
        </div>
        <div class="em7 hide" data-rce>${ph('tray', 26)}<b>No one here</b><small>Nobody in this campaign has this status</small></div>
        <button class="cta6" data-toast="Retrying 1 message…">${ph('arrow-counter-clockwise', 18)} Retry the failed one</button>
        <div style="height:40px"></div>
      </div><div class="home-ind"></div>`;
  };

  const builder = () => `${statusBar()}
    <div class="b6-nav"><button class="b6-x" data-back>${ph('x', 20)}</button><div class="b6-steps"><i class="on"></i><i class="on"></i><i class="on"></i></div><span class="b6-save" data-toast="Saved as draft">Save draft</span></div>
    <div class="scroll b6">
      <h1 class="b6-h">New campaign</h1>
      <div class="b6-q"><span>1</span>Name it</div>
      <label class="nm6"><input data-cname maxlength="60" placeholder="e.g. Eid whitening offer" dir="auto" autocomplete="off"><small>Only your team sees the name</small></label>
      <div class="b6-q"><span>2</span>Pick a template</div>
      <div class="hs b6-tpls" data-pick="tpl">
        <div class="tp6 on" data-v="app_remainder"><div class="tp6-prev" dir="rtl"><p>مرحباً <u>{{1}}</u>، نذكّرك بموعدك في عيادات الفارابي يوم <u>{{2}}</u> الساعة <u>{{3}}</u>. للتأكيد ردّ بـ "نعم".</p></div><div class="tp6-m"><b>app_remainder</b><small>Utility · Arabic · Approved</small></div></div>
        <div class="tp6" data-v="hello_world"><div class="tp6-prev"><p><b>Hello World</b><br>Welcome and congratulations!! This message demonstrates your ability to send a WhatsApp message notification.</p></div><div class="tp6-m"><b>hello_world</b><small>Utility · English · Approved</small></div></div>
      </div>
      <div class="b6-q"><span>3</span>Who gets it</div>
      <div class="aud6" data-pick="aud">
        <button class="on" data-v="127"><b class="tnum">127</b><small>All WhatsApp contacts</small></button>
        <button data-v="9"><b class="tnum">9</b><small>Tagged Veneers</small></button>
        <button data-v="4"><b class="tnum">4</b><small>Price enquiry</small></button>
      </div>
      <p class="b6-note">${ph('lock-simple', 13)} 1 opted-out contact is always skipped.</p>
      <div class="b6-q"><span>4</span>When</div>
      <div class="hs when6" data-pick="when">
        <button class="on" data-v="now">Now</button><button data-v="Today 18:00">Today 18:00</button><button data-v="Tomorrow 10:00">Tomorrow 10:00</button><button data-v="Sat 09:00">Sat 09:00</button>
      </div>
      <div class="sum6"><span><b data-sum="name">Untitled campaign</b> · sending <b data-sum="tpl">app_remainder</b> to <b data-sum="aud">127</b> people <b data-sum="when">now</b></span></div>
      <div class="slide6" data-slide><div class="slide6-fill"></div><span class="slide6-t">Slide to send</span><div class="slide6-k">${ph('paper-plane-right', 20, true)}</div></div>
      <div class="done6 hide"><div class="done6-ic">${ph('check', 34)}</div><b data-donet>Campaign on its way</b><small data-dones>We’ll show delivery live in Campaigns.</small><button data-back>Back to campaigns</button></div>
      <div style="height:30px"></div>
    </div><div class="home-ind"></div>`;

  // ================= AUTOMATIONS =================
  const A = { bot: { wa: false, ig: false, fb: false, web: true }, mode: 'off' };
  const MODES = { off: ['Off', 'New chats go to the menu bot.'], always: ['Always', 'Every new chat goes to the AI agent.'], offline: ['When no one is online', 'Only when no team member is online.'], hours: ['Out of hours', 'Only when no team is on shift.'] };
  A.ch = A.ch || { wa: true, fb: true, ig: true, web: true }; window.A6 = A; window.MODES6 = MODES; // shared with the AI agent Profile (app15)
  const flowSvg = () => {
    const W = 358, xs = { wa: 46, ig: 136, fb: 222, web: 312 }, by = 150, iy = 300;
    const ai = A.mode !== 'off';
    const paths = Object.entries(xs).map(([k, x]) => {
      const on = A.bot[k];
      if (on) return `<path class="fl6 on" d="M${x},58 C${x},110 179,96 179,${by - 24}"/>`;
      const side = x < 179 ? 14 : W - 14;
      return `<path class="fl6 ${ai ? 'ai' : ''}" d="M${x},58 C${x},120 ${side},140 ${side},200 S 179,250 179,${iy - 26}"/>`;
    }).join('');
    return `<svg class="fl6-svg" viewBox="0 0 ${W} 340" preserveAspectRatio="none">${paths}
      <path class="fl6 ${Object.values(A.bot).some(Boolean) ? 'on' : ''}" d="M179,${by + 26} L179,${iy - 26}"/></svg>`;
  };
  const flow = () => `
    <div class="flow6" data-flow>
      ${flowSvg()}
      ${[['wa', 46, 'WhatsApp'], ['ig', 136, 'Instagram'], ['fb', 222, 'Messenger'], ['web', 312, 'Web chat']].map(([k, x, l]) => `
        <button class="nd6 chn ${A.bot[k] ? 'on' : ''}" data-chan="${k}" style="left:${x / 358 * 100}%;top:34px">${chb(k)}<span>${l}</span><em>${A.bot[k] ? 'Bot on' : 'Bot off'}</em></button>`).join('')}
      <div class="nd6 bot" style="left:50%;top:150px">${ph('robot', 18)}<span>Booking bot</span><em>${Object.values(A.bot).filter(Boolean).length} of 4 channels</em></div>
      <div class="nd6 ai ${A.mode !== 'off' ? 'on' : ''}" style="left:50%;top:225px">${ph('sparkle', 16, true)}<span>AI agent</span><em>${A.mode === 'off' ? 'Auto-assign off' : MODES[A.mode][0]}</em></div>
      <div class="nd6 inbox" style="left:50%;top:300px">${ph('chats-circle', 18, true)}<span>Your team’s inbox</span><em>Support · Call Canter · Branches</em></div>
    </div>`;
  const automations = () => `${statusBar()}
    <div class="i-nav">${me()}<div class="acts"><button data-open="notifs">${ph('clock', 22)}</button></div></div>
    <div class="scroll">
      <div class="lt5"><h1>Automations</h1><span class="sub6">How a new message finds the right place</span></div>
      <div class="alert6" data-open="agent">${ph('lightning', 18, true)}<div><b>AI agent paused once this month</b><small>OpenAI usage limit reached, so 1 chat went to your team.</small></div>${ph('caret-right', 14)}</div>
      <div class="card6"><div class="card6-h"><b>Routing map</b><small>Tap a channel to turn its bot on or off</small></div>${flow()}</div>
      <div class="g7 au7"><div class="r7" data-open="flow"><span class="ic7" style="color:var(--text);background:#F4F3F5">${ph('flow-arrow', 19)}</span><div class="r7-m"><b>Conversation flow</b><small>12 steps: welcome, menu, booking, details</small></div>${ph('caret-right', 15)}</div><div class="r7" data-open="behav"><span class="ic7" style="color:var(--text);background:#F4F3F5">${ph('sliders-horizontal', 19)}</span><div class="r7-m"><b>Behaviors</b><small>Idle chats, routing, wrong entry, rating</small></div>${ph('caret-right', 15)}</div></div>
      <div class="card6"><div class="card6-h"><b>Auto-assign new chats</b><small>Send new chats to the AI agent instead of the menu bot</small></div>
        <div class="rd15" data-mode>${Object.entries(MODES).map(([k, [l, d]]) => `<button class="${A.mode === k ? 'on' : ''}" data-v="${k}"><i></i><span><b>${l}</b><small>${d}</small></span></button>`).join('')}</div>
        <div class="chs15"><span>Channels</span><div data-aich>${[['wa', 'WhatsApp'], ['fb', 'Facebook'], ['ig', 'Instagram'], ['web', 'Web chat']].map(([k, l]) => `<button class="${A.ch[k] ? 'on' : ''}" data-v="${k}"><i>${ph('check', 12)}</i>${l}</button>`).join('')}</div><small>Auto-assign only works on these channels. You can still assign a chat to the AI by hand on any channel.</small></div>
        <p class="mode6-d">Applies to new conversations only, and only on channels where the bot is on.</p></div>
      <div class="agent6" data-open="agent">
        <div class="orb6"><i></i></div>
        <div class="agent6-m"><b dir="rtl">مساعد خدمة العملاء</b><small>AI agent · <span class="live6"><i></i>Live</span></small></div>
        <div class="agent6-s"><div><b>2</b><small>chats</small></div><div><b>50%</b><small>solved</small></div></div>
      </div>
      <div style="height:120px"></div>
    </div>
    ${tabbarRef()(3)}<div class="home-ind"></div>`;

  const agent = () => `${statusBar()}
    <div class="c5-nav"><button class="c-back" data-back>${ph('caret-left', 24)}Automations</button><button class="edit5 red6" data-sheet="unpublish">Unpublish</button></div>
    <div class="scroll">
      <div class="ag6-hero"><div class="orb6 lg"><i></i></div><h1 dir="rtl">مساعد خدمة العملاء لعيادات الفارابي</h1><p><span class="live6"><i></i>Live</span> on 4 channels · answers in Arabic and English</p></div>
      <div class="ag6-stats"><div><b class="tnum">2</b><small>AI chats</small></div><div><b class="tnum">1</b><small>Solved alone</small></div><div><b class="tnum">1</b><small>Handed off</small></div><div><b class="tnum">2</b><small>Follow-ups</small></div></div>
      <div class="sec6"><h3>Why it handed off</h3></div>
      <div class="why6"><div class="why6-r"><span>OpenAI usage limit reached</span><b>1</b></div><div class="why6-b"><i style="width:100%"></i></div><button data-sheet="integ" data-arg="openai">Check the OpenAI plan ${ph('caret-right', 12)}</button></div>
      <div class="sec6"><h3>What it knows</h3></div>
      <div class="hs kn6">
        <div class="kn6-c" data-open="agentprofile"><span>${ph('note', 20)}</span><b>Instructions</b><small>1,919 / 20,000 chars</small></div>
        <div class="kn6-c" data-open="rules"><span>${ph('lock-simple', 20)}</span><b>5 rules</b><small>Emergency → 997, privacy</small></div>
        <div class="kn6-c" data-open="knowledge"><span>${ph('address-book', 20)}</span><b>Knowledge</b><small>Prices, branches, doctors</small></div>
        <div class="kn6-c" data-open="escal"><span>${ph('arrow-bend-down-right', 20)}</span><b>6 handoff reasons</b><small>asked_for_human, stuck…</small></div>
        <div class="kn6-c" data-open="followup"><span>${ph('clock', 20)}</span><b>Follow-up</b><small>After 20 hours of silence</small></div>
      </div>
      <div class="sec6"><h3>Try it</h3></div>
      <div class="try6"><div class="try6-q" dir="rtl">كم سعر الفينير؟</div><div class="try6-a" dir="rtl">${ph('sparkle', 12, true)} سعر الفينير 1000 ريال للسن. تحب أحجز لك موعد استشارة؟</div>
        <button data-open="testchat">Open a test chat ${ph('caret-right', 12)}</button></div>
      <div style="height:40px"></div>
    </div><div class="home-ind"></div>`;

  // ================= INSIGHTS =================
  const DAY0 = new Date(2026, 10, 4);
  const dayLabel = i => { const d = new Date(DAY0); d.setDate(d.getDate() + i); return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
  const insights = () => {
    const tO = sum(opened), tC = sum(closed);
    const h1 = sum(opened.slice(0, 15)), h2 = sum(opened.slice(16));
    const wd = [0, 0, 0, 0, 0, 0, 0], wn = [0, 0, 0, 0, 0, 0, 0];
    opened.forEach((v, i) => { const d = new Date(DAY0); d.setDate(d.getDate() + i); wd[d.getDay()] += v; wn[d.getDay()]++; });
    const avg = wd.map((v, i) => v / wn[i]); const mx = Math.max(...avg);
    const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const order = [6, 0, 1, 2, 3, 4, 5];               // Saudi week starts Saturday
    const ch = [['web', 49, 'Web chat', 506], ['ig', 37, 'Instagram', 379], ['wa', 13, 'WhatsApp', 128], ['fb', 1, 'Messenger', 14]];
    const waffle = ch.flatMap(([k, n]) => Array(n).fill(k)).map((k, i) => `<i style="background:${CH[k].color};--d:${i * 6}ms"></i>`).join('');
    const maxB = Math.max(...opened, ...closed);
    return `${statusBar()}
      <div class="i-nav">${me()}<div class="acts"><button data-sheet="csv">${ph('download-simple', 22)}</button></div></div>
      <div class="scroll">
        <div class="lt5"><h1>Insights</h1></div>${window.REPNAV7 ? REPNAV7('insights') : ''}${window.RFILTER7 ? RFILTER7(`<button class="rf7-b" data-sheet="teamfilter" data-tfl>Everyone ${ph('caret-down', 13)}</button>`) : ''}
        <div class="ih6">
          <div class="ih6-top"><div><span class="ih6-l" data-sl>Conversations opened · 30 days</span><b class="ih6-n tnum" data-sn>${fmt(tO)}</b><span class="ih6-d tnum" data-sd>+${Math.round((h2 - h1) / h1 * 100)}% second half vs first</span></div>
            <div class="rng6" data-rng><button data-v="7">7D</button><button class="on" data-v="30">30D</button></div></div>
          <div class="ih6-ch" data-scrub><svg class="ih6-svg" preserveAspectRatio="none"></svg><div class="ih6-cur"><span></span></div></div>
          <div class="ih6-ax"><span>4 Nov</span><span>Peak · 30 Nov</span><span>4 Dec</span></div>
        </div>
        <div class="card6"><div class="card6-h"><b>Opened vs closed</b><small>Above the line opened, below closed</small></div>
          <div class="mir6">${opened.map((o, i) => `<div class="mir6-c" title="${dayLabel(i)}"><i class="up" style="height:${o / maxB * 100}%"></i><i class="dn" style="height:${closed[i] / maxB * 100}%"></i></div>`).join('')}</div>
          <div class="mir6-l"><span><i class="up"></i>Opened ${fmt(tO)}</span><span><i class="dn"></i>Closed ${fmt(tC)}</span></div></div>
        <div class="two6">
          <div class="card6 g6"><div class="card6-h"><b>AI agent</b></div>
            <div class="gauge6"><svg viewBox="0 0 120 70"><path class="trk" d="M10,62 A50,50 0 0 1 110,62"/><path class="val" d="M10,62 A50,50 0 0 1 110,62" style="--p:.5"/></svg><b class="tnum">50%</b><small>solved without a person</small></div></div>
          <div class="card6 g6"><div class="card6-h"><b>Contacts</b></div><b class="big6 tnum">1,027</b><small class="mut6">+44 new on WhatsApp at the 1 Dec peak</small>
            <div class="spark6">${[6, 8, 6, 13, 10, 11, 15, 3, 8, 6, 10, 7, 7, 11, 3, 7, 5, 10, 11, 7, 11, 6, 14, 5, 9, 23, 41, 44, 34, 19, 5].map(v => `<i style="height:${v / 44 * 100}%"></i>`).join('')}</div></div>
        </div>
        <div class="card6"><div class="card6-h"><b>Where contacts come from</b><small>Each square is 1% of 1,027 people</small></div>
          <div class="waf6">${waffle}</div>
          <div class="waf6-l">${ch.map(([k, n, l, c]) => `<span>${chb(k)}${l}<b class="tnum">${fmt(c)}</b></span>`).join('')}</div></div>
        <div class="card6"><div class="card6-h"><b>Busiest days</b><small>Average new conversations</small></div>
          <div class="wk6">${order.map(i => `<div class="wk6-r ${avg[i] === mx ? 'top' : ''}"><span>${names[i]}</span><div class="wk6-b"><i style="width:${avg[i] / mx * 100}%"></i></div><b class="tnum">${avg[i].toFixed(1)}</b></div>`).join('')}</div></div>
        <div style="height:120px"></div>
      </div>
      ${tabbarRef()(4)}<div class="home-ind"></div>`;
  };
  // scrubbable area chart
  const initInsights = scr => {
    const box = scr.querySelector('[data-scrub]'); if (!box) return;
    const svg = box.querySelector('svg'), cur = box.querySelector('.ih6-cur'), lab = cur.querySelector('span');
    const N = scr.querySelector('[data-sn]'), L = scr.querySelector('[data-sl]'), D = scr.querySelector('[data-sd]');
    let range = 30;
    const data = () => opened.slice(31 - range), base = () => 31 - range;
    const draw = () => {
      const W = box.clientWidth, H = box.clientHeight, d = data(), mx = Math.max(...d) * 1.1;
      const pts = d.map((v, i) => [i / (d.length - 1) * W, H - v / mx * H]);
      const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = `<defs><linearGradient id="g6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF5A5F" stop-opacity=".45"/><stop offset="1" stop-color="#FF5A5F" stop-opacity="0"/></linearGradient></defs>
        <path d="${line} L${W},${H} L0,${H} Z" fill="url(#g6)"/><path d="${line}" fill="none" stroke="#FF6B6F" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" class="ih6-line"/>`;
    };
    const reset = () => { const t = sum(data()); N.textContent = fmt(t); L.textContent = `Conversations opened · ${range} days`; cur.style.opacity = 0; };
    const at = x => {
      const r = box.getBoundingClientRect(), d = data(); const i = Math.max(0, Math.min(d.length - 1, Math.round((x - r.left) / r.width * (d.length - 1))));
      const px = i / (d.length - 1) * r.width; cur.style.opacity = 1; cur.style.transform = `translateX(${px}px)`;
      N.textContent = d[i]; L.textContent = dayLabel(base() + i); lab.textContent = `${closed[base() + i]} closed`;
    };
    box.addEventListener('pointerdown', e => { box.setPointerCapture(e.pointerId); at(e.clientX); });
    box.addEventListener('pointermove', e => { if (e.pressure > 0 || e.pointerType === 'mouse' && e.buttons) at(e.clientX); else if (e.pointerType === 'mouse') at(e.clientX); });
    box.addEventListener('pointerleave', reset); box.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') setTimeout(reset, 900); });
    scr.querySelector('[data-rng]').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; range = +b.dataset.v; b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); D.style.visibility = range === 30 ? '' : 'hidden'; draw(); reset(); });
    draw(); new ResizeObserver(draw).observe(box);
  };
  // automations interactions
  const initAutomations = (scr, signal) => {
    scr.addEventListener('click', e => {
      const c = e.target.closest('[data-chan]');
      if (c) { A.bot[c.dataset.chan] = !A.bot[c.dataset.chan]; rerenderFlow(scr); window.APP_TOAST(`${CH[c.dataset.chan].name}: bot ${A.bot[c.dataset.chan] ? 'on' : 'off'}`); return; }
      const m = e.target.closest('[data-mode] > button');
      if (m) { A.mode = m.dataset.v; m.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === m)); rerenderFlow(scr); window.APP_TOAST && APP_TOAST(`Auto-assign: ${MODES[A.mode][0]}`); }
      const ac = e.target.closest('[data-aich] > button');
      if (ac) { A.ch[ac.dataset.v] = !A.ch[ac.dataset.v]; ac.classList.toggle('on', A.ch[ac.dataset.v]); }
    }, { signal });
  };
  const rerenderFlow = scr => { const f = scr.querySelector('[data-flow]'); const tmp = document.createElement('div'); tmp.innerHTML = flow(); f.replaceWith(tmp.firstElementChild); };
  // builder interactions
  const initBuilder = (scr, signal) => {
    const nm = scr.querySelector('[data-cname]');
    nm.addEventListener('input', () => { nm.closest('.nm6').classList.remove('bad6'); scr.querySelector('[data-sum="name"]').textContent = nm.value.trim() || 'Untitled campaign'; }, { signal });
    scr.addEventListener('click', e => {
      const p = e.target.closest('[data-pick] > *'); if (!p) return;
      const key = p.parentElement.dataset.pick; p.parentElement.querySelectorAll(':scope > *').forEach(x => x.classList.toggle('on', x === p));
      const s = scr.querySelector(`[data-sum="${key}"]`); if (s) s.textContent = key === 'when' && p.dataset.v === 'now' ? 'now' : key === 'when' ? `on ${p.dataset.v}` : p.dataset.v;
    }, { signal });
    const sl = scr.querySelector('[data-slide]'), k = sl.querySelector('.slide6-k'), fill = sl.querySelector('.slide6-fill');
    let sx = null, max = 0, x = 0;
    k.addEventListener('pointerdown', e => { sx = e.clientX - x; max = sl.clientWidth - k.offsetWidth - 8; k.setPointerCapture(e.pointerId); k.style.transition = fill.style.transition = 'none'; });
    k.addEventListener('pointermove', e => { if (sx === null) return; x = Math.max(0, Math.min(max, e.clientX - sx)); k.style.transform = `translateX(${x}px)`; fill.style.width = `${x + k.offsetWidth}px`; sl.style.setProperty('--p', x / max); });
    k.addEventListener('pointerup', () => {
      if (sx === null) return; sx = null; k.style.transition = fill.style.transition = '';
      const nm = scr.querySelector('[data-cname]');
      if (x > max * .9 && !nm.value.trim()) { x = 0; k.style.transform = ''; fill.style.width = ''; sl.style.setProperty('--p', 0); nm.closest('.nm6').classList.add('bad6'); nm.focus(); nm.scrollIntoView({ block: 'center', behavior: 'smooth' }); window.APP_TOAST && APP_TOAST('Give the campaign a name first'); return; }
      if (x > max * .9) { k.style.transform = `translateX(${max}px)`; sl.classList.add('sent');
        const pick = key => (scr.querySelector(`[data-pick="${key}"] > .on`) || {}).dataset || {};
        const when = pick('when').v || 'now', aud = +(pick('aud').v || 127), tpl = pick('tpl').v || 'app_remainder', now = new Date();
        CAMPS.unshift({ n: nm.value.trim(), tpl, d: when === 'now' ? `${now.getDate()} ${now.toLocaleString('en', { month: 'short' })}` : when.split(' ')[0], time: when === 'now' ? now.toTimeString().slice(0, 5) : when.split(' ').slice(1).join(' ') || '', m: now.toLocaleString('en', { month: 'short' }), ok: when === 'now' ? aud : 0, fail: 0, total: aud, by: 'You', sch: when !== 'now', mine: true });
        if (when !== 'now') { scr.querySelector('[data-donet]').textContent = 'Campaign scheduled'; scr.querySelector('[data-dones]').textContent = `It goes out ${when}. You can find it in Campaigns.`; }
        setTimeout(() => { sl.classList.add('hide'); scr.querySelector('.sum6').classList.add('hide'); scr.querySelector('.done6').classList.remove('hide'); }, 450); }
      else { x = 0; k.style.transform = ''; fill.style.width = ''; sl.style.setProperty('--p', 0); }
    });
  };

  window.EXTRA = {
    campaigns: { t: 'Campaigns', fn: campaigns, tab: true, d: 'A dot for every recipient ever sent to (green delivered, red failed), a clear “New broadcast” entry, and a timeline of campaigns grouped by month with per-campaign delivery dots.' },
    campaign: { t: 'Campaign details', fn: campaign, init: (scr, signal) => scr.addEventListener('sel7', e => { if (e.detail.key !== 'rcf') return; let n = 0; scr.querySelectorAll('[data-rc] .rc6-i').forEach(r => { const on = e.detail.v === 'all' || r.classList.contains(e.detail.v); r.classList.toggle('hide', !on); n += on; }); scr.querySelector('[data-rce]').classList.toggle('hide', n > 0); scr.querySelector('.cta6').classList.toggle('hide', e.detail.v !== 'all' && e.detail.v !== 'bad'); }, { signal }), d: 'Delivery ring, the exact WhatsApp message people received, recipients with the failure reason, and one action: retry the failed one.' },
    builder: { t: 'New campaign', fn: builder, init: initBuilder, d: 'A full page, not a modal: swipe through templates with live previews, pick an audience by size, pick a time, then slide to send. The slide stops accidental mass sends.' },
    automations: { t: 'Automations', fn: automations, tab: true, init: initAutomations, d: 'A live routing map: each channel’s line goes through the booking bot when its bot is on, or around it straight to your team. Tap a channel to reroute it; the AI agent mode changes the map too.' },
    agent: { t: 'AI agent', fn: agent, d: 'The agent as a character: live status, four numbers, why it handed off (with the fix), what it knows as swipeable cards, and a preview of how it answers.' },
    insights: { t: 'Insights', fn: insights, tab: true, init: initInsights, d: 'Drag across the dark chart to read any day. Opened vs closed as mirrored bars, an AI gauge, contacts with a sparkline, a 100-square waffle of channels and busiest weekdays computed from the daily data.' },
  };
})();
