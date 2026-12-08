/* Farabi Social v1.28: Dark theme (first step).
   A switch in Settings (the profile screen, opened from your avatar). For now dark applies only to
   the bottom tab bar on every screen and to the profile screen itself; sheets stay light.
   The choice is remembered on this phone. Load after app16.js and before app5.js. */
(() => {
  const E = window.EXTRA; if (!E || !E.settings) return;
  const KEY = 'farabi-theme';
  const read = () => { try { return localStorage.getItem(KEY) === 'dark'; } catch (e) { return false; } };
  const write = v => { try { localStorage.setItem(KEY, v ? 'dark' : 'light'); } catch (e) {} };
  const T = s => (window.I18N ? I18N.t(s) : s);
  let dark = read(), lastBars = null;
  const apply = () => {
    document.body.classList.toggle('dk17-tb', dark);
    const scr = document.querySelector('#scr');
    if (scr) scr.classList.toggle('dk17', dark && (!!scr.querySelector(':scope > .scroll > .pf7') || !!scr.querySelector(':scope > .tb5')));
    // Android app (v1.32 APK and later): match the phone's status bar and navigation bar to the screen
    const isDark = !!(scr && scr.classList.contains('dk17'));
    if (isDark !== lastBars) { lastBars = isDark; try { if (window.Native && typeof window.Native.setBars === 'function') window.Native.setBars(isDark); } catch (e) {} }
  };
  window.THEME17 = { get dark() { return dark; }, set(v) { dark = !!v; write(dark); apply(); } };

  const row = () => `<div class="g7"><div class="r7 dk17-row"><span class="ic7 dk17-ic" aria-hidden="true">${ph(dark ? 'moon' : 'sun', 19)}</span>
      <div class="r7-m"><b id="dk17-l">${T('Dark theme')}</b><small id="dk17-d">${T('Main tabs and this screen, for now')}</small></div>
      <button type="button" class="toggle dk17-sw ${dark ? 'on' : ''}" role="switch" aria-checked="${dark}" aria-labelledby="dk17-l" aria-describedby="dk17-d" data-dk17><i></i></button></div></div>`;
  const base = E.settings.fn, baseInit = E.settings.init;
  E.settings.d = (E.settings.d || '') + ' Appearance has a Dark theme switch (the five main tabs and this screen, for now).';
  E.settings.fn = () => {
    const h = base();
    const mark = '<div class="gl7">App</div>';
    const grp = `<div class="gl7">${T('Appearance')}</div>${row()}`;
    return h.includes(mark) ? h.replace(mark, grp + mark) : h.replace('<div class="gf7 c7">', grp + '<div class="gf7 c7">');
  };
  E.settings.init = (scr, signal) => {
    if (baseInit) baseInit(scr, signal);
    apply();
    scr.addEventListener('click', e => {
      const sw = e.target.closest('[data-dk17]') || (e.target.closest('.dk17-row') && scr.querySelector('[data-dk17]'));
      if (!sw) return;
      e.stopPropagation();
      window.THEME17.set(!dark);
      sw.classList.toggle('on', dark); sw.setAttribute('aria-checked', String(dark));
      const ic = scr.querySelector('.dk17-ic'); if (ic) ic.innerHTML = ph(dark ? 'moon' : 'sun', 19);
      const live = scr.querySelector('#dk17-live'); if (live) live.textContent = T(dark ? 'Dark theme on' : 'Dark theme off');
    }, { signal, capture: true });
    if (!scr.querySelector('#dk17-live')) { const l = document.createElement('div'); l.id = 'dk17-live'; l.className = 'sr17'; l.setAttribute('aria-live', 'polite'); scr.appendChild(l); }
  };
  // #scr's content and classes are replaced on every navigation, so re-apply after each one
  const hook = () => { const scr = document.querySelector('#scr'); if (!scr || scr.dataset.dk17o) return; scr.dataset.dk17o = 1; new MutationObserver(apply).observe(scr, { childList: true }); apply(); };
  document.addEventListener('DOMContentLoaded', hook); window.addEventListener('load', hook); setTimeout(hook, 0);
  apply();
})();
