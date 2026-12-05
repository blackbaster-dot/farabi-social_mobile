/* Full-screen app (APK / phone browser).
   Two-layer navigation: push/pop slide, tab crossfade, iOS card sheets, overlay action sheet.
   The URL hash mirrors the current screen, so the Android Back button walks back through history. */
(() => {
  const { SCREENS } = window.CALM;
  const byId = Object.fromEntries(SCREENS.map(s => [s.id, s]));
  const ROOTS = new Set(window.CALM.ROOTS || ['inbox', 'contacts', 'campaigns', 'automations', 'insights', 'login', 'inbox-empty']);
  window.addEventListener('social-lang', () => location.reload());
  const sheetCache = {};
  const isSheet = id => (sheetCache[id] ??= byId[id].fn().includes('sheet-bg'));
  const OVERLAY = 'chat-actions';
  const SLOW = 440, MID = 320;
  const app = document.getElementById('app');
  // Android shell passes the status bar height (?sb=24) and exposes Native.setLight(dark icons?)
  const sb = new URLSearchParams(location.search).get('sb'); if (sb) document.documentElement.style.setProperty('--sb', sb + 'px');
  const statusIcons = el => { try { window.Native && window.Native.setLight(!!el.querySelector('.h-hdr-w')); } catch (e) {} };

  let base = null;   // { id, el } — the normal screen
  let top = null;    // { id, el } — a sheet sitting on top of base
  const stack = [];  // mirrors history entries we created
  let busy = false;
  let pending = null;

  const make = (id, cls = '') => {
    const el = document.createElement('div');
    el.className = `screen ${cls}`;
    el.dataset.id = id;
    el.innerHTML = byId[id].fn();
    setTimeout(() => statusIcons(el), 0);
    el.querySelectorAll('.thread').forEach(t => requestAnimationFrame(() => { t.scrollTop = t.scrollHeight; }));
    return el;
  };
  const after = (ms, fn) => setTimeout(fn, ms);
  const clean = el => el.classList.remove('in-push', 'out-push', 'in-pop', 'out-pop', 'in-up', 'out-down', 'in-fade', 'in-soft-r', 'in-soft-l');
  const stagger = el => {
    el.classList.add('entry');
    let i = 0;
    el.querySelectorAll('.lt-wrap, .searchbar, .seg, .chips, .list > *, .login > *').forEach(n => { if (i < 14) n.style.setProperty('--i', i++); });
    after(900, () => el.classList.remove('entry'));
  };

  function show(id, dir) {
    if (!byId[id]) id = 'inbox';
    const cur = top ? top.id : base && base.id;
    if (cur === id) return;
    busy = true;

    // first paint
    if (!base) {
      base = { id, el: make(id) };
      app.appendChild(base.el);
      stagger(base.el);
      busy = false; return;
    }

    // overlay action sheet over the chat
    if (id === OVERLAY && base.id === 'chat' && !top) {
      const el = make(id); app.appendChild(el);
      const old = base.el; base = { id, el }; after(20, () => old.remove());
      busy = false; return;
    }
    if (base.id === OVERLAY && !top) {
      base.el.classList.add('closing');
      return after(MID - 40, () => { const old = base.el; base = { id, el: make(id) }; app.appendChild(base.el); old.remove(); busy = false; });
    }

    // into a sheet
    if (isSheet(id)) {
      if (!top) {                        // open: card slides up, the screen underneath recedes
        const el = make(id, 'is-sheet in-up');
        app.appendChild(el);
        base.el.classList.add('under');
        top = { id, el };
        return after(SLOW, () => { clean(el); busy = false; });
      }
      const el = make(id, `is-sheet ${dir === 'back' ? 'in-soft-l' : 'in-soft-r'}`);   // moving within the sheet
      app.appendChild(el); top.el.remove(); top = { id, el };
      return after(MID, () => { clean(el); busy = false; });
    }

    // out of a sheet to a normal screen
    if (top) {
      const sheetEl = top.el; top = null;
      sheetEl.classList.add('out-down');
      if (base.id !== id) { const old = base.el; base = { id, el: make(id, 'under') }; app.insertBefore(base.el, sheetEl); old.remove(); }
      const b = base.el;
      requestAnimationFrame(() => requestAnimationFrame(() => { b.classList.add('unders'); b.classList.remove('under'); }));
      return after(MID, () => { sheetEl.remove(); b.classList.remove('unders'); busy = false; });
    }

    // normal screen to normal screen
    const old = base.el;
    const tabSwitch = ROOTS.has(id) && ROOTS.has(base.id);
    let el;
    if (tabSwitch) {
      el = make(id, 'in-fade'); app.appendChild(el);
      if (base.id === 'login') stagger(el);
      base = { id, el };
      return after(170, () => { old.remove(); clean(el); busy = false; });
    }
    if (dir === 'back') { el = make(id, 'in-pop'); app.insertBefore(el, old); old.classList.add('out-pop'); }
    else { el = make(id, 'in-push'); app.appendChild(el); old.classList.add('out-push'); }
    base = { id, el };
    after(SLOW, () => { old.remove(); clean(el); busy = false; });
  }

  // navigation + history
  function nav(id) {
    if (!byId[id] || busy) return;
    const cur = stack[stack.length - 1];
    if (id === cur) return;
    // leaving a sheet back to the screen under it: rewind history instead of adding to it
    if (top && !isSheet(id) && base && id === base.id) {
      let n = 0; for (let i = stack.length - 1; i >= 0 && isSheet(stack[i]); i--) n++;
      if (n) { stack.length -= n; pending = 'back'; history.go(-n); return; }
    }
    // a back button pointing at the previous screen is a real Back
    if (stack[stack.length - 2] === id) { stack.pop(); pending = 'back'; history.back(); return; }
    // the action sheet closes back to its chat
    if (cur === OVERLAY && id === 'chat' && stack[stack.length - 2] === 'chat') { stack.pop(); pending = 'back'; history.back(); return; }
    // tab switches and sign-in replace the entry, so Back from a tab leaves the app
    if ((ROOTS.has(id) && ROOTS.has(cur)) || cur === 'login' || id === 'login') {
      stack[stack.length - 1] = id; history.replaceState(null, '', '#' + id); show(id, 'fwd'); return;
    }
    stack.push(id); history.pushState(null, '', '#' + id); show(id, 'fwd');
  }
  window.addEventListener('popstate', () => {
    const id = location.hash.slice(1) || 'login';
    if (pending === 'back') { pending = null; show(id, 'back'); return; }
    if (stack[stack.length - 2] === id) { stack.pop(); show(id, 'back'); }
    else { stack.push(id); show(id, 'fwd'); }
  });

  CALM_UI.wire(app, nav);
  const start = byId[location.hash.slice(1)] ? location.hash.slice(1) : 'login';
  history.replaceState(null, '', '#' + start);
  stack.push(start);
  show(start);
})();
