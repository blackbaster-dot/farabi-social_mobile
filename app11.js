/* Farabi Social v1.9: New WhatsApp template (web: Settings › Templates › Add Template).
   Name, category, language, header (none/text/image/video/document), body with formatting and variables,
   footer, buttons (quick replies or call to action) and a live WhatsApp preview. Submitting adds it to
   Templates as Pending. Load after app7.js and before app5.js. */
(() => {
  const E = window.EXTRA;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const toast = m => window.APP_TOAST && APP_TOAST(m);
  const T = s => (window.I18N ? I18N.t(s) : s);
  const D = () => ({ name: '', cat: 'Marketing', lang: 'English', head: 'none', htext: '', body: '', foot: '', btn: 'none', qr: [''], cta: [{ k: 'url', t: '', v: '' }] });
  let S = D();

  const seg = (key, list, cur) => `<div class="sg7 nt11" data-sel="${key}">${list.map(([v, t, i]) => `<button type="button" data-v="${v}" class="${v === cur ? 'on' : ''}">${i ? ph(i, 15) : ''}${t}</button>`).join('')}</div>`;
  const count = (n, max) => `<i class="ct11 ${n > max ? 'over' : ''}" data-ct>${n}/${max}</i>`;
  const lbl = (t, opt, right = '') => `<div class="lb11"><b>${t}</b>${opt ? ` <span>(optional)</span>` : ''}${right}</div>`;

  // WhatsApp formatting → preview HTML: *bold* _italic_ ~strike~ ```mono``` and {{n}} variables
  const fmt = s => esc(s)
    .replace(/```([^`]+)```/g, '<code>$1</code>')
    .replace(/\*([^*\n]+)\*/g, '<b>$1</b>')
    .replace(/_([^_\n]+)_/g, '<i>$1</i>')
    .replace(/~([^~\n]+)~/g, '<s>$1</s>')
    .replace(/\{\{(\d+)\}\}/g, '<u class="v11">{{$1}}</u>')
    .replace(/\n/g, '<br>');
  const ar = () => S.lang === 'Arabic';

  function preview() {
    const media = { image: ['image', 'img'], video: ['play', 'vid'], document: ['file-pdf', 'doc'] }[S.head];
    const top = S.head === 'text' && S.htext.trim() ? `<b class="hd11" dir="auto">${esc(S.htext)}</b>` : '';
    const md = media ? (S.head === 'document' ? `<div class="md8 doc">${ph('file-pdf', 26, true)}<span>document.pdf<small>PDF · 1 page</small></span></div>` : `<div class="md8 ${media[1]}">${ph(media[0], 30, true)}</div>`) : '';
    const body = S.body.trim() ? fmt(S.body) : `<span class="ph8">${ar() ? 'نص الرسالة يظهر هنا…' : 'Body text appears here…'}</span>`;
    const ft = S.foot.trim() ? `<small class="ft11" dir="auto">${esc(S.foot)}</small>` : '';
    let bt = '';
    if (S.btn === 'quick') { const l = S.qr.filter(x => x.trim()); if (l.length) bt = `<div class="bb8-bt">${l.map(x => `<span dir="auto">${ph('arrow-bend-up-left', 13)}${esc(x)}</span>`).join('')}</div>`; }
    if (S.btn === 'cta') { const l = S.cta.filter(x => x.t.trim()); if (l.length) bt = `<div class="bb8-bt">${l.map(x => `<span dir="auto">${ph(x.k === 'url' ? 'arrow-square-out' : 'phone', 14)}${esc(x.t)}</span>`).join('')}</div>`; }
    return `<div class="bb8 bot tp11" ${ar() ? 'dir="rtl"' : ''}>${md}${top}<p dir="auto">${body}</p>${ft}<time>10:30</time></div>${bt}`;
  }

  const btnFields = () => S.btn === 'quick'
    ? `<div class="bl11">${S.qr.map((v, i) => `<div class="br11"><input data-qr="${i}" value="${esc(v)}" maxlength="25" placeholder="${T('Button text')}" dir="auto"><button type="button" class="rm11" data-rmqr="${i}" aria-label="Remove">${ph('x', 15)}</button></div>`).join('')}
        ${S.qr.length < 3 ? `<button type="button" class="add11" data-addqr>${ph('plus', 15)} ${T('Add quick reply')}</button>` : `<small class="nt11s">${T('Up to 3 quick replies')}</small>`}</div>`
    : S.btn === 'cta'
    ? `<div class="bl11">${S.cta.map((c, i) => `<div class="cc11">${seg('ctak' + i, [['url', T('Visit website'), 'link'], ['phone', T('Call phone'), 'phone']], c.k)}
          <input data-ctat="${i}" value="${esc(c.t)}" maxlength="25" placeholder="${T('Button text')}" dir="auto">
          <input data-ctav="${i}" value="${esc(c.v)}" placeholder="${c.k === 'url' ? 'https://farabiclinics.com' : '+966 5X XXX XXXX'}" dir="ltr" inputmode="${c.k === 'url' ? 'url' : 'tel'}">
          ${S.cta.length > 1 ? `<button type="button" class="lnk11" data-rmcta="${i}">${ph('trash', 14)} ${T('Remove')}</button>` : ''}</div>`).join('')}
        ${S.cta.length < 2 ? `<button type="button" class="add11" data-addcta>${ph('plus', 15)} ${T('Add another button')}</button>` : ''}</div>`
    : '';

  const headField = () => S.head === 'text'
    ? `<label class="f7 tf11"><span>${T('Header text')}${count(S.htext.length, 60)}</span><input data-k="htext" value="${esc(S.htext)}" maxlength="60" placeholder="${T('Your header text')}" dir="auto"></label>`
    : ['image', 'video', 'document'].includes(S.head)
    ? `<div class="up11">${ph({ image: 'image', video: 'video-camera', document: 'file-text' }[S.head], 22)}<div><b>${T({ image: 'Sample image', video: 'Sample video', document: 'Sample document' }[S.head])}</b><small>${T('Meta needs an example to review. The real file is added when you send.')}</small></div><button type="button" class="lnk11" data-pick11>${T('Upload')}</button></div>`
    : '';

  E.newtpl = { t: 'New template', g: 'Settings & account', p: 'templates', d: 'Full page form (web: Add Template). Name, category and language, then header, body with bold/italic and {{1}} variables, footer and buttons. The WhatsApp preview at the top updates as you type. Submit sends it to Meta for review and it shows as Pending.',
    fn: () => { const ed = window.TPL_EDIT; S = D();
      if (ed) { const t = (window.TPLS7 || []).find(x => x.k === ed.k); if (t) Object.assign(S, { name: ed.copy ? t.k + '_copy' : t.k, cat: t.cat === 'Authentication' ? 'Authentication' : t.cat, lang: t.lang === 'Arabic' ? 'Arabic' : 'English', head: t.h ? 'text' : (t.img ? 'image' : 'none'), htext: t.h || '', body: t.b || '', foot: t.f || '' }); }
      const title = ed ? (ed.copy ? 'Duplicate template' : 'Edit template') : 'New template';
      return `${statusBar()}
      <div class="b6-nav"><button class="b6-x" data-back>${ph('x', 20)}</button><b class="nt7">${title}</b><span class="b6-save" data-submit11>Submit</span></div>
      <div class="scroll fm7 nt11w">
        <div class="bp8 pv11"><div class="bp8-h">${ph('whatsapp-logo', 15, true)}<b>Preview</b><em class="cat11" data-cat>${S.cat}</em><span data-lng>${S.lang === 'Arabic' ? 'AR' : 'EN'}</span></div><div class="bp8-b" data-prev data-noi18n>${preview()}</div></div>

        <div class="gl7">Template information</div>
        <div class="cd11">
          <label class="f7"><span>Name <em>*</em></span><input data-k="name" value="${esc(S.name)}" ${window.TPL_EDIT && !window.TPL_EDIT.copy ? 'readonly' : ''} placeholder="appointment_reminder" dir="ltr" autocapitalize="off" autocomplete="off" spellcheck="false"><small>Lowercase letters, numbers and underscores</small></label>
          <div class="f7"><span>Category</span>${seg('cat11', [['Marketing', 'Marketing'], ['Utility', 'Utility'], ['Authentication', 'Login code']], S.cat)}</div>
          <div class="f7"><span>Language</span>${seg('lang11', [['English', 'English'], ['Arabic', 'العربية']], S.lang)}</div>
        </div>

        <div class="cd11">${lbl('Header', true)}
          <div class="f7">${seg('head11', [['none', 'None'], ['text', 'Text'], ['image', 'Image'], ['video', 'Video'], ['document', 'File']], S.head)}</div>
          <div data-headf>${headField()}</div>
        </div>

        <div class="cd11">${lbl('Body', false, count(S.body.length, 1024))}
          <div class="tb11" role="toolbar">
            <button type="button" data-wrap="*" aria-label="Bold"><b>B</b></button><button type="button" data-wrap="_" aria-label="Italic"><i>I</i></button><button type="button" data-wrap="~" aria-label="Strikethrough"><s>S</s></button><button type="button" data-wrap="\`\`\`" aria-label="Monospace" class="mono">&lt;/&gt;</button>
            <span class="sep11"></span><button type="button" class="var11" data-var11>${ph('hash', 14)} Variable</button>
          </div>
          <label class="f7 tf11"><textarea data-k="body" rows="6" maxlength="1024" placeholder="Enter the body text of your message…" dir="auto">${esc(S.body)}</textarea><small>Use {{1}}, {{2}} for details that change, like the patient's name or the date</small></label>
        </div>

        <div class="cd11">${lbl('Footer', true, count(S.foot.length, 60))}
          <label class="f7 tf11"><input data-k="foot" maxlength="60" value="${esc(S.foot)}" placeholder="Add a short footer note" dir="auto"></label>
        </div>

        <div class="cd11">${lbl('Buttons', true)}
          <div class="f7">${seg('btn11', [['none', 'None'], ['quick', 'Quick replies'], ['cta', 'Call to action']], S.btn)}</div>
          <div data-btnf>${btnFields()}</div>
        </div>

        <div class="sv7"><button class="cta6" data-submit11>Submit for review</button><small class="nt11s ctr11">Meta usually reviews templates within 24 hours</small></div>
        <div style="height:40px"></div>
      </div><div class="home-ind"></div>`; },
    init: (scr, signal) => {
      signal.addEventListener('abort', () => { window.TPL_EDIT = null; });
      const $ = s => scr.querySelector(s);
      const pv = () => { $('[data-prev]').innerHTML = preview(); $('[data-cat]').textContent = T(S.cat); $('[data-lng]').textContent = ar() ? 'AR' : 'EN'; };
      const ctr = (el, max) => { const c = el.closest('.cd11').querySelector('[data-ct]'); if (c) { c.textContent = `${el.value.length}/${max}`; c.classList.toggle('over', el.value.length > max); } };
      const body = $('[data-k=body]');

      scr.addEventListener('input', e => {
        const t = e.target;
        if (t.dataset.k === 'name') { const v = t.value.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, ''); if (v !== t.value) t.value = v; S.name = v; t.closest('.f7').classList.remove('bad11'); return; }
        if (t.dataset.k) { S[t.dataset.k] = t.value; if (t.dataset.k === 'body') { ctr(t, 1024); t.closest('.f7').classList.remove('bad11'); } if (t.dataset.k === 'foot') ctr(t, 60); if (t.dataset.k === 'htext') { const c = t.closest('.f7').querySelector('[data-ct]'); c.textContent = `${t.value.length}/60`; } }
        if (t.dataset.qr) S.qr[+t.dataset.qr] = t.value;
        if (t.dataset.ctat) S.cta[+t.dataset.ctat].t = t.value;
        if (t.dataset.ctav) S.cta[+t.dataset.ctav].v = t.value;
        pv();
      }, { signal });

      scr.addEventListener('sel7', e => {
        const { key, v } = e.detail;
        if (key === 'cat11') S.cat = v;
        if (key === 'lang11') S.lang = v;
        if (key === 'head11') { S.head = v; $('[data-headf]').innerHTML = headField(); }
        if (key === 'btn11') { S.btn = v; $('[data-btnf]').innerHTML = btnFields(); }
        if (key && key.startsWith('ctak')) { S.cta[+key.slice(4)].k = v; $('[data-btnf]').innerHTML = btnFields(); }
        pv();
      }, { signal });

      const insert = (before, after = '') => {
        const a = body.selectionStart, b = body.selectionEnd, v = body.value, mid = v.slice(a, b);
        body.value = v.slice(0, a) + before + mid + after + v.slice(b);
        const caret = mid ? a + before.length + mid.length + after.length : a + before.length;
        body.focus(); body.setSelectionRange(caret, caret);
        body.dispatchEvent(new Event('input', { bubbles: true }));
      };

      scr.addEventListener('click', e => {
        const t = e.target;
        const w = t.closest('[data-wrap]'); if (w) { insert(w.dataset.wrap, w.dataset.wrap); return; }
        if (t.closest('[data-var11]')) { const n = (S.body.match(/\{\{(\d+)\}\}/g) || []).reduce((m, x) => Math.max(m, +x.replace(/\D/g, '')), 0) + 1; insert(`{{${n}}}`); return; }
        if (t.closest('[data-addqr]')) { S.qr.push(''); $('[data-btnf]').innerHTML = btnFields(); const i = scr.querySelectorAll('[data-qr]'); i[i.length - 1].focus(); return; }
        const rq = t.closest('[data-rmqr]'); if (rq) { S.qr.splice(+rq.dataset.rmqr, 1); if (!S.qr.length) S.qr = ['']; $('[data-btnf]').innerHTML = btnFields(); pv(); return; }
        if (t.closest('[data-addcta]')) { S.cta.push({ k: S.cta[0].k === 'url' ? 'phone' : 'url', t: '', v: '' }); $('[data-btnf]').innerHTML = btnFields(); return; }
        const rc = t.closest('[data-rmcta]'); if (rc) { S.cta.splice(+rc.dataset.rmcta, 1); $('[data-btnf]').innerHTML = btnFields(); pv(); return; }
        if (t.closest('[data-pick11]')) { const u = t.closest('.up11'); u.classList.add('done11'); u.querySelector('[data-pick11]').textContent = T('Change'); u.querySelector('small').textContent = T('Sample added'); toast(T('Sample file added')); return; }
        if (t.closest('[data-submit11]')) {
          const nm = $('[data-k=name]');
          if (!S.name) { nm.closest('.f7').classList.add('bad11'); nm.focus(); toast(T('Give the template a name')); return; }
          if (!S.body.trim()) { body.closest('.f7').classList.add('bad11'); body.focus(); toast(T('Write the message body')); return; }
          const ex = window.TPLS7 && TPLS7.find(x => x.k === S.name), v = { k: S.name, cat: S.cat, lang: S.lang, st: 'Pending', h: S.head === 'text' ? S.htext : '', b: S.body, f: S.foot, rtl: ar() };
          if (ex) Object.assign(ex, v); else if (window.TPLS7) TPLS7.unshift(Object.assign(v, { used: 0 }));
          window.TPL_EDIT = null;
          toast(T('Sent to Meta for review'));
          APP.goBack();
        }
      }, { signal });
    } };
})();
