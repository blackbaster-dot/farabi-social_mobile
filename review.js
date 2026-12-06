/* Farabi Social · design review layer for the all-screens board (figma-all.html).
   Inspect (I): hover any layer to see its box, click to read its size, spacing, type, colors, icon and CSS,
   hover another layer while one is selected to measure the distance between them.
   Comment (C): click anywhere on a screen, write a note, and it is emailed to the design owner.
   Move (V) / Esc: back to normal scrolling. */
(() => {
  const OWNER = 'ozeerahmad92@gmail.com';
  const ENDPOINT = 'https://formsubmit.co/ajax/' + OWNER;
  const LS = 'fs-review-comments:' + location.pathname;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slug = s => s.toLowerCase().replace(/[^a-z0-9؀-ۿ]+/g, '-').replace(/^-|-$/g, '');
  const store = { get: () => { try { return JSON.parse(localStorage.getItem(LS)) || []; } catch (e) { return []; } }, set: v => { try { localStorage.setItem(LS, JSON.stringify(v)); } catch (e) {} } };

  // ---------- frames get ids so a link can point at one ----------
  const frames = [...document.querySelectorAll('figure.bd-f')];
  frames.forEach(f => { const n = (f.querySelector('figcaption') || {}).textContent || 'Screen'; f.dataset.name = n; if (!f.id) f.id = 's-' + slug(n); });
  const frameOf = el => el && el.closest && el.closest('figure.bd-f');
  const screenOf = el => el && el.closest && el.closest('.bd-ph');

  // ---------- UI ----------
  const ui = document.createElement('div'); ui.className = 'rv';
  ui.innerHTML = `
    <div class="rv-bar" role="toolbar" aria-label="Review tools">
      <button data-m="move" class="on" title="Move (V)"><svg viewBox="0 0 24 24"><path d="M5 3l14 7-6 2-2 6z"/></svg><span>Move</span></button>
      <button data-m="inspect" title="Inspect (I)"><svg viewBox="0 0 24 24"><path d="M8 4l-5 8 5 8M16 4l5 8-5 8"/></svg><span>Inspect</span></button>
      <button data-m="comment" title="Comment (C)"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg><span>Comment</span><i class="rv-n" hidden></i></button>
    </div>
    <div class="rv-hl" hidden><b></b></div><div class="rv-sel" hidden><b></b></div><div class="rv-meas"></div>
    <aside class="rv-panel" hidden><header><b class="rv-ttl">Inspect</b><button class="rv-x" aria-label="Close">×</button></header><div class="rv-body"></div></aside>
    <div class="rv-pins"></div>
    <form class="rv-pop" hidden><div class="rv-pop-h"><b>New comment</b><span class="rv-where"></span></div>
      <textarea name="c" rows="4" placeholder="What should change here?" required></textarea>
      <div class="rv-row"><input name="n" placeholder="Your name" autocomplete="name" required><input name="e" type="email" placeholder="Email (optional)" autocomplete="email"></div>
      <div class="rv-row rv-act"><button type="button" class="rv-cancel">Cancel</button><button type="submit" class="rv-post">Post comment</button></div>
      <small class="rv-msg"></small></form>
    <div class="rv-toast" hidden></div>`;
  document.body.appendChild(ui);
  const bar = $('.rv-bar', ui), hl = $('.rv-hl', ui), sel = $('.rv-sel', ui), meas = $('.rv-meas', ui), panel = $('.rv-panel', ui), body = $('.rv-body', ui), pins = $('.rv-pins', ui), pop = $('.rv-pop', ui), toastEl = $('.rv-toast', ui);
  let mode = 'move', hover = null, picked = null, draft = null;
  const toast = m => { toastEl.textContent = m; toastEl.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.hidden = true, 2200); };
  const copy = (txt, what) => { (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast(`Copied ${what}`)).catch(() => { const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); toast(`Copied ${what}`); }); };

  function setMode(m) {
    mode = m; document.body.dataset.rv = m;
    bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
    hl.hidden = true; meas.innerHTML = '';
    if (m !== 'inspect') { picked = null; sel.hidden = true; if (m === 'move') panel.hidden = true; }
    if (m === 'comment') showList(); else if (!picked) panel.hidden = true;
    if (m !== 'comment') closePop();
  }
  bar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
  $('.rv-x', ui).onclick = () => { panel.hidden = true; picked = null; sel.hidden = true; meas.innerHTML = ''; };
  document.addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input,textarea')) { if (e.key === 'Escape') closePop(); return; }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'v' || k === 'escape') setMode('move'); else if (k === 'i') setMode('inspect'); else if (k === 'c') setMode('comment');
  });

  // ---------- geometry ----------
  const box = el => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, r }; };
  const place = (o, b) => { o.style.cssText = `left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px`; o.hidden = false; };
  const r1 = n => Math.round(n * 10) / 10;

  // pick the most useful layer under the pointer: skip invisible wrappers
  const targetAt = el => { if (!el || !screenOf(el) || el.closest('.rv')) return null; if (el.closest('svg')) return el.closest('svg'); return el; };

  // ---------- inspect: hover + measure ----------
  document.addEventListener('mousemove', e => {
    if (mode !== 'inspect') return;
    const t = targetAt(e.target);
    if (!t) { hl.hidden = true; meas.innerHTML = ''; return; }
    if (t === hover && !hl.hidden) return;
    hover = t; const b = box(t); place(hl, b); hl.querySelector('b').textContent = `${Math.round(b.w)} × ${Math.round(b.h)}`;
    meas.innerHTML = picked && picked !== t && screenOf(picked) === screenOf(t) ? measure(box(picked), b) : '';
  }, { passive: true });

  function measure(a, b) {
    const out = [], line = (x, y, w, h, v, lx, ly) => out.push(`<i class="rv-ln" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></i><em class="rv-lb" style="left:${lx}px;top:${ly}px">${Math.round(v)}</em>`);
    const ax2 = a.x + a.w, ay2 = a.y + a.h, bx2 = b.x + b.w, by2 = b.y + b.h;
    const inside = b.x <= a.x && b.y <= a.y && bx2 >= ax2 && by2 >= ay2; // selected sits inside hovered: show 4 insets
    const cx = Math.max(a.x, b.x) + (Math.min(ax2, bx2) - Math.max(a.x, b.x)) / 2, cy = Math.max(a.y, b.y) + (Math.min(ay2, by2) - Math.max(a.y, b.y)) / 2;
    if (inside) {
      const mx = a.x + a.w / 2, my = a.y + a.h / 2;
      line(mx, b.y, 1, a.y - b.y, a.y - b.y, mx + 4, b.y + (a.y - b.y) / 2 - 9);
      line(mx, ay2, 1, by2 - ay2, by2 - ay2, mx + 4, ay2 + (by2 - ay2) / 2 - 9);
      line(b.x, my, a.x - b.x, 1, a.x - b.x, b.x + (a.x - b.x) / 2 - 12, my + 4);
      line(ax2, my, bx2 - ax2, 1, bx2 - ax2, ax2 + (bx2 - ax2) / 2 - 12, my + 4);
    } else {
      const ox = Math.min(ax2, bx2) > Math.max(a.x, b.x) ? cx : a.x + a.w / 2, oy = Math.min(ay2, by2) > Math.max(a.y, b.y) ? cy : a.y + a.h / 2;
      if (by2 <= a.y) line(ox, by2, 1, a.y - by2, a.y - by2, ox + 4, by2 + (a.y - by2) / 2 - 9);
      if (b.y >= ay2) line(ox, ay2, 1, b.y - ay2, b.y - ay2, ox + 4, ay2 + (b.y - ay2) / 2 - 9);
      if (bx2 <= a.x) line(bx2, oy, a.x - bx2, 1, a.x - bx2, bx2 + (a.x - bx2) / 2 - 12, oy + 4);
      if (b.x >= ax2) line(ax2, oy, b.x - ax2, 1, b.x - ax2, ax2 + (b.x - ax2) / 2 - 12, oy + 4);
    }
    return out.join('');
  }

  // ---------- inspect: details panel ----------
  const hex = c => {
    const m = String(c).match(/rgba?\(([^)]+)\)/); if (!m) return null;
    const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    if (a === 0) return null;
    const h = '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
    return a < 1 ? `${h} · ${Math.round(a * 100)}%` : h;
  };
  const sw = (c, label) => { const h = hex(c); if (!h) return ''; return `<button class="rv-sw" data-copy="${h.split(' ')[0]}" data-what="${h.split(' ')[0]}"><span style="background:${c}"></span><b>${h}</b>${label ? `<em>${label}</em>` : ''}</button>`; };
  const row = (k, v) => v === '' || v == null ? '' : `<div class="rv-kv"><span>${k}</span><b>${v}</b></div>`;
  const px = v => { const n = parseFloat(v); return isNaN(n) || n === 0 ? '' : r1(n) + ''; };
  const sides = (cs, p) => { const v = ['Top', 'Right', 'Bottom', 'Left'].map(s => Math.round(parseFloat(cs[p + s]) || 0)); return v.every(x => !x) ? '' : (v.every(x => x === v[0]) ? v[0] : v.join(' ')); };
  const directText = el => [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
  const layerName = el => {
    if (el.tagName === 'svg') { const c = [...el.classList].find(c => c.startsWith('ph-')); return c ? c.slice(3) + ' (icon)' : 'Vector'; }
    if (el.tagName === 'IMG') return 'Image';
    if (/INPUT|TEXTAREA/.test(el.tagName)) return el.tagName === 'TEXTAREA' ? 'Text area' : 'Text field';
    const t = directText(el); if (t) return t.length > 34 ? t.slice(0, 32) + '…' : t;
    return (el.className && typeof el.className === 'string' ? el.className.split(' ')[0] : el.tagName.toLowerCase()) || 'Layer';
  };

  function inspect(el) {
    picked = el; const b = box(el), scr = box(screenOf(el)), cs = getComputedStyle(el), f = frameOf(el);
    place(sel, b); sel.querySelector('b').textContent = `${Math.round(b.w)} × ${Math.round(b.h)}`;
    const isSvg = el.tagName === 'svg', isImg = el.tagName === 'IMG', isField = /INPUT|TEXTAREA/.test(el.tagName);
    const txt = isField ? (el.value || el.placeholder || '') : directText(el);
    const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '');
    let h = `<div class="rv-crumb">${esc(f ? f.dataset.name : '')}</div><div class="rv-name">${esc(layerName(el))}</div>`;
    h += `<section><h4>Layout</h4><div class="rv-grid">${row('W', r1(b.w))}${row('H', r1(b.h))}${row('X', r1(b.x - scr.x))}${row('Y', r1(b.y - scr.y))}</div>
      ${row('Radius', cs.borderRadius !== '0px' ? cs.borderRadius.replace(/px/g, '') : '')}${row('Padding', sides(cs, 'padding'))}${row('Margin', sides(cs, 'margin'))}
      ${/flex|grid/.test(cs.display) ? row('Auto layout', `${cs.display.includes('grid') ? 'Grid' : (cs.flexDirection.startsWith('column') ? 'Vertical' : 'Horizontal')}${px(cs.gap) ? ' · gap ' + px(cs.gap) : ''}`) : ''}
      ${row('Opacity', cs.opacity !== '1' ? Math.round(cs.opacity * 100) + '%' : '')}</section>`;
    if (txt && !isSvg) h += `<section><h4>Typography</h4><div class="rv-type" style="font-family:${esc(cs.fontFamily)};font-weight:${cs.fontWeight}">Ag</div>
      ${row('Font', esc(fam))}${row('Weight', cs.fontWeight)}${row('Size', r1(parseFloat(cs.fontSize)))}${row('Line height', cs.lineHeight === 'normal' ? 'Auto' : r1(parseFloat(cs.lineHeight)))}
      ${row('Letter spacing', cs.letterSpacing === 'normal' ? '' : cs.letterSpacing)}${row('Align', cs.textAlign === 'start' ? '' : cs.textAlign)}
      ${sw(cs.color, 'Text')}<div class="rv-txt" data-copy="${esc(txt)}" data-what="text">${esc(txt)}</div></section>`;
    const fills = [sw(cs.backgroundColor, 'Fill'), cs.backgroundImage && cs.backgroundImage !== 'none' && !cs.backgroundImage.startsWith('url') ? `<div class="rv-grad" style="background:${cs.backgroundImage}"></div><code class="rv-code1">${esc(cs.backgroundImage)}</code>` : ''].join('');
    if (fills) h += `<section><h4>Fill</h4>${fills}</section>`;
    const bw = parseFloat(cs.borderTopWidth) || parseFloat(cs.borderLeftWidth) || parseFloat(cs.borderBottomWidth);
    if (bw && hex(cs.borderTopColor || cs.borderBottomColor)) h += `<section><h4>Stroke</h4>${sw(cs.borderTopWidth !== '0px' ? cs.borderTopColor : cs.borderBottomColor, bw + ' px')}</section>`;
    if (cs.boxShadow && cs.boxShadow !== 'none') h += `<section><h4>Effects</h4><code class="rv-code1">${esc(cs.boxShadow)}</code></section>`;
    if (isSvg) {
      const name = ([...el.classList].find(c => c.startsWith('ph-')) || '').slice(3);
      h += `<section><h4>Icon</h4>${row('Set', name ? 'Phosphor' : 'Custom vector')}${name ? row('Name', name) : ''}${row('Size', `${Math.round(b.w)} × ${Math.round(b.h)}`)}
        ${sw(cs.color, 'currentColor')}${sw(cs.fill && cs.fill.startsWith('rgb') ? cs.fill : '', 'Fill')}
        <div class="rv-icon">${el.outerHTML}</div><div class="rv-btns"><button data-svg>Copy SVG</button><button data-dl>Download SVG</button></div></section>`;
    }
    if (isImg) h += `<section><h4>Image</h4>${row('Source', esc(el.getAttribute('src')))}${row('Natural', `${el.naturalWidth} × ${el.naturalHeight}`)}<div class="rv-btns"><a href="${esc(el.src)}" download>Download</a></div></section>`;
    const css = [`width: ${r1(b.w)}px;`, `height: ${r1(b.h)}px;`, cs.borderRadius !== '0px' && `border-radius: ${cs.borderRadius};`, sides(cs, 'padding') && `padding: ${cs.padding};`,
      hex(cs.backgroundColor) && `background: ${hex(cs.backgroundColor).split(' ')[0]};`, txt && !isSvg && `font: ${cs.fontWeight} ${cs.fontSize}/${cs.lineHeight} ${fam};`,
      txt && !isSvg && `color: ${hex(cs.color) ? hex(cs.color).split(' ')[0] : cs.color};`, txt && cs.letterSpacing !== 'normal' && `letter-spacing: ${cs.letterSpacing};`,
      cs.boxShadow !== 'none' && `box-shadow: ${cs.boxShadow};`].filter(Boolean).join('\n');
    h += `<section><h4>CSS</h4><pre class="rv-css">${esc(css)}</pre><div class="rv-btns"><button data-copy="${esc(css)}" data-what="CSS">Copy CSS</button><button data-up>Select parent</button></div></section>`;
    $('.rv-ttl', ui).textContent = 'Inspect'; body.innerHTML = h; panel.hidden = false;
    const s = body.querySelector('[data-svg]'); if (s) s.onclick = () => copy(el.outerHTML, 'SVG');
    const d = body.querySelector('[data-dl]'); if (d) d.onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([el.outerHTML.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')], { type: 'image/svg+xml' })); a.download = (layerName(el).replace(/ \(icon\)/, '') || 'icon') + '.svg'; a.click(); };
    body.querySelector('[data-up]').onclick = () => { const p = el.parentElement; if (p && screenOf(p) && !p.classList.contains('bd-ph')) inspect(p); };
  }
  panel.addEventListener('click', e => { const c = e.target.closest('[data-copy]'); if (c) copy(c.dataset.copy, c.dataset.what || ''); });

  // ---------- clicks ----------
  document.addEventListener('click', e => {
    if (e.target.closest('.rv')) return;
    if (mode === 'inspect') { const t = targetAt(e.target); e.preventDefault(); e.stopPropagation(); if (t) inspect(t); return; }
    if (mode === 'comment') { const f = frameOf(e.target); e.preventDefault(); e.stopPropagation(); if (f && screenOf(e.target)) openPop(e, f); return; }
  }, true);
  ['mousedown', 'focusin'].forEach(ev => document.addEventListener(ev, e => { if (mode !== 'move' && screenOf(e.target) && !e.target.closest('.rv')) { e.preventDefault(); if (ev === 'focusin') e.target.blur(); } }, true));

  // ---------- comments ----------
  function openPop(e, f) {
    const s = box(screenOf(e.target)), x = e.pageX - s.x, y = e.pageY - s.y, t = targetAt(e.target);
    draft = { frame: f.dataset.name, id: f.id, x: Math.round(x), y: Math.round(y), layer: t ? layerName(t) : '' };
    pop.hidden = false; pop.querySelector('.rv-where').textContent = `${draft.frame}${draft.layer ? ' · ' + draft.layer : ''}`;
    const pw = 320, left = Math.min(e.pageX + 14, scrollX + innerWidth - pw - 16), top = Math.min(e.pageY - 10, scrollY + innerHeight - 290);
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
    pop.n.value = localStorage.getItem('fs-review-name') || ''; pop.e.value = localStorage.getItem('fs-review-email') || '';
    pop.querySelector('.rv-msg').textContent = ''; pop.c.value = ''; setTimeout(() => pop.c.focus(), 0);
    pins.querySelector('.rv-pin.draft')?.remove();
    const p = document.createElement('i'); p.className = 'rv-pin draft'; p.style.left = e.pageX + 'px'; p.style.top = e.pageY + 'px'; pins.appendChild(p);
  }
  function closePop() { pop.hidden = true; draft = null; pins.querySelector('.rv-pin.draft')?.remove(); }
  pop.querySelector('.rv-cancel').onclick = closePop;
  pop.addEventListener('submit', async e => {
    e.preventDefault(); if (!draft) return;
    const msg = pop.querySelector('.rv-msg'), btn = pop.querySelector('.rv-post');
    const c = { ...draft, text: pop.c.value.trim(), name: pop.n.value.trim(), email: pop.e.value.trim(), at: new Date().toISOString() };
    if (!c.text || !c.name) return;
    try { localStorage.setItem('fs-review-name', c.name); localStorage.setItem('fs-review-email', c.email); } catch (er) {}
    btn.disabled = true; btn.textContent = 'Sending…'; msg.textContent = '';
    const link = location.href.split('#')[0] + '#' + c.id;
    const payload = { _subject: `Farabi Social · comment on ${c.frame}`, _template: 'table', _captcha: 'false',
      Screen: c.frame, Layer: c.layer || '-', Position: `x ${c.x}, y ${c.y} (on the 390 × 844 screen)`, Comment: c.text, From: c.name, Email: c.email || '-',
      Link: link, Page: document.title, Time: new Date().toLocaleString() };
    if (c.email) payload._replyto = c.email;
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === 'false' || j.success === false) throw new Error(j.message || 'Not sent');
      const all = store.get(); all.push(c); store.set(all); closePop(); drawPins(); showList(); toast('Comment sent');
    } catch (er) { msg.textContent = 'Could not send. Check your connection and try again.'; }
    btn.disabled = false; btn.textContent = 'Post comment';
  });

  function drawPins() {
    pins.querySelectorAll('.rv-pin:not(.draft)').forEach(p => p.remove());
    const all = store.get(), n = bar.querySelector('.rv-n'); n.hidden = !all.length; n.textContent = all.length;
    all.forEach((c, i) => {
      const f = document.getElementById(c.id); if (!f) return; const s = box(f.querySelector('.bd-ph'));
      const p = document.createElement('button'); p.className = 'rv-pin'; p.textContent = i + 1; p.style.left = s.x + c.x + 'px'; p.style.top = s.y + c.y + 'px';
      p.title = `${c.name}: ${c.text}`; p.onclick = ev => { ev.stopPropagation(); f.scrollIntoView({ block: 'center', behavior: 'smooth' }); showList(i); };
      pins.appendChild(p);
    });
  }
  function showList(hi = -1) {
    const all = store.get();
    $('.rv-ttl', ui).textContent = 'Comments';
    body.innerHTML = `<p class="rv-help">Click anywhere on a screen to leave a comment. It is emailed to the design owner.</p>` + (all.length ? all.map((c, i) => `<div class="rv-cm ${i === hi ? 'hi' : ''}" data-go="${c.id}"><i>${i + 1}</i><div><b>${esc(c.name)}</b> <span>${esc(c.frame)}${c.layer ? ' · ' + esc(c.layer) : ''}</span><p>${esc(c.text)}</p><small>${new Date(c.at).toLocaleString()}</small></div></div>`).join('') + `<p class="rv-help small">Only comments sent from this browser are listed here.</p>` : '<p class="rv-help small">No comments from this browser yet.</p>');
    panel.hidden = false;
    body.querySelectorAll('[data-go]').forEach(d => d.onclick = () => document.getElementById(d.dataset.go).scrollIntoView({ block: 'center', behavior: 'smooth' }));
  }
  addEventListener('resize', () => { drawPins(); if (picked) place(sel, box(picked)); });
  window.addEventListener('load', drawPins); setTimeout(drawPins, 600);
  if (location.hash) setTimeout(() => { const f = document.getElementById(location.hash.slice(1)); if (f) { f.scrollIntoView({ block: 'center' }); f.classList.add('rv-flash'); } }, 300);
  setMode('move');
})();
