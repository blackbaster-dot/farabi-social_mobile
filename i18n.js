/* Farabi Social v1.0: Arabic interface. Translates every screen, sheet and toast as it appears
   (dictionary in ar-dict.js) and switches the phone to right-to-left. Load before app5.js. */
window.I18N = (() => {
  const D = window.AR || {}, RULES = window.AR_RULES || [], MON = window.AR_MONTHS || {};
  let lang = 'en'; try { lang = localStorage.getItem('fs-lang') || 'en'; } catch (e) {}
  try { const q = new URLSearchParams(location.search).get('lang'); if (q === 'ar' || q === 'en') lang = q; } catch (e) {}
  const norm = s => String(s).replace(/\s+/g, ' ').trim();
  const TOK = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|Sun|Mon|Tue|Wed|Thu|Fri|Sat|pm|am|by)\b/g;
  const DATE = /^[\d\s:,.·–\-\/]*(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|Sun|Mon|Tue|Wed|Thu|Fri|Sat|pm|am)\b[\d\s:,.·–\-\/]*)+$/;
  const t = s => {
    if (s == null) return s; const k = norm(s); if (!k || !/[A-Za-z]/.test(k)) return s;
    if (Object.prototype.hasOwnProperty.call(D, k)) return D[k];
    for (const [re, fn] of RULES) { const m = k.match(re); if (m) { const r = fn(m, t); if (r != null && r !== k) return r; } }
    if (DATE.test(k)) return k.replace(TOK, w => MON[w] || D[w] || w);
    if (k.includes(' · ')) { const parts = k.split(' · '), tr = parts.map(p => t(p)); if (tr.some((x, i) => x !== parts[i])) return tr.join(' · '); }
    if (/^· /.test(k)) { const b = k.slice(2), x = t(b); if (x !== b) return '· ' + x; }
    if (/ ·$/.test(k)) { const b = k.slice(0, -2), x = t(b); if (x !== b) return x + ' ·'; }
    return s;
  };
  const SKIP = 'textarea, script, style, code, .tx, [data-noi18n], .lab-nav, .lab-notes, .page-head';
  const inPhone = el => !!(el.closest && el.closest('.screen'));
  const trNode = n => { const v = n.nodeValue; if (!v || !/[A-Za-z]/.test(v)) return; const r = t(v); if (r !== v && typeof r === 'string') { const lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0]; n.nodeValue = lead + r + trail; } };
  const ATTRS = ['placeholder', 'aria-label', 'title'];
  const walk = root => {
    if (lang !== 'ar' || !root) return;
    if (root.nodeType === 3) { const p = root.parentElement; if (p && inPhone(p) && !p.closest(SKIP)) trNode(root); return; }
    if (root.nodeType !== 1 || !inPhone(root) && !root.querySelector('.screen') || root.closest(SKIP)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentElement && n.parentElement.closest(SKIP)) || !inPhone(n.parentElement) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const list = []; let n; while ((n = w.nextNode())) list.push(n); list.forEach(trNode);
    [root, ...root.querySelectorAll('[placeholder],[aria-label],[title]')].forEach(el => { if (!inPhone(el)) return; ATTRS.forEach(a => { const v = el.getAttribute(a); if (v && /[A-Za-z]/.test(v)) { const r = t(v); if (r !== v) el.setAttribute(a, r); } }); });
  };
  const obs = new MutationObserver(ms => { if (lang !== 'ar') return; ms.forEach(m => m.addedNodes.forEach(walk)); });
  const apply = () => {
    document.body.classList.toggle('ar', lang === 'ar'); document.documentElement.lang = lang;
    if (window.ST7) ST7.flang = lang;
    walk(document.getElementById('lab5'));
  };
  const host = document.getElementById('lab5') || document.body;
  obs.observe(host, { childList: true, subtree: true });
  apply();
  return {
    get lang() { return lang; }, t: s => (lang === 'ar' ? t(s) : s),
    set(l) { lang = l; try { localStorage.setItem('fs-lang', l); } catch (e) {} apply(); if (window.SHEET) SHEET.drop(); if (window.APP) APP.replace(location.hash.slice(1) || 'login'); if (window.APP_TOAST) setTimeout(() => APP_TOAST(l === 'ar' ? 'تم التبديل إلى العربية' : 'Switched to English'), 350); },
  };
})();
