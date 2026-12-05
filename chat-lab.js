/* Conversation screen (v0.3 base): real typing, sending states, customer typing indicator,
   translate, quick replies (/), suggest reply, private notes, close / reopen. iOS + Android chrome. */
window.CHAT = (() => {
  const TR = {
    'السلام عليكم، كم سعر الفينير؟': 'Hi, how much are veneers?',
    'الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء': 'Please wait, we’re transferring you to a customer service agent.',
    'وعليكم السلام، أهلاً بك في عيادات الفارابي 🌿 تقصد الفينير أو القشور؟': 'Hello, welcome to Farabi Clinics 🌿 Do you mean veneers or shells?',
    'والقشور؟': 'And the shells?',
    'الفينير 1000 للسن والايماكس 1500 ريال للسن': 'Veneers are 1,000 SAR per tooth and E.max 1,500 SAR per tooth.',
    'وش الفرق بينهم': 'What’s the difference between them?',
    'الطبيب يفيدك بالفرق، اي فرع ومتى يناسبك موعد؟': 'The doctor will explain the difference. Which branch and time suit you?',
    'تمام، فرع العليا يناسبني': 'OK, the Olaya branch works for me.',
    'بكرة العصر ممكن؟': 'Is tomorrow afternoon possible?',
    'تمام، شكراً لك 🙏': 'Great, thank you 🙏',
    'أكيد، عندنا موعد بكرة الساعة 5 العصر في فرع العليا. أحجزه لك؟': 'Sure, we have a slot tomorrow at 5 pm at the Olaya branch. Shall I book it?',
    'مرحباً بكم في عيادات الفارابي الطبية، سعداء بتواصلنا معكم.': 'Welcome to Farabi Medical Clinics, we’re glad you reached out.',
    'اي فرع ومتى يناسبك موعد؟': 'Which branch and what time suit you?',
    'الطبيب يفيدك بالفرق': 'The doctor will explain the difference.',
  };
  const QR = [
    ['wait', 'الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء'],
    ['welcome', 'مرحباً بكم في عيادات الفارابي الطبية، سعداء بتواصلنا معكم.'],
    ['prices', 'الفينير 1000 للسن والايماكس 1500 ريال للسن'],
    ['branch', 'اي فرع ومتى يناسبك موعد؟'],
    ['doctor', 'الطبيب يفيدك بالفرق'],
  ];
  const REPLIES = ['تمام، فرع العليا يناسبني', 'بكرة العصر ممكن؟', 'تمام، شكراً لك 🙏'];
  const SUGGEST = 'أكيد، عندنا موعد بكرة الساعة 5 العصر في فرع العليا. أحجزه لك؟';
  const THREAD = [
    { k: 'in', t: '19:10', x: 'السلام عليكم، كم سعر الفينير؟' },
    { k: 'bot', t: '19:10', x: 'الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء' },
    { k: 'event', icon: 'arrow-bend-down-right', x: 'Bot handed over to <span dir="rtl">ساره زيد</span> · 19:11' },
    { k: 'out', t: '19:12', st: 'read', x: 'وعليكم السلام، أهلاً بك في عيادات الفارابي 🌿 تقصد الفينير أو القشور؟' },
    { k: 'in', t: '19:15', x: 'والقشور؟' },
    { k: 'out', t: '19:16', st: 'read', x: 'الفينير 1000 للسن والايماكس 1500 ريال للسن' },
    { k: 'in', t: '19:19', x: 'وش الفرق بينهم' },
    { k: 'note', t: '19:19', x: 'Comparing veneer prices. Ask Dr. Faisal (Olaya branch) to call back tomorrow.' },
    { k: 'out', t: '19:20', st: 'delivered', x: 'الطبيب يفيدك بالفرق، اي فرع ومتى يناسبك موعد؟' },
  ];
  const isAr = s => /[؀-ۿ]/.test(s);
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const now = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const tick = st => st === 'sending' ? ph('clock', 13) : st === 'sent' ? ph('check', 13) : ph('checks', 14);
  const AGENT = '<span dir="rtl">ساره زيد</span>';

  const bubble = (m, first, last) => {
    const tr = TR[m.x] ? `<span class="tr" dir="ltr">${ph('translate', 12)}${TR[m.x]}</span>` : '';
    const label = first && m.k !== 'in' ? `<div class="who">${m.k === 'bot' ? `${ph('robot', 13)} Booking bot` : `${AGENT}`}</div>` : '';
    return `${label}<div class="b ${m.k} ${first ? 'first' : ''} ${last ? 'last' : ''}" data-x="${esc(m.x)}">
      <div class="bx"><span class="tx" dir="auto">${esc(m.x)}</span>${tr}<span class="bm"><time>${m.t}</time>${m.k === 'out' ? `<span class="tk ${m.st}">${tick(m.st)}</span>` : ''}</span></div></div>`;
  };
  const renderThread = () => {
    let html = '<div class="day"><span>Today</span></div>';
    THREAD.forEach((m, i) => {
      if (m.k === 'event') { html += `<div class="ev">${ph(m.icon, 13)}<span>${m.x}</span></div>`; return; }
      if (m.k === 'note') { html += `<div class="note">${ph('lock-simple', 13)}<div><b>Private note · ${AGENT}</b><p>${m.x}</p><small>${m.t} · only your team sees this</small></div></div>`; return; }
      const prev = THREAD[i - 1], next = THREAD[i + 1];
      html += bubble(m, !prev || prev.k !== m.k, !next || next.k !== m.k);
    });
    return html;
  };

  function html(os = 'ios') {
    const A = os === 'and';
    const av = `<div class="ava av-img" style="--s:${A ? 40 : 32}px;--b:${A ? 15 : 13}px;background:#EEE"><img class="avim" src="avatars/inspiringgg.svg" alt=""><span class="chb" style="background:${CH.ig.color}">${CH.ig.svg}</span></div>`;
    const top = A
      ? `<div class="a-sb"><span class="tnum">9:41</span><span class="r">${ph('bell', 15)}</span></div>
         <div class="c-top and"><button class="c-ib" data-act="back">${ph('arrow-left', 24)}</button>${av}<div class="c-id"><b>Inspiringgg</b><small class="c-sub">Instagram · Open · ${AGENT}</small></div><button class="c-ib" data-act="translate" title="Translate">${ph('translate', 22)}</button><button class="c-ib" data-sheet="chatmore">${ph('dots-three-vertical', 22)}</button></div>`
      : `${statusBar()}
         <div class="c-top"><button class="c-back" data-act="back">${ph('caret-left', 24)}<span>53</span></button>
           <div class="c-id center" data-act="info">${av}<div><b>Inspiringgg</b><small class="c-sub">Instagram · ${AGENT}</small></div></div>
           <button class="c-ib" data-sheet="chatmore" aria-label="More">${ph('dots-three-circle', 24)}</button></div>`;
    return `<div class="chat ${A ? 'and' : 'ios'}">${top}
      <div class="c-bar"><span class="st" data-sheet="assign"><i></i><span class="st-l">Open</span> · Support ${ph('caret-down', 12)}</span><div class="cb7"><button class="tg" data-sheet="tags" aria-label="Tags">${ph('tag', 18)}</button><button data-act="close">${ph('check-circle', 16)} <span>Close</span></button></div></div>
      <div class="scroll c-thread">${renderThread()}</div>
      <div class="c-qr hide"></div>
      <div class="c-comp">
        <div class="hs c-tools">
          <button class="tl ai" data-act="suggest">${ph('sparkle', 15, true)} Suggest reply</button>
          <button class="tl" data-act="translate">${ph('translate', 15)} <span>Translate</span></button>
          <button class="tl" data-act="slash">${ph('lightning', 15)} Quick replies</button>
          <button class="tl" data-act="note">${ph('lock-simple', 15)} Note</button>
        </div>
        <div class="c-in">
          <button class="c-plus" data-sheet="attach">${ph('plus', 22)}</button>
          <div class="c-field"><textarea rows="1" placeholder="Message" dir="auto"></textarea></div>
          <button class="c-mic" data-act="mic">${ph('microphone', 22)}</button>
          <button class="c-send" data-act="send" aria-label="Send">${A ? ph('paper-plane-right', 20, true) : ph('arrow-up', 20)}</button>
        </div>
      </div>
      <div class="c-reopen hide"><span>${ph('check-circle', 16)} Closed by you</span><button data-act="reopen">${ph('arrow-counter-clockwise', 16)} Reopen</button></div>
    </div>${A ? '<div class="a-gest"></div>' : '<div class="home-ind"></div>'}`;
  }

  function init(scr, onBack) {
    const c = scr.querySelector('.chat'); if (!c) return;
    const th = c.querySelector('.c-thread'), ta = c.querySelector('textarea'), comp = c.querySelector('.c-comp'), qr = c.querySelector('.c-qr'), sub = c.querySelector('.c-sub');
    const subTxt = sub.innerHTML;
    let replyIdx = 0, note = false, closed = false, typingT = null, signalCleanup = null;
    const toBottom = (smooth = true) => th.scrollTo({ top: th.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
    requestAnimationFrame(() => toBottom(false));
    const toast = msg => { scr.querySelectorAll('.lab-toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'lab-toast'; t.textContent = msg; scr.appendChild(t); setTimeout(() => t.classList.add('out'), 1500); setTimeout(() => t.remove(), 1850); };
    const grow = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 120) + 'px'; comp.classList.toggle('has', ta.value.trim().length > 0); updQR(); };
    const lastOf = k => { const all = th.querySelectorAll('.b'); const l = all[all.length - 1]; return l && l.classList.contains(k) ? l : null; };

    const append = (k, x, st) => {
      const prev = lastOf(k);
      if (prev) prev.classList.remove('last');
      const wrap = document.createElement('div');
      wrap.innerHTML = bubble({ k, x, t: now(), st }, !prev, true);
      [...wrap.children].forEach(n => { n.classList.add('pop'); th.appendChild(n); });
      toBottom(); return th.lastElementChild;
    };
    const setTick = (el, st) => { const tk = el.querySelector('.tk'); if (tk) { tk.className = `tk ${st}`; tk.innerHTML = tick(st); } };
    const typing = on => {
      th.querySelectorAll('.typing').forEach(t => t.remove());
      sub.innerHTML = on ? '<span class="typ">typing…</span>' : subTxt;
      if (on) { const t = document.createElement('div'); t.className = 'typing'; t.innerHTML = '<span></span><span></span><span></span>'; th.appendChild(t); toBottom(); }
    };
    const customerReplies = () => {
      if (closed || replyIdx >= REPLIES.length) return;
      clearTimeout(typingT);
      typingT = setTimeout(() => { typing(true); typingT = setTimeout(() => { typing(false); if (!closed) append('in', REPLIES[replyIdx++]); }, 1900); }, 1200);
    };
    const send = () => {
      const x = ta.value.trim(); if (!x || closed) return;
      ta.value = ''; grow(); qr.classList.add('hide');
      if (note) {
        const n = document.createElement('div'); n.className = 'note pop';
        n.innerHTML = `${ph('lock-simple', 13)}<div><b>Private note · ${AGENT}</b><p dir="auto">${esc(x)}</p><small>${now()} · only your team sees this</small></div>`;
        th.appendChild(n); toBottom(); setNote(false); return;
      }
      const el = append('out', x, 'sending');
      setTimeout(() => setTick(el, 'sent'), 600);
      setTimeout(() => setTick(el, 'delivered'), 1300);
      setTimeout(() => { setTick(el, 'read'); customerReplies(); }, 2100);
    };
    const setNote = on => { note = on; c.classList.toggle('noting', on); c.querySelector('[data-act="note"]').classList.toggle('on', on); ta.placeholder = on ? 'Private note for your team' : 'Message'; ta.focus(); };
    const translate = () => {
      const on = !c.classList.contains('translated'); c.classList.toggle('translated', on);
      c.querySelectorAll('[data-act="translate"]').forEach(b => b.classList.toggle('on', on));
      const l = c.querySelector('.tl[data-act="translate"] span'); if (l) l.textContent = on ? 'Original' : 'Translate';
      toast(on ? 'Showing English translations' : 'Showing original messages');
    };
    const updQR = () => {
      const v = ta.value;
      if (!v.startsWith('/')) { qr.classList.add('hide'); return; }
      const q = v.slice(1).toLowerCase(); const list = QR.filter(([k]) => k.startsWith(q));
      qr.innerHTML = list.length ? list.map(([k, t]) => `<button class="qi" data-qr="${k}"><code>/${k}</code><span dir="rtl">${t}</span></button>`).join('') : '<div class="qe">No quick reply matches</div>';
      qr.classList.remove('hide');
    };
    const typeInto = text => { ta.value = ''; let i = 0; const step = () => { ta.value = text.slice(0, i); grow(); if (i++ < text.length) setTimeout(step, 18); }; step(); ta.focus(); };
    const setClosed = on => {
      closed = on; c.classList.toggle('closed', on);
      comp.classList.toggle('hide', on); c.querySelector('.c-reopen').classList.toggle('hide', !on);
      c.querySelector('.st-l').textContent = on ? 'Closed' : 'Open';
      const ev = document.createElement('div'); ev.className = 'ev pop'; ev.innerHTML = `${ph(on ? 'check-circle' : 'arrow-counter-clockwise', 13)}<span>${on ? 'Closed by you' : 'Reopened by you'} · ${now()}</span>`;
      th.appendChild(ev); toBottom(); if (on) { clearTimeout(typingT); typing(false); }
    };

    // voice notes
    let recT = null, recS = 0;
    const cin = c.querySelector('.c-in');
    const startRec = () => {
      if (closed) return; recS = 0; cin.classList.add('recording');
      const r = document.createElement('div'); r.className = 'c-rec';
      r.innerHTML = `<button data-act="recx" aria-label="Cancel">${ph('trash', 20)}</button><span class="rd"></span><time>0:00</time><div class="wv">${Array.from({ length: 34 }, (_, i) => `<i style="height:${30 + Math.round(Math.abs(Math.sin(i * 1.7)) * 70)}%;animation-delay:${(i % 7) * 90}ms"></i>`).join('')}</div><button class="c-send on" data-act="recsend" aria-label="Send">${ph('arrow-up', 20)}</button>`;
      cin.appendChild(r); recT = setInterval(() => { recS++; r.querySelector('time').textContent = `0:${String(recS).padStart(2, '0')}`; }, 1000);
    };
    const stopRec = sendIt => {
      clearInterval(recT); const r = cin.querySelector('.c-rec'); if (r) r.remove(); cin.classList.remove('recording');
      if (!sendIt) return toast('Voice note discarded');
      const len = Math.max(1, recS); const prev = lastOf('out'); if (prev) prev.classList.remove('last');
      const d = document.createElement('div'); d.className = `b out ${prev ? '' : 'first'} last pop`;
      d.innerHTML = `<div class="bx"><span class="vn"><button>${ph('play', 14, true)}</button><span class="wv">${Array.from({ length: 22 }, (_, i) => `<i style="height:${25 + Math.round(Math.abs(Math.sin(i * 2.1)) * 75)}%"></i>`).join('')}</span><em>0:${String(len).padStart(2, '0')}</em></span><span class="bm"><time>${now()}</time><span class="tk sending">${tick('sending')}</span></span></div>`;
      th.appendChild(d); toBottom(); setTimeout(() => setTick(d, 'sent'), 600); setTimeout(() => setTick(d, 'delivered'), 1300); setTimeout(() => setTick(d, 'read'), 2400);
    };
    const event = (icon, text) => { const ev = document.createElement('div'); ev.className = 'ev pop'; ev.innerHTML = `${ph(icon, 13)}<span>${text} · ${now()}</span>`; th.appendChild(ev); toBottom(); };
    CHAT.api = {
      translate: () => translate(), toggleClose: () => setClosed(!closed), event,
      slash: () => { ta.value = '/'; grow(); ta.focus(); },
      sendTemplate: (k, text) => { if (closed) setClosed(false); const el = append('out', text, 'sending'); el.classList.add('tpl'); el.querySelector('.bx').insertAdjacentHTML('afterbegin', `<span class="tpk">${ph('whatsapp-logo', 12, true)} ${k}</span>`); setTimeout(() => setTick(el, 'sent'), 600); setTimeout(() => setTick(el, 'delivered'), 1300); toast(`Template ${k} sent`); },
    };
    signalCleanup = () => clearInterval(recT);

    ta.addEventListener('input', grow);
    ta.addEventListener('focus', () => { setTimeout(() => toBottom(false), 50); setTimeout(() => toBottom(true), 350); });
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    c.addEventListener('click', e => {
      const q = e.target.closest('[data-qr]'); if (q) { const t = QR.find(r => r[0] === q.dataset.qr)[1]; ta.value = t; grow(); qr.classList.add('hide'); ta.focus(); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const act = a.dataset.act;
      if (act === 'send') send();
      else if (act === 'back') onBack && onBack();
      else if (act === 'translate') translate();
      else if (act === 'suggest') typeInto(SUGGEST);
      else if (act === 'slash') { ta.value = '/'; grow(); ta.focus(); }
      else if (act === 'note') setNote(!note);
      else if (act === 'close') setClosed(true);
      else if (act === 'reopen') setClosed(false);
      else if (act === 'attach') toast('Photos, files and templates come next');
      else if (act === 'mic') startRec();
      else if (act === 'recx') stopRec(false);
      else if (act === 'recsend') stopRec(true);
      else if (act === 'info') (window.APP ? APP.open('chatinfo') : toast('Contact details'));
    });
  }
  return { html, init };
})();
