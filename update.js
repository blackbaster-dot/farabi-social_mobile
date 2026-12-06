/* In-app updates: when the app comes back to the screen (or every 10 minutes), check version.js on the live site.
   If a newer version is there, show a small "Update available" card; Update reloads the app with the new design.
   A quick cold start always loads the newest version anyway, because the APK opens the live site. */
(() => {
  const here = (window.APP_VERSION || {}).code || 0;
  if (location.protocol === 'file:' || /[?&]offline=1/.test(location.search) || /board\.html|figma-all/.test(location.pathname)) return;
  let shown = false, last = 0, hiddenAt = 0;
  const ar = () => window.I18N && I18N.lang === 'ar';
  async function check() {
    if (shown || Date.now() - last < 15000) return; last = Date.now();
    try {
      const r = await fetch('version.js?ts=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return;
      const t = await r.text(), code = +((t.match(/code:\s*(\d+)/) || [])[1] || 0);
      if (code > here) show((t.match(/name:\s*'([^']+)'/) || [])[1] || '', (t.match(/notes:\s*'([^']*)'/) || [])[1] || '');
    } catch (e) {}
  }
  function reload() {
    const u = new URL(location.href); u.searchParams.set('v', Date.now()); location.replace(u.toString());
  }
  function show(name, notes) {
    shown = true;
    const host = document.querySelector('#scr') ? document.querySelector('#scr').parentElement : document.body;
    const scr = document.querySelector('#scr');
    const el = document.createElement('div'); el.className = 'up9' + (ar() ? ' ar' : '');
    if (scr) el.style.cssText = `top:${scr.offsetTop}px;left:${scr.offsetLeft}px;width:${scr.offsetWidth}px;height:${scr.offsetHeight}px;border-radius:${getComputedStyle(scr).borderRadius}`;
    const A = ar();
    el.innerHTML = `<div class="up9-card" role="dialog" aria-modal="true">
      <span class="up9-ic">${window.ph ? ph('arrows-clockwise', 22) : '↻'}</span>
      <h3>${A ? 'تحديث جديد متاح' : 'Update available'}</h3>
      <p>${A ? `الإصدار ${name} جاهز. سيُعاد تحميل التطبيق بالتصميم الجديد.` : `Version ${name} is ready. The app reloads with the new design.`}</p>
      ${notes && !A ? `<small>${notes}</small>` : ''}
      <button class="up9-go">${A ? 'حدّث الآن' : 'Update now'}</button>
      <button class="up9-later">${A ? 'لاحقاً' : 'Later'}</button></div>`;
    host.appendChild(el);
    el.querySelector('.up9-go').onclick = () => { el.querySelector('.up9-go').classList.add('busy9'); setTimeout(reload, 250); };
    el.querySelector('.up9-later').onclick = () => { el.classList.add('out'); setTimeout(() => { el.remove(); shown = false; last = Date.now() + 30 * 60000; }, 260); };
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    check();
  });
  window.addEventListener('focus', check);
  setTimeout(check, 4000);
  setInterval(check, 10 * 60000);
  window.APP_UPDATE = { check, show };
})();
