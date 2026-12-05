/* Farabi Social: screens in the Farabi HR design language, English + Arabic.
   Uses helpers from app.js (ic, P, CH, chBadge, AV, convos, campaigns, opened, closed, statusBar, avatar, home)
   and extra icons from calm.js. Registers window.CALM for calm-showcase.js / calm-mobile.js. */
(() => {
  Object.assign(P, {
    tray: '<path d="M6 4h12l2 9v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5z"/><path d="M4 13h4l1.5 3h5L16 13h4"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    sort: '<path d="M3 6h11M3 12h8M3 18h5"/><path d="M18 5v14M15 16l3 3 3-3"/>',
    arrowUR: '<path d="M7 17 17 7M8 7h9v9"/>',
    thumb: '<path d="M7 10v11H3V10z"/><path d="M7 10l4-8a2.5 2.5 0 0 1 2.5 2.5V9h5.5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 17.6 21H7"/>',
    checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    bubble: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h7"/>',
    addUser: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M19 8v6M16 11h6"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    building: '<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 9h3a1 1 0 0 1 1 1v11M8 7h4M8 11h4M8 15h4"/>',
    hash: '<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>',
    flaskx: '<path d="M9 3h6M10 3v6L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20l-6-11V3"/><path d="M7 15h10"/>',
    home2: '<path d="M4 10.5 12 4l8 6.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9 17c1.8 1.2 4.2 1.2 6 0"/>',
  });

  // ---------------- language ----------------
  let LANG = 'en'; try { LANG = localStorage.getItem('farabi-social-lang') || 'en'; } catch (e) {}
  const AR = {
    'Home': 'الرئيسية', 'Inbox': 'المحادثات', 'Contacts': 'جهات الاتصال', 'Campaigns': 'الحملات', 'Profile': 'حسابي',
    'Social': 'سوشال', 'Online': 'متصل', 'Away': 'بعيد', 'Offline': 'غير متصل', 'Support team': 'فريق الدعم',
    'waiting for a reply': 'بانتظار الرد', 'open': 'مفتوحة', 'Go offline': 'تسجيل الخروج من الاستقبال', 'Go online': 'بدء استقبال المحادثات',
    'You’re offline. New chats go to your team.': 'أنت غير متصل. المحادثات الجديدة تذهب لفريقك.', 'You’re online': 'أنت متصل الآن',
    'Quick Actions': 'إجراءات سريعة', 'View all': 'عرض الكل', 'Message': 'رسالة', 'Campaign': 'حملة', 'Contact': 'جهة اتصال', 'Replies': 'ردود جاهزة',
    'AI agent': 'المساعد الذكي', 'Automations': 'الأتمتة', 'Insights': 'التقارير', 'More': 'المزيد',
    'This month': 'هذا الشهر', 'Resolved': 'تم حلها', 'Handed off': 'محوّلة للفريق', 'Follow-ups': 'متابعات',
    'Waiting for you': 'بانتظارك', 'Unassigned': 'غير مسندة', 'Assign to me': 'إسناد لي', 'Pass': 'تخطي',
    'Assigned to you': 'تم الإسناد لك', 'Skipped': 'تم التخطي', 'Updates': 'التحديثات', 'CRITICAL': 'عاجل', 'IMPORTANT': 'مهم',
    'OpenAI usage limit reached. The AI agent is handing chats to your team.': 'تم الوصول لحد استخدام OpenAI. المساعد الذكي يحوّل المحادثات لفريقك.',
    'Campaign “test broadcast”: 1 message failed to send': 'حملة “test broadcast”: فشل إرسال رسالة واحدة',
    'Published on': 'نُشر في', 'Like': 'إعجاب', 'Liked': 'أعجبني', 'Mark as Read': 'تحديد كمقروء', 'Read': 'مقروء',
    'Mine': 'محادثاتي', 'All': 'الكل', 'Channel': 'القناة', 'Status': 'الحالة', 'Open': 'مفتوحة', 'Closed': 'مغلقة', 'Snoozed': 'مؤجلة',
    'You:': 'أنت:', 'Search conversations…': 'ابحث في المحادثات…', 'Conversation': 'المحادثة', 'Contact info': 'بيانات العميل',
    'Today': 'اليوم', 'Private note': 'ملاحظة داخلية', 'only your team sees this': 'يراها فريقك فقط',
    'Bot handed over · Assigned to': 'حوّلها البوت · أُسندت إلى', 'AI reply': 'رد ذكي', 'Translate': 'ترجمة', 'Quick replies': 'ردود جاهزة',
    'Template': 'قالب', 'Note': 'ملاحظة', 'Write a reply…': 'اكتب ردك…', 'Sent': 'تم الإرسال', 'Message sent': 'تم إرسال الرسالة',
    'First contact': 'أول تواصل', 'Last active': 'آخر نشاط', 'messages': 'رسائل', 'Assigned to': 'مسندة إلى', 'Team': 'الفريق',
    'Media & files': 'الوسائط والملفات', 'No media shared yet': 'لا توجد وسائط بعد', 'Close conversation': 'إغلاق المحادثة',
    'Conversation closed': 'تم إغلاق المحادثة', 'Assign to…': 'إسناد إلى…', 'Move to team': 'نقل لفريق', 'Add tag or topic': 'إضافة وسم أو موضوع',
    'Snooze': 'تأجيل', 'Hand back to AI agent': 'إعادة للمساعد الذكي', 'Mark as unread': 'تحديد كغير مقروء', 'Cancel': 'إلغاء',
    'New Message': 'رسالة جديدة', 'To': 'إلى', 'Name or phone number': 'الاسم أو رقم الجوال', 'Recent': 'الأخيرة', 'Can reply': 'يمكن الرد',
    'Template only': 'قالب فقط', 'WhatsApp allows free replies for 24 hours after the customer’s last message.': 'يسمح واتساب بالرد الحر خلال 24 ساعة من آخر رسالة للعميل.',
    'Search contacts here…': 'ابحث عن جهة اتصال…', 'Active today': 'نشطون اليوم', 'Opted out': 'ألغى الاشتراك',
    'Receives broadcasts': 'يستقبل الحملات', 'Customer since Oct 2026': 'عميل منذ أكتوبر 2026', 'Messages': 'الرسائل',
    'Source': 'المصدر', 'Messaged first': 'راسلنا أولاً', 'Added': 'أضيف', 'CONTACT': 'جهة الاتصال', 'Conversations': 'المحادثات',
    'Tags & notes': 'الوسوم والملاحظات', 'Open chat': 'فتح المحادثة', 'Delete contact': 'حذف جهة الاتصال', 'Sorted by last active': 'مرتبة حسب آخر نشاط',
    'Scheduled': 'مجدولة', 'Drafts': 'مسودات', 'Sender': 'المرسل', 'failed': 'فشل', 'New campaign': 'حملة جديدة',
    'No scheduled campaigns': 'لا توجد حملات مجدولة', 'No drafts': 'لا توجد مسودات', 'Schedule a WhatsApp template to send later.': 'جدول قالب واتساب لإرساله لاحقاً.',
    'Campaign Details': 'تفاصيل الحملة', 'Details': 'التفاصيل', 'Recipients': 'المستلمون', 'Created': 'أُنشئت', 'Audience': 'الجمهور',
    'All contacts': 'كل جهات الاتصال', 'Owner': 'المالك', 'Delivery': 'التسليم', 'WhatsApp template': 'قالب واتساب', 'Failed': 'فشل', 'Queued': 'في الانتظار',
    'Approved': 'معتمد', 'Retry failed': 'إعادة المحاولة', 'Retrying 1 message…': 'جاري إعادة إرسال رسالة واحدة…',
    'Failed: WhatsApp Business account issue': 'فشل: مشكلة في حساب واتساب للأعمال', 'New Campaign': 'حملة جديدة', 'Campaign name': 'اسم الحملة',
    'Choose template': 'اختر القالب', 'Send': 'الإرسال', 'Send now': 'إرسال الآن', 'Schedule': 'جدولة', 'Review & send': 'مراجعة وإرسال',
    'All WhatsApp contacts': 'كل جهات واتساب', 'Campaign scheduled': 'تمت جدولة الحملة', 'Skip opted-out contacts': 'تجاهل من ألغى الاشتراك',
    'Agent': 'موظف', 'Support': 'الدعم', 'Assigned': 'مسندة', 'Teams': 'الفرق', 'Channels': 'القنوات', 'WORKSPACE': 'مساحة العمل', 'ADMIN': 'الإدارة',
    'Templates': 'القوالب', 'Users': 'المستخدمون', 'Integrations': 'التكاملات', 'Billing & usage': 'الفوترة والاستخدام', 'Language': 'اللغة',
    'Notifications': 'الإشعارات', 'Change Password': 'تغيير كلمة المرور', 'Logout': 'تسجيل الخروج', 'English': 'English', 'Arabic': 'العربية',
    'Opens in the next build': 'ستتوفر في النسخة القادمة', 'Live': 'مفعّل', 'Test chat': 'تجربة المحادثة', 'Manage': 'إدارة',
    'BOOKING BOT': 'بوت الحجز', 'BOT SETUP': 'إعداد البوت', 'Bot on': 'البوت مفعّل', 'Bot off': 'البوت متوقف', 'Connected': 'متصل',
    'Conversation flow': 'مسار المحادثة', 'Behaviors': 'السلوك', 'When the bot is off, messages go straight to your team.': 'عند إيقاف البوت تذهب الرسائل مباشرة لفريقك.',
    'AI Agent': 'المساعد الذكي', 'Overview': 'نظرة عامة', 'Settings': 'الإعدادات', 'AI chats': 'محادثات ذكية', 'Handoffs by reason': 'أسباب التحويل',
    'OpenAI usage limit reached': 'الوصول لحد استخدام OpenAI', 'Instructions': 'التعليمات', 'Rules': 'القواعد', 'Knowledge base': 'قاعدة المعرفة',
    'Escalations': 'التصعيد', 'Follow-up': 'المتابعة', 'AUTO-ASSIGN NEW CHATS': 'الإسناد التلقائي للمحادثات', 'Off': 'إيقاف', 'New chats go to the menu bot': 'المحادثات الجديدة تذهب لبوت القائمة',
    'Always': 'دائماً', 'Every new chat goes to the AI agent': 'كل محادثة جديدة تذهب للمساعد الذكي', 'When no one is online': 'عند عدم وجود أحد متصل',
    'Only when no team member is online': 'فقط عندما لا يكون أحد من الفريق متصلاً', 'Usage': 'الاستخدام', 'Contacts by channel': 'جهات الاتصال حسب القناة',
    'Conversations per status': 'المحادثات حسب الحالة', 'Opened': 'مفتوحة', 'Day': 'يومي', 'Week': 'أسبوعي', 'Month': 'شهري',
    'Active contacts': 'جهات الاتصال النشطة', 'New WhatsApp contacts': 'جهات واتساب الجديدة', 'WhatsApp consumption': 'استهلاك واتساب',
    'Inbound': 'واردة', 'No campaigns in this period': 'لا توجد حملات في هذه الفترة', 'Last campaign was on 12 Jul 2026.': 'آخر حملة كانت في 12 يوليو 2026.',
    'Read ratio': 'نسبة القراءة', 'Reply ratio': 'نسبة الرد', 'Message alerts': 'تنبيهات الرسائل', 'Push notifications': 'الإشعارات الفورية',
    'Sound': 'الصوت', 'Unassigned chats waiting 5+ min': 'محادثات غير مسندة لأكثر من 5 دقائق', 'Nothing alerts while you are Offline.': 'لا تصلك تنبيهات وأنت غير متصل.',
    'DAILY PERFORMANCE EMAIL': 'تقرير الأداء اليومي', 'Send daily summary': 'إرسال ملخص يومي', 'Send at (clinic time)': 'وقت الإرسال (توقيت العيادة)',
    'Send test to me': 'إرسال تجربة لي', 'Test email sent': 'تم إرسال البريد التجريبي', 'Search quick replies…': 'ابحث في الردود الجاهزة…',
    'Type / in any reply to use them.': 'اكتب / في أي رد لاستخدامها.', 'Sign in to your clinic’s inbox': 'سجّل الدخول لمحادثات عيادتك',
    'Email': 'البريد الإلكتروني', 'Password': 'كلمة المرور', 'Sign in': 'تسجيل الدخول', 'Forgot password?': 'نسيت كلمة المرور؟',
    'Request by': 'طلب من', 'Pending': 'قيد الانتظار', 'Teams list': 'الفرق', 'Saved': 'تم الحفظ', 'Copied': 'تم النسخ',
    'Joined': 'انضم', 'Reply': 'رد', 'conversations': 'محادثات', 'Sorted': 'تم الترتيب', 'Filters': 'التصفية', 'Done': 'تم',
    'Account ID': 'رقم الحساب', 'Marked as read': 'تم التحديد كمقروء', 'Delete this contact?': 'حذف جهة الاتصال؟',
  };
  const T = s => (LANG === 'ar' && AR[s]) || s;
  const DIR = () => LANG === 'ar' ? 'rtl' : 'ltr';
  const icf = (n, s, w) => ic(n, s, w).replace('class="ic"', 'class="ic flip"');
  window.SOCIAL = { setLang(l) { LANG = l; try { localStorage.setItem('farabi-social-lang', l); } catch (e) {} window.dispatchEvent(new Event('social-lang')); }, get lang() { return LANG; } };

  // ---------------- builders ----------------
  const go = id => `data-go="${id}"`;
  const soon = () => `data-toast="${T('Opens in the next build')}"`;
  const hdr = ({ title, sub, back, right = '', tabs, tall = false, extra = '' }) => `
    <div class="h-hdr ${tall ? 'tall' : ''} ${tabs ? '' : 'flat'}">${statusBar()}
      <div class="h-bar">${back ? `<button class="h-ib" ${go(back)}>${icf('back', 24, 2.2)}</button>` : '<span></span>'}<h1>${title}${sub ? `<small>${sub}</small>` : ''}</h1>${right || '<span></span>'}</div>
      ${tabs ? `<div class="h-tabs ${tabs.center ? 'center' : ''}" data-tabs="${tabs.g}">${tabs.items.map((t, i) => `<button class="h-tab ${i === (tabs.on || 0) ? 'on' : ''}" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>` : ''}
      ${extra}
    </div>`;
  const cap = (search = '') => search ? `<div class="h-capbg s"><div class="h-search">${search}</div></div>` : '<div class="h-capbg"></div>';
  const pane = (g, k, on, html) => `<div data-pane-of="${g}" data-pane="${k}" class="${on ? '' : 'hide'}">${html}</div>`;
  const chip = (cls, txt) => `<span class="h-chip ${cls}">${txt}</span>`;
  const tile = (icon, cls = '') => `<div class="h-tile duo ${cls}">${ic(icon, 26, 1.8)}</div>`;
  const sec = (title, link = '', to = '') => `<div class="h-sec"><h3>${title}</h3>${link ? `<a ${to ? go(to) : soon()}>${link} ${icf('arrowUR', 14, 2.4)}</a>` : ''}</div>`;
  const row = (icon, label, { to, sub, val, right, cls = '', attr = '' } = {}) => `<div class="h-row ${cls}" ${to ? go(to) : attr || soon()}>${ic(icon, 22, 1.7)}<div class="rl"><span>${label}</span>${sub ? `<small>${sub}</small>` : ''}</div>${val ? `<span class="rv">${val}</span>` : ''}${right !== undefined ? right : icf('chev', 18, 2.2)}</div>`;
  const tog = on => `<span class="toggle ${on ? 'on' : ''}"><i></i></span>`;
  const dd = (label, opts) => `<div class="dd" data-label="${label}" data-options="${opts.join('|')}"><span class="dd-v">${opts[0]}</span>${ic('down', 18, 2.2)}</div>`;
  const wrap = html => `<div class="dirwrap" dir="${DIR()}">${html}</div>`;
  const TABS = [['home', 'home2', 'Home'], ['inbox', 'tray', 'Inbox', 53], ['contacts', 'users', 'Contacts'], ['campaigns', 'mega', 'Campaigns'], ['profile', 'user', 'Profile']];
  const tabbar = a => `<div class="h-tabbar">${TABS.map(([id, icn, l, b], i) => `<div class="h-tb ${i === a ? 'on' : ''}" ${go(id)}>${ic(icn, 26, 1.6)}${b ? `<b>${b}</b>` : ''}<span>${T(l)}</span></div>`).join('')}</div>`;
  const AGENT = { i: 'S', av: 1, c: 'wa' };

  // ---------------- HOME ----------------
  function homeS() {
    const waiting = [convos[1], convos[2], convos[5]];
    return wrap(`
      <div class="h-hdr-w">${statusBar()}<div class="h-brand"><div class="wordmark">FARABI<i>${T('Social')}</i></div><div class="acts"><button ${go('campaigns')}>${ic('mega', 24, 1.7)}</button><button ${go('notifications')}>${ic('bell', 24, 1.7)}<i></i></button></div></div></div>
      <div class="scroll"><div class="h-page">
        <div class="h-hero">
          <span class="h-loc"><i class="st"></i><span class="sw-txt">${T('Online')}</span> · ${T('Support team')}</span>
          <div class="orb" ${go('inbox')}>${ic('tray', 30, 1.6)}<b>53</b></div>
          <div class="h-big"><small>${T('waiting for a reply')}</small><strong>53</strong><span>/ 960 ${T('open')}</span></div>
          <button class="h-btn white" style="width:100%" data-swap="${T('Go offline')}|${T('Go online')}" data-host=".h-hero" data-say="${T('You’re offline. New chats go to your team.')}|${T('You’re online')}"><span class="sw-l">${T('Go offline')}</span></button>
        </div>
        <div class="h-card">
          ${sec(T('Quick Actions'), T('View all'), 'profile')}
          <div class="h-qa">
            <div ${go('new-message')}>${tile('bubble')}<span>${T('Message')}</span></div>
            <div ${go('new-campaign')}>${tile('paper')}<span>${T('Campaign')}</span></div>
            <div ${go('contacts')}>${tile('addUser')}<span>${T('Contact')}</span></div>
            <div ${go('quick-replies')}>${tile('bolt')}<span>${T('Replies')}</span></div>
            <div ${go('ai-agent')}>${tile('spark')}<span>${T('AI agent')}</span></div>
            <div ${go('automations')}>${tile('flow')}<span>${T('Automations')}</span></div>
            <div ${go('insights')}>${tile('chart')}<span>${T('Insights')}</span></div>
            <div ${go('profile')}><div class="h-tile dash">${ic('plus', 24, 1.8)}</div><span>${T('More')}</span></div>
          </div>
        </div>
        <div class="h-card" ${go('ai-agent')} style="position:relative;cursor:pointer">
          <div style="display:flex;gap:14px;align-items:center">${tile('spark', 'round')}<div><b style="font-size:18px;font-weight:600">${T('AI agent')}</b><div style="color:var(--muted);font-size:15px">${T('This month')}</div></div></div>
          <span style="position:absolute;${LANG === 'ar' ? 'left' : 'right'}:-8px;top:-8px;width:76px;height:76px;border-radius:50%;background:var(--red);display:grid;place-items:center;color:#fff">${ic('spark', 30, 1.8)}</span>
          <div class="h-bal"><i class="b1" style="flex:1"></i><i class="b2" style="flex:1"></i><i class="b3" style="flex:2"></i></div>
          <div class="h-balv"><div style="--c:#B9D6FF"><strong>1</strong><small>${T('Resolved')}</small></div><div style="--c:#FFC9A8"><strong>1</strong><small>${T('Handed off')}</small></div><div style="--c:#A9E2BE"><strong>2</strong><small>${T('Follow-ups')}</small></div></div>
        </div>
        ${sec(`${T('Waiting for you')} ${ic('down', 16, 2.4)}`, T('View all'), 'inbox')}
        <div class="hs bleed">${waiting.map(cv => `
          <div class="h-appr dismissable">
            <div class="who">${avatar(cv, 60)}<div><small>${T('Unassigned')} · ${cv.t}</small><b dir="auto">${cv.n}</b></div></div>
            <div class="h-chips">${chip('pending', T('Pending'))}${chip('type', `<span dir="auto">${cv.to}</span>`)}</div>
            <p dir="auto">${cv.you ? T('You:') + ' ' : ''}${cv.msg}</p>
            <div class="h-btns"><button class="h-btn accept" data-dismiss="${T('Assigned to you')}">${ic('check', 18, 2.4)} ${T('Assign to me')}</button><button class="h-btn decline" data-dismiss="${T('Skipped')}">${ic('x', 16, 2.4)} ${T('Pass')}</button></div>
          </div>`).join('')}</div>
        ${sec(T('Updates'))}
        <div class="h-card"><div class="h-ann"><span class="ai">${ic('mega', 20, 1.7)}</span><div><span class="h-tag crit">${T('CRITICAL')}</span><b>${T('OpenAI usage limit reached. The AI agent is handing chats to your team.')}</b><small>${T('Published on')} <span class="num">04 Dec, 2026</span></small></div></div>
          <div class="h-btns"><button class="h-btn ghost" style="flex:.6" data-swap="${T('Like')}|${T('Liked')}">${ic('thumb', 18, 1.8)} <span class="sw-l">${T('Like')}</span></button><button class="h-btn ghost" data-swap="${T('Mark as Read')}|${T('Read')}" data-say="${T('Marked as read')}|">${ic('checkc', 18, 1.8)} <span class="sw-l">${T('Mark as Read')}</span></button></div></div>
        <div class="h-card"><div class="h-ann"><span class="ai">${ic('mega', 20, 1.7)}</span><div><span class="h-tag imp">${T('IMPORTANT')}</span><b>${T('Campaign “test broadcast”: 1 message failed to send')}</b><small>${T('Published on')} <span class="num">12 Jul, 2026</span></small></div></div>
          <div class="h-btns"><button class="h-btn ghost on" data-swap="${T('Liked')}|${T('Like')}">${ic('thumb', 18, 1.8)} <span class="sw-l">${T('Liked')}</span></button></div></div>
      </div></div>
      ${tabbar(0)}${home()}`);
  }

  // ---------------- INBOX ----------------
  const convCard = cv => {
    const st = cv.st === 'unassigned' ? chip('pending', T('Unassigned')) : cv.st === 'open' ? chip('ok dt', T('Open')) : chip('gray dt', T('Closed'));
    return `<div class="h-item" ${go('chat')}>${avatar(cv, 52)}<div class="im"><b><span dir="auto">${cv.n}</span><time>${cv.t}</time></b>
      <p dir="auto">${cv.you ? `<em>${T('You:')}</em> ` : ''}${cv.msg}</p>
      <div class="h-chips">${st}${chip('type', `<span dir="auto">${cv.to}</span>`)}${cv.opt ? chip('gray', T('Opted out')) : ''}${cv.un ? `<i class="unread">${cv.un}</i>` : ''}</div></div></div>`;
  };
  function inboxS() {
    const mine = convos.filter(c => c.to === 'ساره زيد'), un = convos.filter(c => c.st === 'unassigned');
    return wrap(`${hdr({ title: T('Inbox'), right: `<button class="h-ib" ${go('search')}>${ic('search', 22, 2)}</button>`, tabs: { g: 'ib', on: 1, items: [['mine', `${T('Mine')} (12)`], ['un', `${T('Unassigned')} (53)`], ['all', T('All')]] } })}
      <div class="h-dds">${dd(T('Channel'), [T('Channel'), 'WhatsApp', 'Instagram', 'Web chat', 'Messenger'])}${dd(T('Status'), [T('Status'), T('Open'), T('Closed'), T('Snoozed')])}</div>
      <div class="scroll"><div class="h-page">
        ${pane('ib', 'mine', false, `<div style="display:grid;gap:10px">${mine.map(convCard).join('')}</div>`)}
        ${pane('ib', 'un', true, `<div style="display:grid;gap:10px">${un.map(convCard).join('')}</div>`)}
        ${pane('ib', 'all', false, `<div style="display:grid;gap:10px">${convos.map(convCard).join('')}</div>`)}
      </div></div>
      <button class="h-fab" ${go('new-message')}>${ic('pencil', 26, 1.8)}</button>
      ${tabbar(1)}${home()}`);
  }

  function searchS() {
    return wrap(`${hdr({ title: T('Inbox'), back: 'inbox', tall: true })}
      <div class="scroll">${cap(`${ic('search', 22, 1.8)}<span style="color:var(--ink)" dir="rtl">موعد</span>`)}<div class="h-page after-s">
        <div class="hs chips"><span class="chip on">${T('All')}</span><span class="chip">${T('Contacts')}</span><span class="chip">${T('Messages')}</span><span class="chip">${T('Note')}</span></div>
        ${[convos[5], convos[0], convos[4]].map(convCard).join('')}
      </div></div>${home()}`);
  }

  // ---------------- CONVERSATION ----------------
  function chatS(sheet = false) {
    const cv = convos[0];
    const items = [
      { k: 'in', t: '19:14', x: 'السلام عليكم، كم سعر الفينير؟' },
      { k: 'out', t: '19:15', x: 'وعليكم السلام، أهلاً بك في عيادات الفارابي 🌿 تقصد الفينير أو القشور؟' },
      { k: 'in', t: '19:16', x: 'والقشور؟' },
      { k: 'out', t: '19:16', q: 'والقشور؟', x: 'الفينير 1000 للسن والايماكس 1500 ريال للسن' },
      { k: 'in', t: '19:19', x: 'وش الفرق بينهم' },
      { k: 'note', t: '19:19', x: 'Patient is comparing veneer prices. Ask Dr. Faisal (Olaya branch) to call back tomorrow.' },
      { k: 'out', t: '19:20', q: 'وش الفرق بينهم', x: 'الطبيب يفيدك بالفرق، اي فرع ومتى يناسبك موعد؟' },
    ];
    const msgs = items.map(m => m.k === 'note'
      ? `<div class="h-note"><div class="nh">${ic('lock', 12, 2.2)} ${T('Private note')} · <span dir="rtl">ساره زيد</span></div><p dir="ltr">${m.x}</p><small>${m.t} · ${T('only your team sees this')}</small></div>`
      : `<div class="msg ${m.k}">${m.q ? `<div class="quote"><b>Inspiringgg</b><span dir="rtl">${m.q}</span></div>` : ''}<div class="bub" dir="rtl">${m.x}</div><div class="meta">${m.t}${m.k === 'out' ? ic('checks', 13, 2.2) : ''}</div></div>`).join('');
    const body = `${hdr({ title: 'Inspiringgg', sub: `Instagram · ${T('Open')}`, back: 'inbox', right: `<button class="h-ib" ${go('chat-actions')}>${ic('more', 22, 2.6)}</button>`, tabs: { g: 'cv', center: true, items: [['chat', T('Conversation')], ['info', T('Contact info')]] } })}
      <div class="scroll thread" data-pane-of="cv" data-pane="chat"><div class="h-thread"><div class="h-sys"><span>${T('Today')}</span></div><div class="h-sys"><span>${T('Bot handed over · Assigned to')} <span dir="rtl">ساره زيد</span></span></div>${msgs}</div></div>
      <div class="scroll hide" data-pane-of="cv" data-pane="info"><div class="h-page">
        <div class="h-card">
          <div style="display:flex;gap:14px">${avatar(cv, 60)}<div style="flex:1"><b style="font-size:17px;font-weight:600">Inspiringgg</b><div style="color:var(--muted);font-size:14.5px">Instagram · <span class="num">1658874792507604</span></div><div class="h-chips">${chip('ok dt', T('Open'))}${chip('type', 'Veneers')}</div></div></div>
          <div class="h-ft"><div><small>${T('First contact')}</small><b>25 Oct</b><small>2026</small></div><div class="mid"><span class="num">20 ${T('messages')}</span></div><div class="rt"><small>${T('Last active')}</small><b>19:20</b><small>${T('Today')}</small></div></div>
          <div class="h-kv2"><div><small>${T('Assigned to')}</small><b dir="rtl">ساره زيد</b></div><div><small>${T('Team')}</small><b>${T('Support')}</b></div></div>
        </div>
        <div class="h-card"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:16.5px;font-weight:500;color:var(--ink-2)">${T('Media & files')} (0)</b></div><div class="h-file"><div class="h-tile">${ic('file', 22, 1.8)}</div><div><b>${T('No media shared yet')}</b><small>Instagram</small></div></div></div>
        <div class="h-btns"><button class="h-btn outline-dark" data-toast="${T('Conversation closed')}">${T('Close conversation')}</button><button class="h-btn trash" ${go('chat-actions')}>${ic('more', 22, 2.6)}</button></div>
      </div></div>
      <div class="h-composer" data-pane-of="cv" data-pane="chat">
        <div class="hs chips"><span class="chip" data-toast="${T('AI reply')}…">${ic('spark', 14, 2)} ${T('AI reply')}</span><span class="chip" data-toast="${T('Translate')}…">${ic('translate', 14, 2)} ${T('Translate')}</span><span class="chip" ${go('quick-replies')}>${ic('bolt', 14, 2)} ${T('Quick replies')}</span><span class="chip">${ic('file', 14, 2)} ${T('Template')}</span><span class="chip">${ic('lock', 14, 2)} ${T('Note')}</span></div>
        <div class="h-cin"><div class="box"><span>${T('Write a reply…')}</span>${ic('clip', 20, 1.8)}</div><button class="h-send" data-toast="${T('Message sent')}">${icf('paper', 22, 2)}</button></div>
      </div>`;
    if (!sheet) return wrap(`${body}${home()}`);
    return wrap(`${body}<div class="h-scrim" ${go('chat')}></div>
      <div class="h-sheet"><div class="grab"></div>
        <div class="sh-t">${avatar(cv, 44)}<div><b>Inspiringgg</b><small>Instagram · ${T('Open')} · <span dir="rtl">ساره زيد</span></small></div></div>
        ${row('user', T('Assign to…'), { val: '<span dir="rtl">ساره زيد</span>' })}
        ${row('users', T('Move to team'), { val: T('Support') })}
        ${row('tag', T('Add tag or topic'))}
        ${row('moon', T('Snooze'), { val: '1h' })}
        ${row('spark', T('Hand back to AI agent'))}
        ${row('msg', T('Mark as unread'))}
        ${row('checkc', T('Close conversation'), { cls: 'red', attr: `data-go="chat"`, right: '' })}
      </div>${home()}`);
  }

  function newMessageS() {
    const r = (cv, sub, ok) => `<div class="h-item" ${go('chat')}>${avatar(cv, 48)}<div class="im"><b><span dir="auto">${cv.n}</span></b><p>${sub}</p></div>${chip(ok ? 'ok' : 'pending', ok ? T('Can reply') : T('Template only'))}</div>`;
    return wrap(`${hdr({ title: T('New Message'), back: 'inbox' })}
      <div class="scroll"><div class="h-page">
        <div class="h-card"><div class="h-fld"><label>${T('To')}</label><div class="in ph">${T('Name or phone number')}</div></div><div class="h-fld"><label>${T('Channel')}</label>${dd(T('Channel'), ['WhatsApp', 'Instagram', 'Messenger', 'Web chat'])}</div>
          <p style="font-size:13.5px;color:var(--muted);margin-top:12px;line-height:1.5">${T('WhatsApp allows free replies for 24 hours after the customer’s last message.')}</p></div>
        <div class="h-cap">${T('Recent')}</div>
        ${r(convos[2], '+966 53 751 •••• · 3h', true)}${r(convos[6], '+966 56 418 •••• · 11h', true)}${r({ n: 'Baraa Bendary', i: 'B', av: 5, c: 'wa' }, '+966 54 265 •••• · 3d', false)}
      </div></div>${home()}`);
  }

  // ---------------- CONTACTS ----------------
  const people = [
    { n: 'Asma 🕊️', i: 'A', c: 'wa', av: 6, id: '+966 56 418 ••••', m: 2 },
    { n: 'Customer', i: '·', c: 'wa', av: 1, id: '+966 55 490 ••••', m: 3 },
    { n: 'Inspiringgg', i: 'L', c: 'ig', av: 0, id: 'Instagram', m: 20 },
    { n: 'Joory', i: 'J', c: 'ig', av: 4, id: 'Instagram', m: 2 },
    { n: 'Shorouq1', i: 'S', c: 'ig', av: 3, id: 'Instagram', m: 38, opt: true },
    { n: 'sara23xl', i: 'S', c: 'ig', av: 1, id: 'Instagram', m: 6 },
    { n: 'نسرين مهند الشريف', i: 'نم', c: 'wa', av: 2, id: '+966 53 751 ••••', m: 11, ar: true },
  ];
  function contactsS() {
    const groups = {}; people.forEach(p => { const k = p.ar ? 'ن' : p.n[0].toUpperCase(); (groups[k] ||= []).push(p); });
    const card = p => `<div class="h-item" ${go('contact')}>${avatar(p, 52)}<div class="im"><b><span dir="auto">${p.n}</span></b><p>${CH[p.c].name} · <span class="num" dir="ltr">${p.id}</span></p>
      <div class="h-chips">${chip('nt', `${ic('msg', 15, 1.8)} <span class="num">${p.m}</span> ${T('messages')}`)}${p.opt ? chip('gray', T('Opted out')) : chip('nt', `${ic('mega', 15, 1.8)} ${T('Receives broadcasts')}`)}</div></div>${icf('chev', 18, 2.2)}</div>`;
    return wrap(`${hdr({ title: T('Contacts'), tall: true })}
      <div class="scroll">${cap(`${ic('search', 22, 1.8)}<span>${T('Search contacts here…')}</span>`)}<div class="h-page after-s">
        <div class="h-card"><b style="font-size:17px;font-weight:600;display:block;margin-bottom:12px">${T('Active today')}</b>
          <div class="hs h-av-row">${[convos[0], convos[2], convos[3], convos[4], convos[5], convos[6], convos[1]].map(cv => `<div class="ar" ${go('contact')}>${avatar(cv, 60)}<span dir="auto" style="max-width:72px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${cv.n.split(' ')[0]}</span></div>`).join('')}</div></div>
        <div class="hs chips"><span class="chip on">${T('All')} <span class="num">1,027</span></span><span class="chip">${chBadge('wa', 'xs')} <span class="num">128</span></span><span class="chip">${chBadge('ig', 'xs')} <span class="num">379</span></span><span class="chip">${chBadge('web', 'xs')} <span class="num">506</span></span><span class="chip">${chBadge('fb', 'xs')} <span class="num">14</span></span><span class="chip">${T('Opted out')} 1</span></div>
        ${Object.keys(groups).map(k => `<div class="h-letter">${k}</div>${groups[k].map(card).join('')}`).join('')}
      </div></div>
      <button class="h-fab" data-toast="${T('Sorted by last active')}">${ic('sort', 26, 1.8)}</button>
      ${tabbar(2)}${home()}`);
  }
  function contactS() {
    const cv = convos[0];
    return wrap(`${hdr({ title: T('Contact'), back: 'contacts', tall: true })}
      <div class="scroll">${cap()}<div class="h-page lift">
        <div class="h-prof"><span class="badge">${chip('ok', T('Receives broadcasts'))}</span>${avatar(cv, 92)}
          <h2>Inspiringgg</h2><p>Instagram · ${T('Customer since Oct 2026')}</p>
          <div class="h-chips">${chip('nt', `${ic('users', 15, 1.8)} Instagram`)}${chip('nt', `${ic('msg', 15, 1.8)} <span class="num">20</span>`)}${chip('nt', `${ic('hash', 15, 1.8)} <span class="num">1658…7604</span>`)}</div></div>
        <div class="h-strip"><div>${ic('msg', 20, 1.8)}<b class="num">20</b><small>${T('Messages')}</small></div><div>${ic('pin', 20, 1.8)}<b>Instagram</b><small>${T('Source')}</small></div><div>${ic('calendar', 20, 1.8)}<b class="num">2026</b><small>${T('Added')}</small></div></div>
        <div class="h-cap">${T('CONTACT')}</div>
        <div class="h-rows">
          ${row('bubble', T('Conversations'), { val: '3', to: 'chat' })}
          ${row('tag', T('Tags & notes'), { val: 'Veneers' })}
          ${row('file', T('Media & files'), { val: '0' })}
          ${row('copy', T('Account ID'), { val: '<span class="num">1658874792507604</span>', attr: `data-toast="${T('Copied')}"`, right: '' })}
          ${row('mega', T('Receives broadcasts'), { right: tog(true), attr: ' ' })}
        </div>
        <div class="h-btns"><button class="h-btn red" ${go('chat')}>${ic('bubble', 18, 2)} ${T('Open chat')}</button></div>
        <div class="h-rows">${row('trash', T('Delete contact'), { cls: 'red', attr: `data-toast="${T('Delete this contact?')}"` })}</div>
      </div></div>${home()}`);
  }

  // ---------------- CAMPAIGNS ----------------
  function campaignsS() {
    const card = c => `<div class="h-item" ${go('campaign')}>${tile('paper', 'lg')}<div class="im"><b><span>${c.n}</span></b><p class="num"><span dir="ltr">${c.d.replace(',', ' |')}</span></p>
      <div class="h-chips">${chip('ok dt', T('Sent'))}${chip('type', c.tpl)}${c.fail ? chip('bad', `${c.fail} ${T('failed')}`) : ''}</div></div></div>`;
    return wrap(`${hdr({ title: T('Campaigns'), tabs: { g: 'cp', items: [['all', `${T('All')} (4)`], ['sch', T('Scheduled')], ['dr', T('Drafts')]] } })}
      <div class="h-dds">${dd(T('Sender'), [T('Sender'), 'Mubashir Khan', 'ساره زيد'])}${dd(T('Status'), [T('Status'), T('Sent'), T('Failed'), T('Scheduled')])}</div>
      <div class="scroll"><div class="h-page">
        ${pane('cp', 'all', true, `<div style="display:grid;gap:10px">${campaigns.map(card).join('')}</div>`)}
        ${pane('cp', 'sch', false, `<div class="h-card h-empty">${tile('calendar', 'lg')}<b>${T('No scheduled campaigns')}</b><small>${T('Schedule a WhatsApp template to send later.')}</small><button class="h-btn red" style="flex:none;margin-top:8px" ${go('new-campaign')}>${T('New campaign')}</button></div>`)}
        ${pane('cp', 'dr', false, `<div class="h-card h-empty">${tile('file', 'lg')}<b>${T('No drafts')}</b></div>`)}
      </div></div>
      <button class="h-fab" ${go('new-campaign')}>${ic('plus', 28, 2)}</button>
      ${tabbar(3)}${home()}`);
  }
  function campaignS() {
    return wrap(`${hdr({ title: T('Campaign Details'), back: 'campaigns', tabs: { g: 'cd', center: true, items: [['d', T('Details')], ['r', `${T('Recipients')} (2)`]] } })}
      <div class="scroll"><div class="h-page">
        ${pane('cd', 'd', true, `<div style="display:grid;gap:10px">
          <div class="h-card">
            <div style="display:flex;gap:14px">${tile('paper', 'lg')}<div><b style="font-size:18px;font-weight:600">test broadcast</b><div class="num" style="color:var(--ink-2);font-size:15px;margin-top:2px"><span dir="ltr">Sun, 12 Jul, 2026 | 07:59 PM</span></div><div class="h-chips">${chip('ok dt', T('Sent'))}${chip('type', 'hello_world')}</div></div></div>
            <div class="h-ft"><div><small>${T('Created')}</small><b>12 Jul</b><small>19:59</small></div><div class="mid"><span>WhatsApp</span></div><div class="rt"><small>${T('Sent')}</small><b>12 Jul</b><small>19:59</small></div></div>
            <div class="h-kv2"><div><small>${T('Audience')}</small><b>${T('All contacts')}</b></div><div><small>${T('Owner')}</small><b>Mubashir Khan</b></div></div>
          </div>
          <div class="h-card"><div style="display:flex;gap:14px;align-items:center">${tile('chart', 'round')}<div><b style="font-size:18px;font-weight:600">${T('Delivery')}</b><div style="color:var(--muted);font-size:15px">2 ${T('Recipients')}</div></div></div>
            <div class="h-bal"><i class="b3" style="flex:1"></i><i class="b4" style="flex:1"></i><i class="b1" style="flex:.25;opacity:.4"></i></div>
            <div class="h-balv"><div style="--c:#A9E2BE"><strong>1</strong><small>${T('Sent')}</small></div><div style="--c:#FFB3B3"><strong>1</strong><small>${T('Failed')}</small></div><div style="--c:#B9D6FF"><strong>0</strong><small>${T('Queued')}</small></div></div></div>
          <div class="h-card"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:16.5px;font-weight:500;color:var(--ink-2)">${T('WhatsApp template')}</b>${chip('ok', T('Approved'))}</div>
            <div class="h-file"><div class="h-tile">${ic('file', 22, 1.8)}</div><div><b>hello_world</b><small>Utility · English</small></div></div></div>
          <div class="h-btns"><button class="h-btn outline-dark" data-toast="${T('Retrying 1 message…')}">${T('Retry failed')} (1)</button></div></div>`)}
        ${pane('cd', 'r', false, `<div style="display:grid;gap:10px">
          <div class="h-item">${avatar({ i: 'M', av: 6, c: 'wa' }, 52)}<div class="im"><b><span>Mubashir</span><time>19:59</time></b><p class="num" dir="ltr">+92 313 929 ••••</p><div class="h-chips">${chip('ok dt', T('Sent'))}</div></div></div>
          <div class="h-item">${avatar({ i: 'B', av: 5, c: 'wa' }, 52)}<div class="im"><b><span>Baraa Bendary</span><time>19:59</time></b><p class="num" dir="ltr">+966 54 265 ••••</p><div class="h-chips">${chip('bad', T('Failed'))}</div><p style="color:var(--red);white-space:normal">${T('Failed: WhatsApp Business account issue')}</p></div></div></div>`)}
      </div></div>${home()}`);
  }
  function newCampaignS() {
    const tp = (n, s, on) => `<div class="h-radio ${on ? 'on' : ''}" data-radio="tpl"><span class="rd"></span><div><b class="num">${n}</b><small>${s}</small></div></div>`;
    return wrap(`${hdr({ title: T('New Campaign'), back: 'campaigns' })}
      <div class="scroll"><div class="h-page">
        <div class="h-card"><div class="h-fld"><label>${T('Campaign name')}</label><div class="in">Ramadan check-up offer</div></div>
          <div class="h-fld"><label>${T('Channel')}</label>${dd(T('Channel'), ['WhatsApp'])}</div>
          <div class="h-fld"><label>${T('Audience')}</label>${dd(T('Audience'), [`${T('All WhatsApp contacts')} (128)`, 'Veneers', 'Price enquiry'])}</div></div>
        <div class="h-cap">${T('Choose template')}</div>
        <div class="h-card" style="padding:4px 16px">${tp('app_remainder', 'Utility · Arabic', true)}${tp('hello_world', 'Utility · English', false)}</div>
        <div class="h-cap">${T('Send')}</div>
        <div class="h-seg" data-tabs="snd"><span class="on" data-tab="now">${T('Send now')}</span><span data-tab="sch">${T('Schedule')}</span></div>
        <div class="h-rows">${row('shield', T('Skip opted-out contacts'), { right: tog(true), attr: ' ' })}</div>
        <div class="h-btns"><button class="h-btn red" data-toast="${T('Campaign scheduled')}">${T('Review & send')}</button></div>
      </div></div>${home()}`);
  }

  // ---------------- PROFILE (settings live here, like Farabi HR) ----------------
  function profileS() {
    return wrap(`${hdr({ title: T('Profile'), tall: true })}
      <div class="scroll">${cap()}<div class="h-page lift">
        <div class="h-prof"><span class="badge">${chip('ok', T('Online'))}</span>${avatar(AGENT, 92, false)}
          <h2>Sara Zaid · <span dir="rtl">ساره زيد</span></h2><p>${T('Agent')} | ${T('Support team')}</p>
          <div class="h-chips">${chip('nt', `${ic('users', 15, 1.8)} ${T('Support')}`)}${chip('nt', `${ic('building', 15, 1.8)} Branches`)}${chip('nt', `${ic('hash', 15, 1.8)} <span class="num">2048</span>`)}</div>
          <div class="h-seg2"><span class="on" data-toast="${T('You’re online')}"><i style="background:#3CCB74"></i>${T('Online')}</span><span><i style="background:#F2A33A"></i>${T('Away')}</span><span><i style="background:#8E8A90"></i>${T('Offline')}</span></div>
        </div>
        <div class="h-strip"><div>${ic('tray', 20, 1.8)}<b class="num">12</b><small>${T('Assigned')}</small></div><div>${ic('users', 20, 1.8)}<b class="num">3</b><small>${T('Teams')}</small></div><div>${ic('flow', 20, 1.8)}<b class="num">4</b><small>${T('Channels')}</small></div></div>
        <div class="h-cap">${T('WORKSPACE')}</div>
        <div class="h-rows">
          ${row('flow', T('Automations'), { to: 'automations' })}
          ${row('spark', T('AI agent'), { to: 'ai-agent' })}
          ${row('chart', T('Insights'), { to: 'insights' })}
          ${row('bolt', T('Quick replies'), { to: 'quick-replies' })}
          ${row('file', T('Templates'), { val: '2' })}
          ${row('globe', T('Channels'), { val: '4' })}
        </div>
        <div class="h-cap">${T('ADMIN')}</div>
        <div class="h-rows">${row('user', T('Users'))}${row('users', T('Teams'), { val: '3' })}${row('plug', T('Integrations'))}${row('card', T('Billing & usage'))}</div>
        <div class="h-rows" style="margin-top:6px">
          ${row('translate', T('Language'), { val: LANG === 'ar' ? 'العربية' : 'English', attr: 'data-lang-toggle' })}
          ${row('bell', T('Notifications'), { to: 'notifications' })}
          ${row('key', T('Change Password'))}
          ${row('logout', T('Logout'), { to: 'login' })}
        </div>
        <p style="text-align:center;color:var(--muted);font-size:13px;padding:6px 0" class="num">Farabi Social ${(window.APP_VERSION || {}).name || ''} (${(window.APP_VERSION || {}).code || ''})</p>
      </div></div>
      ${tabbar(4)}${home()}`);
  }
  function notificationsS() {
    return wrap(`${hdr({ title: T('Notifications'), back: 'profile' })}
      <div class="scroll"><div class="h-page">
        <div class="h-cap">${T('Message alerts')}</div>
        <div class="h-rows">${row('bell', T('Push notifications'), { right: tog(true), attr: ' ' })}${row('msg', T('Sound'), { right: tog(true), attr: ' ' })}${row('clock', T('Unassigned chats waiting 5+ min'), { right: tog(false), attr: ' ' })}</div>
        <p style="font-size:13.5px;color:var(--muted);padding:0 6px">${T('Nothing alerts while you are Offline.')}</p>
        <div class="h-cap">${T('DAILY PERFORMANCE EMAIL')}</div>
        <div class="h-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><b style="font-size:16.5px;font-weight:500">${T('Send daily summary')}</b>${tog(true)}</div>
          <div class="h-chips" style="margin-top:14px">${chip('bad', 'monaalbalawi3@farabiclinics.com')}${chip('bad', 'ahmed@farabiclinics.com')}</div>
          <div class="h-fld" style="margin-top:14px"><label>${T('Send at (clinic time)')}</label>${dd(T('Send at (clinic time)'), ['08:00', '07:00', '09:00', '18:00'])}</div>
        </div>
        <div class="h-btns"><button class="h-btn outline-dark" data-toast="${T('Test email sent')}">${T('Send test to me')}</button></div>
      </div></div>${home()}`);
  }
  function quickRepliesS() {
    const q = (k, t) => `<div class="h-row" data-toast="/${k}"><span class="h-chip type num" style="height:26px">/${k}</span><div class="rl"><small dir="rtl" style="font-size:14.5px;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t}</small></div>${icf('chev', 18, 2.2)}</div>`;
    return wrap(`${hdr({ title: T('Quick replies'), back: 'profile', tall: true })}
      <div class="scroll">${cap(`${ic('search', 22, 1.8)}<span>${T('Search quick replies…')}</span>`)}<div class="h-page after-s">
        <div class="h-rows">${q('wait', 'الرجاء الانتظار نقوم بتحويل المحادثه لموظف خدمه العملاء')}${q('welcome', 'مرحباً بكم في عيادات الفارابي الطبية، سعداء بتواصلنا معكم.')}${q('prices', 'الفينير 1000 للسن والايماكس 1500 ريال للسن')}${q('branch', 'اي فرع ومتى يناسبك موعد؟')}${q('doctor', 'الطبيب يفيدك بالفرق')}</div>
        <p style="font-size:13.5px;color:var(--muted);padding:0 6px">${T('Type / in any reply to use them.')}</p>
      </div></div>
      <button class="h-fab" data-toast="${T('Opens in the next build')}">${ic('plus', 28, 2)}</button>${home()}`);
  }

  // ---------------- AUTOMATIONS / AI / INSIGHTS ----------------
  function automationsS() {
    const ch = (c, n, on) => `<div class="h-row" style="cursor:default">${chBadge(c, 'sm')}<div class="rl"><span>${n}</span><small>${T('Connected')} · ${on ? T('Bot on') : T('Bot off')}</small></div>${tog(on)}</div>`;
    return wrap(`${hdr({ title: T('Automations'), back: 'profile' })}
      <div class="scroll"><div class="h-page">
        <div class="h-card"><div style="display:flex;gap:14px;align-items:center">${tile('spark', 'lg')}<div style="flex:1;min-width:0"><b dir="rtl" style="font-size:16.5px;font-weight:600;display:block">مساعد خدمة العملاء لعيادات الفارابي</b><div class="h-chips">${chip('ok dt', T('Live'))}${chip('type', `4 ${T('Channels')}`)}</div></div></div>
          <div class="h-btns"><button class="h-btn ghost" data-toast="${T('Test chat')}…">${ic('flaskx', 18, 1.8)} ${T('Test chat')}</button><button class="h-btn red" ${go('ai-agent')}>${ic('sliders', 18, 1.8)} ${T('Manage')}</button></div></div>
        <div class="h-cap">${T('BOOKING BOT')}</div>
        <div class="h-rows">${ch('wa', 'WhatsApp', false)}${ch('web', 'Web chat', true)}${ch('fb', 'Messenger', false)}${ch('ig', 'Instagram', false)}</div>
        <p style="font-size:13.5px;color:var(--muted);padding:0 6px">${T('When the bot is off, messages go straight to your team.')}</p>
        <div class="h-cap">${T('BOT SETUP')}</div>
        <div class="h-rows">${row('list', T('Conversation flow'))}${row('sliders', T('Behaviors'))}${row('bolt', T('Follow-ups'), { val: '2' })}</div>
      </div></div>${home()}`);
  }
  function aiAgentS() {
    const rd = (l, s, on) => `<div class="h-radio ${on ? 'on' : ''}"><span class="rd"></span><div><b>${l}</b><small>${s}</small></div></div>`;
    return wrap(`${hdr({ title: T('AI Agent'), back: 'automations', tabs: { g: 'ai', center: true, items: [['o', T('Overview')], ['s', T('Settings')]] } })}
      <div class="scroll"><div class="h-page">
        ${pane('ai', 'o', true, `<div style="display:grid;gap:10px">
          <div class="h-stat3"><div>${ic('bubble', 22, 1.8)}<span>${T('AI chats')}</span><strong>2</strong></div><div>${ic('checkc', 22, 1.8)}<span>${T('Resolved')}</span><strong>50<small>%</small></strong></div><div>${ic('headset', 22, 1.8)}<span>${T('Handed off')}</span><strong>1</strong></div></div>
          <div class="h-card"><b style="font-size:17px;font-weight:600">${T('Handoffs by reason')}</b><div style="display:flex;justify-content:space-between;margin:14px 0 8px;font-size:15px"><span>${T('OpenAI usage limit reached')}</span><b class="num">1</b></div><div class="h-bal" style="margin:0"><i class="b4" style="flex:1;height:14px"></i></div></div>
          <div class="h-rows">${row('list', T('Instructions'), { val: '1,919' })}${row('shield', T('Rules'))}${row('book', T('Knowledge base'))}${row('headset', T('Escalations'))}${row('clock', T('Follow-up'))}${row('flaskx', T('Test chat'))}</div></div>`)}
        ${pane('ai', 's', false, `<div style="display:grid;gap:10px"><div class="h-cap">${T('AUTO-ASSIGN NEW CHATS')}</div>
          <div class="h-card" style="padding:4px 16px">${rd(T('Off'), T('New chats go to the menu bot'), true)}${rd(T('Always'), T('Every new chat goes to the AI agent'), false)}${rd(T('When no one is online'), T('Only when no team member is online'), false)}</div>
          <div class="hs chips"><span class="chip on">✓ WhatsApp</span><span class="chip on">✓ Instagram</span><span class="chip on">✓ Messenger</span><span class="chip on">✓ Web chat</span></div></div>`)}
      </div></div>${home()}`);
  }
  function insightsS() {
    const max = 110;
    const bars = opened.map((o, i) => `<div class="bar"><i style="height:${closed[i] / max * 100}%;background:#31A25B"></i><i style="height:${o / max * 100}%;background:#CC0000"></i></div>`).join('');
    const active = [8, 7, 7, 15, 15, 16, 13, 5, 9, 6, 10, 11, 10, 12, 8, 9, 6, 11, 15, 12, 17, 10, 17, 8, 13, 28, 53, 55, 48, 35, 9];
    const chans = [['web', 506], ['ig', 379], ['wa', 128], ['fb', 14]];
    const chart = (title, legend, body) => `<div class="h-card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:10px"><b style="font-size:16.5px;font-weight:600">${title}</b>${dd(T('Day'), [T('Day'), T('Week'), T('Month')])}</div>${body}${legend ? `<div class="h-lg" style="margin-top:12px">${legend}</div>` : ''}</div>`;
    return wrap(`${hdr({ title: T('Insights'), sub: 'Nov 4 – Dec 4, 2026', back: 'home', right: `<button class="h-ib" data-toast="CSV">${ic('download', 22, 2)}</button>`, tabs: { g: 'in', items: [['ov', T('Overview')], ['cv', T('Conversations')], ['cp', T('Campaigns')], ['ct', T('Contacts')], ['ai', T('AI agent')]] } })}
      <div class="scroll"><div class="h-page">
        ${pane('in', 'ov', true, `<div style="display:grid;gap:10px">
          <div class="h-stat3"><div>${ic('users', 22, 1.8)}<span>${T('Contacts')}</span><strong>1,027</strong></div><div>${ic('checkc', 22, 1.8)}<span>${T('Resolved')}</span><strong>50<small>%</small></strong></div><div>${ic('headset', 22, 1.8)}<span>${T('Handed off')}</span><strong>1</strong></div></div>
          ${chart(T('Conversations per status'), `<span><i style="background:#CC0000"></i>${T('Opened')}</span><span><i style="background:#31A25B"></i>${T('Closed')}</span>`, `<div class="bars">${bars}</div><div class="axis"><span>4 Nov</span><span>18 Nov</span><span>4 Dec</span></div>`)}
          <div class="h-card"><b style="font-size:16.5px;font-weight:600">${T('Contacts by channel')}</b><div style="display:flex;height:10px;gap:3px;border-radius:5px;overflow:hidden;margin:14px 0 6px">${chans.map(c => `<i style="flex:${c[1]};background:${CH[c[0]].color}"></i>`).join('')}</div>
            ${chans.map(c => `<div class="h-row" style="min-height:48px;cursor:default">${chBadge(c[0], 'sm')}<div class="rl"><span>${CH[c[0]].name}</span></div><span class="rv num" style="color:var(--ink);font-weight:600">${c[1]}</span><span class="rv num" style="width:40px;text-align:end">${Math.round(c[1] / 10.27)}%</span></div>`).join('')}</div></div>`)}
        ${pane('in', 'cv', false, chart(T('Conversations per status'), `<span><i style="background:#CC0000"></i>${T('Opened')}</span><span><i style="background:#31A25B"></i>${T('Closed')}</span>`, `<div class="bars">${bars}</div><div class="axis"><span>4 Nov</span><span>18 Nov</span><span>4 Dec</span></div>`))}
        ${pane('in', 'cp', false, `<div style="display:grid;gap:10px"><div class="h-stat3"><div>${ic('paper', 22, 1.8)}<span>${T('Sent')}</span><strong>0</strong></div><div>${ic('eye', 22, 1.8)}<span>${T('Read ratio')}</span><strong>0<small>%</small></strong></div><div>${ic('bubble', 22, 1.8)}<span>${T('Reply ratio')}</span><strong>0<small>%</small></strong></div></div><div class="h-card h-empty">${tile('mega', 'lg')}<b>${T('No campaigns in this period')}</b><small>${T('Last campaign was on 12 Jul 2026.')}</small></div></div>`)}
        ${pane('in', 'ct', false, chart(T('Active contacts'), '', `<div class="bars">${active.map(v => `<div class="bar"><i style="height:${v / 60 * 100}%;background:#CC0000"></i></div>`).join('')}</div><div class="axis"><span>4 Nov</span><span>18 Nov</span><span>4 Dec</span></div>`))}
        ${pane('in', 'ai', false, `<div class="h-stat3"><div>${ic('bubble', 22, 1.8)}<span>${T('AI chats')}</span><strong>2</strong></div><div>${ic('checkc', 22, 1.8)}<span>${T('Resolved')}</span><strong>50<small>%</small></strong></div><div>${ic('headset', 22, 1.8)}<span>${T('Handed off')}</span><strong>1</strong></div></div>`)}
      </div></div>${home()}`);
  }

  // ---------------- SIGN IN ----------------
  function loginS() {
    return wrap(`<div class="h-login-top">${statusBar()}<div class="wordmark">FARABI<i>${T('Social')}</i></div><p>${T('Sign in to your clinic’s inbox')}</p></div>
      <div class="h-login-card h-card">
        <div class="h-fld"><label>${T('Email')}</label><div class="in ph">name@farabiclinics.com</div></div>
        <div class="h-fld"><label>${T('Password')}</label><div class="in ph">••••••••</div></div>
        <div class="h-btns"><button class="h-btn red" ${go('home')}>${T('Sign in')}</button></div>
        <p style="text-align:center;margin-top:14px"><a class="h-link" data-toast="${T('Opens in the next build')}">${T('Forgot password?')}</a></p>
      </div>
      <div style="flex:1"></div>
      <div style="display:flex;justify-content:center;padding-bottom:40px"><div class="h-seg2" style="width:220px" data-lang-pick><span class="${LANG === 'en' ? 'on' : ''}" data-lang="en">English</span><span class="${LANG === 'ar' ? 'on' : ''}" data-lang="ar">العربية</span></div></div>
      ${home()}`);
  }

  // ---------------- registry ----------------
  const S = (id, tab, t, fn, d) => ({ id, tab, t, fn, d, b: [] });
  const SCREENS = [
    S('login', 'Sign in', 'Sign in', loginS, 'Dark Farabi header with the wordmark, like the HR app. Language switch at the bottom (English / العربية).'),
    S('home', 'Home', 'Home', homeS, 'Mirrors the HR home: dark hero card (your queue instead of the clock), quick actions with two-tone icons, an AI agent card with the striped balance bars, a swipeable “Waiting for you” carousel (Assign to me / Pass work), and updates with Like / Mark as Read.'),
    S('inbox', 'Inbox', 'Inbox', inboxS, 'HR “Requests” pattern: dark header with tabs (Mine / Unassigned / All, all working), Channel and Status pickers, and request-style cards with status and team chips.'),
    S('search', 'Inbox', 'Search', searchS, 'Search sits over the dark header, like HR “Users”.'),
    S('chat', 'Inbox', 'Conversation', () => chatS(false), 'Header tabs switch between the conversation and the contact info (HR “Request Details / Approvers List”). Composer uses the HR comment box with the red send button; quick chips scroll sideways.'),
    S('chat-actions', 'Inbox', 'Conversation actions', () => chatS(true), 'Bottom sheet in the HR style: assign, move team, tag, snooze, hand back to AI, close.'),
    S('new-message', 'Inbox', 'New message', newMessageS, 'HR form fields and request cards, with the WhatsApp 24-hour rule shown as chips.'),
    S('contacts', 'Contacts', 'Contacts', contactsS, 'HR “Users” pattern: search over the header, an “Active today” avatar row that scrolls sideways, channel filter chips that scroll, A–Z sections and contact cards. Names are a size smaller.'),
    S('contact', 'Contacts', 'Contact profile', contactS, 'HR “User Profile” pattern: profile card over the header, a three-part stat strip and an information list.'),
    S('campaigns', 'Campaigns', 'Campaigns', campaignsS, 'Tabs All / Scheduled / Drafts work, pickers open, cards use the HR request layout with status and template chips.'),
    S('campaign', 'Campaigns', 'Campaign details', campaignS, 'HR “Leave Request Details”: from → to timeline, delivery shown with the striped balance bars, template as an attachment, and the outlined uppercase action.'),
    S('new-campaign', 'Campaigns', 'New campaign', newCampaignS, 'HR form style with template radios and the white Send now / Schedule switch.'),
    S('profile', 'Profile', 'Profile & settings', profileS, 'Settings live in the Profile tab, exactly like Farabi HR: profile card with Online / Away / Offline, stat strip, Workspace and Admin lists, then Language (switches Arabic), Notifications, Change password and Logout.'),
    S('notifications', 'Profile', 'Notifications', notificationsS, 'Alert toggles and the daily performance email.'),
    S('quick-replies', 'Profile', 'Quick replies', quickRepliesS, 'Saved replies, built from your agents’ real messages.'),
    S('automations', 'Profile', 'Automations', automationsS, 'AI agent card plus the booking bot per channel, all toggles work.'),
    S('ai-agent', 'Profile', 'AI agent', aiAgentS, 'Overview / Settings tabs, stat trio like HR Attendance, auto-assign radios.'),
    S('insights', 'Profile', 'Insights', insightsS, 'Five report tabs scroll sideways in the header; each switches the content.'),
  ];
  window.CALM = { SCREENS, TABS: TABS.map(t => [t[0], t[1], T(t[2])]), B: {}, ROOTS: ['home', 'inbox', 'contacts', 'campaigns', 'profile', 'login'], START: 'home', PHONE: 'hr' };

  // language switches inside the app
  document.addEventListener('click', e => {
    const l = e.target.closest('[data-lang]'); if (l) { e.stopPropagation(); window.SOCIAL.setLang(l.dataset.lang); return; }
    const lt = e.target.closest('[data-lang-toggle]'); if (lt) { e.stopPropagation(); window.SOCIAL.setLang(LANG === 'ar' ? 'en' : 'ar'); }
  }, true);
})();
