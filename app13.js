/* Farabi Social v1.11
   1) Reviews (web: Reviews): Google reviews of every branch. Tabs No reply / Replied / All, search, location,
      stars and sort filters, "With text only", and a review page to reply, edit or delete the reply.
   2) Contacts A–Z index that works like the phone's contact book: touch and slide on the letters to jump,
      a big letter bubble follows your finger, letters with no contacts are dimmed and jump to the next one.
   Load after app12.js and before app5.js. */
(() => {
  const E = window.EXTRA, SH = window.SH7 || {};
  const T = s => (window.I18N ? I18N.t(s) : s);
  const toast = m => window.APP_TOAST && APP_TOAST(T(m));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const me = () => `<div class="me" data-open="settings">S<i class="${(window.ST7 || {}).status || 'online'}"></i></div>`;

  // ---------- data (sample reviews, fictional reviewers) ----------
  const LOC = [
    ['nakheel', 'عيادات الفارابي لطب الأسنان والجلدية فرع النخيل'], ['aqiq', 'عيادات الفارابي لطب الأسنان فرع العقيق'],
    ['khaleej', 'عيادات الفارابي لطب الأسنان حي الخليج'], ['diriyah', 'عيادات الفارابي الطبية وطب الأسنان الدرعية'],
    ['khamis', 'عيادات الفارابي لطب الاسنان - فرع خميس مشيط'], ['andalus', 'عيادات الفارابي لطب وتقويم الأسنان (الاندلس)'],
    ['aziziyah', 'عيادات الفارابي لطب الأسنان والجلدية فرع العزيزية'],
  ];
  const L = Object.fromEntries(LOC);
  const G = '(Translated by Google)';
  const R = window.REVIEWS13 = [
    { id: 1, n: 'Fahad Alqahtani', loc: 'aziziyah', s: 1, d: 'Today', dt: '7 Dec 2026, 21:40', ar: 'سيئين جداً حجزت موعد وساعة منتظر وبالأخير دخلوا واحد حجزه بعدي، كيف التعامل هذا!!!', en: 'Very bad. I booked an appointment and waited an hour, and in the end they let in someone who booked after me. What kind of treatment is this?!' },
    { id: 2, n: 'Sabah', loc: 'andalus', s: 5, d: 'Today', dt: '7 Dec 2026, 20:12', ar: 'شغل ونفي وكل شي أكثر من رائع', en: 'Great work, and everything else is more than wonderful.' },
    { id: 3, n: 'حسن العتيبي', loc: 'khamis', s: 5, d: 'Today', dt: '7 Dec 2026, 19:05', ar: 'الدكتور محمد سالم رجل لطيف وخلوق جداً، أسأل الله له التوفيق', en: 'Dr. Mohammed Salem is a very kind and polite man. May God grant him success.' },
    { id: 4, n: 'Mklgj Ali', loc: 'nakheel', s: 4, d: 'Today', dt: '11 Nov 2026, 16:54', edited: '7 Dec 2026, 14:46', ar: 'شكراً دكتور محمد طه على تعامله وأخلاقه العالية وشكر موظفين الاستقبال على أخلاقهم الطيبة', en: 'Thank you, Dr. Mohammed Taha, for your excellent service and high morals, and thank you to the reception staff for their kind manners.', reply: 'شكرًا لك على تقديرك للدكتور محمد أحمد علي وحسن تعامله ووضوح شرحه. يسعدنا رأيك بفريق فرع النخيل.', rdt: '12 Nov 2026, 15:07' },
    { id: 5, n: 'أم ريان', loc: 'aqiq', s: 5, d: 'Today', dt: '7 Dec 2026, 17:30', ar: 'والله الدكتورة شريهان أحسن مكسب لعيادات الفارابي، مو طبيعية عليها، ماشاء الله تبارك الله مخلصة في شغلها 👍🏻 والشكر موصول', en: 'Dr. Sherihan is the best asset of Farabi Clinics. She is amazing and dedicated to her work. Thanks to everyone.', reply: 'شكراً جزيلاً على كلماتك الطيبة، سننقلها للدكتورة شريهان وفريق العقيق 🌿', rdt: '7 Dec 2026, 18:02' },
    { id: 6, n: 'Motaz Z.', loc: 'khaleej', s: 5, d: 'Today', dt: '7 Dec 2026, 15:48', ar: 'بصراحة مركز جداً ممتاز وتعاملهم راقي خصوصاً الأخت شروق محمد والدكتور باسم خليف، ما شاء الله عليهم خبرة وثقة وأنصح بهم', en: 'Honestly a very excellent center and their treatment is classy, especially sister Shorouq Mohammed and Dr. Basem Khalif. They have experience and confidence, and I recommend them.', reply: 'نشكرك على ثقتك، ويسعدنا أن تجربتك مع الأستاذة شروق والدكتور باسم كانت مميزة.', rdt: '7 Dec 2026, 16:20' },
    { id: 7, n: 'Noura S.', loc: 'diriyah', s: 4, d: 'Today', dt: '7 Dec 2026, 13:10', ar: 'التعامل ممتاز والمكان نظيف، بس الانتظار كان طويل شوي', en: 'Excellent service and a clean place, but the wait was a bit long.' },
    { id: 8, n: 'Abdullah', loc: 'nakheel', s: 5, d: 'Today', dt: '7 Dec 2026, 11:02', ar: '', en: '' },
    { id: 9, n: 'Lama Alharbi', loc: 'aqiq', s: 2, d: 'Yesterday', dt: '6 Dec 2026, 22:15', ar: 'الأسعار غالية مقارنة بغيرهم، والرد على الواتساب متأخر', en: 'Prices are high compared to others, and replies on WhatsApp are slow.', reply: 'نعتذر عن التأخير يا لمى، تم تحويل ملاحظتك لفريق خدمة العملاء وسنتواصل معك لترتيب موعد مناسب.', rdt: '7 Dec 2026, 09:30' },
    { id: 10, n: 'Khalid Omar', loc: 'andalus', s: 5, d: 'Yesterday', dt: '6 Dec 2026, 18:40', ar: '', en: 'Best orthodontist in Riyadh, Dr. Ahmed explained every step. Highly recommend.', lang: 'en' },
    { id: 11, n: 'ريم', loc: 'khaleej', s: 3, d: 'Yesterday', dt: '6 Dec 2026, 16:05', ar: 'الدكتورة ممتازة لكن الموعد تأجل مرتين', en: 'The doctor is excellent, but the appointment was postponed twice.' },
    { id: 12, n: 'Majed Alshehri', loc: 'khamis', s: 5, d: 'Yesterday', dt: '6 Dec 2026, 12:44', ar: 'تجربة رائعة في تبييض الأسنان، النتيجة فوق التوقع', en: 'A great teeth whitening experience, the result was beyond expectations.', reply: 'سعداء بالنتيجة يا ماجد! ننتظرك في زيارة المتابعة 😊', rdt: '6 Dec 2026, 13:15' },
    { id: 13, n: 'Hind', loc: 'aziziyah', s: 5, d: '2d ago', dt: '5 Dec 2026, 20:20', ar: '', en: '' },
    { id: 14, n: 'Yousef Alanazi', loc: 'diriyah', s: 1, d: '3d ago', dt: '4 Dec 2026, 10:12', ar: 'ما أحد رد على الجوال ولا على الرسائل', en: 'Nobody answered the phone or the messages.', reply: 'نعتذر يا يوسف، تم التواصل معك اليوم وحجز موعدك. شكراً لصبرك.', rdt: '4 Dec 2026, 14:00' },
  ];
  const COUNTS = { none: 2286, replied: 12917, all: 15203 };
  const F = window.RVF13 = window.RVF13 || { tab: 'none', q: '', loc: 'all', star: 'all', sort: 'new', text: false };
  const fmt = n => n.toLocaleString('en-US');
  const stars = (s, size = 14) => `<span class="st13" style="--sz:${size}px" aria-label="${s} stars">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= s ? 'on' : ''}">${ph('star', size, i <= s)}</i>`).join('')}</span>`;
  const avatar = (n, s = 44) => { const f = window.AVFACE && AVFACE(n, s); if (f) return `<div class="ava av-${f.k}" style="--s:${s}px;background:${f.bg}">${f.h}</div>`; const w = n.trim().split(/\s+/), i = (w[0][0] + (w[1] ? w[1][0] : '')).toUpperCase(); return `<div class="ava rv13-av" style="--s:${s}px"><span>${esc(i)}</span></div>`; };
  const body = r => r.lang === 'en' ? `<span dir="auto">${esc(r.en)}</span>` : r.ar ? `<span dir="auto">${esc(r.ar)}</span> <span class="tg13">${G}</span> <span dir="ltr">${esc(r.en)}</span>` : '';

  function list() {
    let l = R.slice();
    if (F.tab === 'none') l = l.filter(r => !r.reply); else if (F.tab === 'replied') l = l.filter(r => r.reply);
    if (F.loc !== 'all') l = l.filter(r => r.loc === F.loc);
    if (F.star !== 'all') l = l.filter(r => r.s === +F.star);
    if (F.text) l = l.filter(r => r.ar || r.en);
    if (F.q) { const q = F.q.toLowerCase(); l = l.filter(r => (r.n + ' ' + r.ar + ' ' + r.en + ' ' + L[r.loc]).toLowerCase().includes(q)); }
    if (F.sort === 'old') l.reverse(); else if (F.sort === 'low') l.sort((a, b) => a.s - b.s); else if (F.sort === 'high') l.sort((a, b) => b.s - a.s);
    return l;
  }
  const card = r => `<button class="rc13 ${r.reply ? '' : 'nr'}" data-rv="${r.id}">
      <div class="rc13-t">${stars(r.s, 15)}<b class="rc13-loc" dir="rtl">${esc(L[r.loc])}</b><time>${T(r.d)}</time></div>
      <div class="rc13-n" dir="auto">${esc(r.n)}</div>
      ${r.ar || r.en ? `<p class="rc13-b" dir="auto">${body(r)}</p>` : `<p class="rc13-b none">${T('Rating only, no text')}</p>`}
      <span class="pl13 ${r.reply ? 'ok' : 'no'}">${T(r.reply ? 'Replied' : 'No reply')}</span>
    </button>`;
  const rows = () => { const l = list(); return l.length ? l.map(card).join('') : `<div class="empty5">${ph('star', 30)}<b>${T('No reviews here')}</b><small>${T('Try another filter or clear the search')}</small></div>`; };
  const locLabel = () => F.loc === 'all' ? T('All locations') : L[F.loc].replace('عيادات الفارابي ', '').replace('لطب الأسنان ', '').replace('والجلدية ', '');
  const starLabel = () => F.star === 'all' ? T('All stars') : `${F.star} ★`;
  const sortLabel = () => T({ new: 'Newest first', old: 'Oldest first', low: 'Lowest rating', high: 'Highest rating' }[F.sort]);
  const chips = () => `
      <button class="chip fc13 ${F.star !== 'all' ? 'on' : ''}" data-sheet="rvstar">${starLabel()}${ph('caret-down', 13)}</button>
      <button class="chip fc13 ${F.sort !== 'new' ? 'on' : ''}" data-sheet="rvsort">${sortLabel()}${ph('caret-down', 13)}</button>
      <button class="chip fc13 ${F.text ? 'on' : ''}" data-rvtext>${F.text ? ph('check', 14) : ''}${T('With text only')}</button>`;
  const refresh = () => { const s = document.querySelector('#scr'); if (!s) return; const l = s.querySelector('[data-list=reviews]'), c = s.querySelector('[data-rvchips]'); if (l) l.innerHTML = rows(); if (c) c.innerHTML = chips(); const lb = s.querySelector('.rvl13 span'); if (lb) lb.textContent = locLabel(); };
  window.RV13 = { refresh };

  E.reviews = { t: 'Reviews', g: 'Settings & account', p: 'settings', d: 'Google reviews of every branch (web: Reviews). No reply / Replied / All, search, location, stars, sort and With text only. Tap a review to reply.',
    fn: () => `${statusBar()}<div class="c5-nav"><button class="c-back" data-back>${ph('caret-left', 24)}Settings</button><button class="edit5 rvi13" data-sheet="rvhelp" aria-label="About reviews">${ph('info', 22)}</button></div>
      <div class="scroll">
        <div class="h7 rvhd13"><h1>Reviews</h1><button class="scope5 rvl13" data-sheet="rvloc"><span dir="auto">${esc(locLabel())}</span> ${ph('caret-down', 14)}</button></div>
        <label class="i-search rv13-s">${ph('magnifying-glass', 17)}<input type="search" placeholder="${T('Search text or name')}" value="${esc(F.q)}" data-rvq enterkeyhint="search"></label>
        <div class="seg5" data-rvseg>
          <button data-v="none" class="${F.tab === 'none' ? 'on' : ''}">No reply <b class="hot">${fmt(COUNTS.none)}</b></button>
          <button data-v="replied" class="${F.tab === 'replied' ? 'on' : ''}">Replied <b>${fmt(COUNTS.replied)}</b></button>
          <button data-v="all" class="${F.tab === 'all' ? 'on' : ''}">All <b>${fmt(COUNTS.all)}</b></button>
        </div>
        <div class="hs chips fc13w" data-rvchips>${chips()}</div>
        <div class="rv13-list" data-list="reviews">${rows()}</div>
        <div style="height:40px"></div>
      </div>
      <div class="home-ind"></div>`,
    init: (scr, signal) => {
      const q = scr.querySelector('[data-rvq]'); let tm;
      q.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { F.q = q.value.trim(); refresh(); }, 160); }, { signal });
      q.addEventListener('keydown', e => { if (e.key === 'Enter') q.blur(); }, { signal });
      scr.addEventListener('click', e => {
        const sg = e.target.closest('[data-rvseg] > button');
        if (sg) { F.tab = sg.dataset.v; sg.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === sg)); refresh(); return; }
        if (e.target.closest('[data-rvtext]')) { F.text = !F.text; refresh(); return; }
        const c = e.target.closest('[data-rv]'); if (c) { window.RV13.cur = +c.dataset.rv; APP.open('review'); }
      }, { signal });
    } };

  // ---------- one review ----------
  const cur = () => R.find(r => r.id === window.RV13.cur) || R[0];
  const SUGGEST = r => r.lang === 'en'
    ? (r.s >= 4 ? `Thank you, ${r.n.split(' ')[0]}! We’re glad you had a great visit and we’ll pass your words to the team.` : `Sorry to hear this, ${r.n.split(' ')[0]}. Please message us on WhatsApp so we can make it right.`)
    : (r.s >= 4 ? `شكراً لك على تقييمك الجميل 🌿 يسعدنا أن تجربتك في ${L[r.loc].split(' ').slice(-2).join(' ')} كانت مميزة، وسننقل كلماتك للفريق.` : 'نعتذر عن تجربتك ونقدّر ملاحظتك. نرجو التواصل معنا على الواتساب لنتابع الموضوع ونرتب لك موعداً مناسباً.');
  const replyBox = r => r.reply && !r.editing
    ? `<div class="rp13 card13"><div class="rp13-h"><b>Our reply</b><span class="pl13 ok">Replied</span></div>
        <p dir="auto">${esc(r.reply)}</p><small>${T('Replied on')} ${r.rdt}</small>
        <div class="rp13-a"><button data-rvedit>${ph('pencil-simple', 17)} Edit reply</button><button class="del" data-sheet="rvdel">${ph('trash', 17)} Delete reply</button></div></div>`
    : `<div class="rp13 card13 write"><div class="rp13-h"><b>${r.editing ? 'Edit reply' : 'Reply publicly'}</b><button class="ai13" data-rvai>${ph('sparkle', 15, true)} Suggest reply</button></div>
        <textarea data-rvtxt rows="4" maxlength="4096" dir="auto" placeholder="${T('Write a reply. Everyone on Google Maps can see it.')}">${esc(r.editing ? r.reply : '')}</textarea>
        <div class="rp13-f"><small>${ph('globe-simple', 13)} ${T('Posted on Google as Farabi Clinics')}</small>${r.editing ? `<button class="ghost13" data-rvcancel>Cancel</button>` : ''}<button class="go13" data-rvpost disabled>${r.editing ? 'Save' : 'Post reply'}</button></div></div>`;
  E.review = { t: 'Review', g: 'Settings & account', p: 'reviews', d: 'One review: who wrote it, branch, date, stars and the full text with Google’s translation. Reply with an AI suggestion, or edit and delete the reply.',
    fn: () => { const r = cur(); return `${statusBar()}
      <div class="b6-nav"><button class="b6-x" data-back aria-label="Back">${ph('caret-left', 22)}</button><b class="nt7">Review</b><span class="b6-sp"></span></div>
      <div class="scroll rv13-d">
        <div class="rh13">${avatar(r.n, 52)}<div class="rh13-m"><b dir="auto">${esc(r.n)}</b>${stars(r.s, 17)}</div></div>
        <div class="rh13-loc"><span dir="rtl">${esc(L[r.loc])}</span><small>${r.dt}${r.edited ? ` · ${T('edited')} ${r.edited}` : ''}</small></div>
        ${r.ar || r.en ? `<div class="rb13 card13">${r.lang === 'en' ? `<p dir="auto">${esc(r.en)}</p>` : `<p dir="rtl" class="arx">${esc(r.ar)}</p><div class="tr13"><span>${ph('translate', 14)} ${G}</span><p dir="ltr">${esc(r.en)}</p></div>`}</div>`
          : `<div class="rb13 card13 none">${ph('star', 18)} ${T('This customer left a rating without text.')}</div>`}
        <div data-rbox>${replyBox(r)}</div>
        <div style="height:40px"></div>
      </div><div class="home-ind"></div>`; },
    init: (scr, signal) => {
      const r = cur(), box = scr.querySelector('[data-rbox]');
      const wire = () => { const t = box.querySelector('[data-rvtxt]'), p = box.querySelector('[data-rvpost]'); if (t) { const u = () => p.disabled = !t.value.trim(); t.addEventListener('input', u, { signal }); u(); } };
      const redraw = () => { box.innerHTML = replyBox(r); wire(); };
      wire();
      scr.addEventListener('click', e => {
        if (e.target.closest('[data-rvai]')) { const t = box.querySelector('[data-rvtxt]'), b = e.target.closest('[data-rvai]'); b.classList.add('busy13'); setTimeout(() => { b.classList.remove('busy13'); t.value = SUGGEST(r); t.dispatchEvent(new Event('input')); t.focus(); }, 650); return; }
        if (e.target.closest('[data-rvedit]')) { r.editing = true; redraw(); box.querySelector('textarea').focus(); return; }
        if (e.target.closest('[data-rvcancel]')) { r.editing = false; redraw(); return; }
        const p = e.target.closest('[data-rvpost]');
        if (p && !p.disabled) { const t = box.querySelector('[data-rvtxt]').value.trim(); p.classList.add('busy13'); p.disabled = true;
          setTimeout(() => { const was = !!r.reply; r.reply = t; r.rdt = 'Just now'; r.editing = false; if (!was) { COUNTS.none--; COUNTS.replied++; } redraw(); toast(was ? 'Reply updated' : 'Reply posted on Google'); }, 700); }
      }, { signal });
      window.RV13.delete = () => { r.reply = ''; r.editing = false; COUNTS.none++; COUNTS.replied--; redraw(); toast('Reply deleted'); };
    } };

  // ---------- sheets ----------
  const opt = (v, t, s, on, extra = '') => `<button data-v="${v}" class="${on ? 'on' : ''}">${extra}<span class="ox7"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span><i class="ck7">${ph('check', 13)}</i></button>`;
  const pick = (el, close, fn) => el.querySelector('.op7').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; el.querySelectorAll('.op7 [data-v]').forEach(x => x.classList.toggle('on', x === b)); fn(b.dataset.v); refresh(); setTimeout(close, 170); });
  const cnt = k => R.filter(r => r.loc === k).length;
  SH.rvloc = () => ({ t: 'Location', s: `${LOC.length} branches`, body: `<div class="op7 rv13-op">${opt('all', T('All locations'), fmt(COUNTS.all) + ' ' + T('reviews'), F.loc === 'all', `<span class="lic13">${ph('map-pin', 17)}</span>`)}${LOC.map(([k, n]) => opt(k, `<span dir="rtl">${esc(n)}</span>`, `${cnt(k)} ${T('in this list')}`, F.loc === k, `<span class="lic13">${ph('buildings', 17)}</span>`)).join('')}</div>`, init: (el, close) => pick(el, close, v => F.loc = v) });
  SH.rvstar = () => ({ t: 'Stars', body: `<div class="op7 rv13-op">${opt('all', T('All stars'), '', F.star === 'all')}${[5, 4, 3, 2, 1].map(s => opt(String(s), stars(s, 16), `${R.filter(r => r.s === s).length} ${T('in this list')}`, String(F.star) === String(s))).join('')}</div>`, init: (el, close) => pick(el, close, v => F.star = v) });
  SH.rvsort = () => ({ t: 'Sort', body: `<div class="op7">${[['new', 'Newest first'], ['old', 'Oldest first'], ['low', 'Lowest rating', 'Unhappy customers first'], ['high', 'Highest rating']].map(([v, t, s]) => opt(v, T(t), s ? T(s) : '', F.sort === v)).join('')}</div>`, init: (el, close) => pick(el, close, v => F.sort = v) });
  SH.rvdel = () => ({ t: 'Delete this reply?', s: 'It disappears from Google Maps. The review stays.', danger: true,
    foot: `<button class="sh7-btn sec" data-shx>Cancel</button><button class="sh7-btn danger" data-rvdelgo>Delete reply</button>`,
    init: (el, close) => el.querySelector('[data-rvdelgo]').addEventListener('click', () => { close(); setTimeout(() => window.RV13.delete && RV13.delete(), 200); }) });
  SH.rvhelp = () => ({ t: 'About reviews', body: `<div class="rvh13"><p>${T('These are the Google reviews of every Farabi branch. Replies you post here appear on Google Maps under the review, as Farabi Clinics.')}</p><p>${T('Reply to unhappy customers first: sort by Lowest rating.')}</p></div>`, foot: `<button class="sh7-btn" data-shx>Got it</button>` });

  // ---------- Contacts: phone-style A–Z index ----------
  const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  window.AZ13 = { letters: present => { const ar = present.filter(k => /[؀-ۿ]/.test(k)); return [...AZ, ...ar, '#']; } };
  let drag = null;
  const bubble = scr => { let b = scr.querySelector('.azb13'); if (!b) { b = document.createElement('div'); b.className = 'azb13'; scr.appendChild(b); } return b; };
  function jump(scr, span) {
    const k = span.dataset.az2, sc = scr.querySelector('.scroll'), az = scr.querySelector('.az5');
    const keys = [...az.querySelectorAll('[data-az2]')], from = keys.indexOf(span);
    let target = null; for (let i = from; i < keys.length && !target; i++) target = scr.querySelector(`#L-${CSS.escape(keys[i].dataset.az2)}`);
    for (let i = from; i >= 0 && !target; i--) target = scr.querySelector(`#L-${CSS.escape(keys[i].dataset.az2)}`);
    if (target && sc) { const row = target.nextElementSibling || target, top = row.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - target.offsetHeight; sc.scrollTop = Math.max(0, Math.round(top)); }
    keys.forEach(x => x.classList.toggle('cur', x === span));
    const b = bubble(scr), r = span.getBoundingClientRect(), sr = scr.getBoundingClientRect();
    b.textContent = k; b.style.top = (r.top + r.height / 2 - sr.top) + 'px'; b.classList.add('on');
    if (drag && drag.k !== k) { drag.k = k; try { navigator.vibrate && navigator.vibrate(6); } catch (e) {} }
  }
  const spanAt = (az, y) => { const keys = [...az.querySelectorAll('[data-az2]')]; let best = keys[0], bd = 1e9; keys.forEach(s => { const r = s.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - y); if (d < bd) { bd = d; best = s; } }); return best; };
  document.addEventListener('pointerdown', e => {
    const az = e.target.closest('.az5'); if (!az || !az.querySelector('[data-az2]')) return;
    e.preventDefault(); const scr = az.closest('#scr') || document; drag = { az, scr, k: null };
    az.classList.add('drag'); try { az.setPointerCapture(e.pointerId); } catch (er) {}
    jump(scr, spanAt(az, e.clientY));
  });
  document.addEventListener('pointermove', e => { if (!drag) return; e.preventDefault(); jump(drag.scr, spanAt(drag.az, e.clientY)); }, { passive: false });
  const end = () => { if (!drag) return; drag.az.classList.remove('drag'); const b = drag.scr.querySelector('.azb13'); if (b) b.classList.remove('on'); drag.az.querySelectorAll('.cur').forEach(x => x.classList.remove('cur')); drag = null; };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
  document.addEventListener('touchmove', e => { if (drag) e.preventDefault(); }, { passive: false });

  const O = window.ORDER7; if (O) { const i = O.indexOf('settings'); O.splice(i + 1, 0, 'reviews', 'review'); }
  Object.assign(window.PARENT7 || {}, { reviews: 'settings', review: 'reviews' });
  // ---------- App update (temporary, in Settings) ----------
  const LIVE = 'https://frabjous-peony-c7ee99.netlify.app/mobile.html';
  const offline = () => location.protocol === 'file:';
  E.appupdate = { t: 'App update', g: 'Settings & account', p: 'settings', d: 'Temporary: shows the version you have and loads the newest design with one tap.',
    fn: () => { const v = window.APP_VERSION || {}; return `${statusBar()}<div class="c5-nav"><button class="c-back" data-back>${ph('caret-left', 24)}Settings</button></div>
      <div class="scroll au15">
        <div class="h7"><h1>App update</h1><p>Get the newest design without installing a new APK.</p></div>
        <div class="au15-card">
          <img src="farabi-logo.png" alt="">
          <div><b>Farabi Social</b><small>${T('Version')} <span dir="ltr">${v.name || '?'}</span> · ${T(offline() ? 'Built into this app' : 'Live')}</small></div>
        </div>
        <div class="au15-st" data-austate><span class="au15-dot"></span><span data-autxt>${T('Tap Check for updates to see if a new version is ready.')}</span></div>
        <div class="au15-btns"><button class="au15-go" data-auupdate><span class="t">${T('Update now')}</span><i class="sp"></i></button><button class="au15-sec" data-aucheck>${T('Check for updates')}</button></div>
        <p class="au15-note">${T(offline() ? 'This copy of the app runs from the files inside the APK. Update now opens the live version.' : 'Update now reloads the app with the newest design. Your sign-in stays.')}</p>
      </div><div class="home-ind"></div>`; },
    init: (scr, signal) => {
      const st = scr.querySelector('[data-austate]'), tx = scr.querySelector('[data-autxt]'), here = (window.APP_VERSION || {}).code || 0;
      const say = (cls, m) => { st.className = 'au15-st ' + cls; tx.textContent = T(m); };
      const go = () => { const b = scr.querySelector('[data-auupdate]'); b.classList.add('loading');
        const q = new URLSearchParams(location.search); q.set('v', Date.now()); const hash = '#settings';
        setTimeout(() => { if (offline()) location.href = LIVE + '?' + q.toString() + hash; else location.replace(location.pathname + '?' + q.toString() + hash); }, 350); };
      scr.addEventListener('click', async e => {
        if (e.target.closest('[data-auupdate]')) return go();
        if (!e.target.closest('[data-aucheck]')) return;
        say('busy15', 'Checking…');
        try {
          const r = await fetch((offline() ? LIVE.replace('mobile.html', '') : '') + 'version.js?ts=' + Date.now(), { cache: 'no-store' });
          const t = await r.text(), code = +((t.match(/code:\s*(\d+)/) || [])[1] || 0), name = (t.match(/name:\s*'([^']+)'/) || [])[1] || '';
          if (code > here) say('new15', `${T('Version')} ${name} ${T('is ready. Tap Update now.')}`); else say('ok15', 'You have the latest version.');
        } catch (er) { say('new15', offline() ? 'Could not check from the built-in copy. Tap Update now to open the live version.' : 'Could not check. Make sure you are online, then try again.'); }
      }, { signal });
    } };
  if (O) O.push('appupdate');
  Object.assign(window.PARENT7 || {}, { appupdate: 'settings' });

})();
