/* Localhost showcase: screen list + phone + notes */
(() => {
  const { SCREENS, TABS } = window.CALM;
  const byId = Object.fromEntries(SCREENS.map((s, i) => [s.id, i]));
  let cur = 0;
  const tabIcon = { 'Sign in': 'lock', Home: 'home2', Inbox: 'chats', Contacts: 'users', Campaigns: 'mega', Automations: 'spark', Insights: 'chart', Settings: 'gear', Profile: 'user' };
  const root = document.getElementById('calm');

  function render(i) {
    cur = i;
    const s = SCREENS[i];
    const groups = [...new Set(SCREENS.map(x => x.tab))];
    root.innerHTML = `
      <aside class="calm-nav">
        <div class="tabmap">
          <div class="tm-label">Tab bar</div>
          <div class="tm-row">${TABS.map(t => `<span>${ic(t[1], 16)}${t[2]}</span>`).join('')}</div>
          <div class="tm-label">Settings</div>
          <div class="tm-row"><span>${ic('user', 16)}${window.CALM.PHONE === 'hr' ? 'Profile tab (like Farabi HR)' : 'Avatar, top left of each tab, opens a sheet'}</span></div>
          <div class="tm-count">${SCREENS.length} screens</div>
        </div>
        ${groups.map(g => `
          <div class="cn-group">
            <div class="cn-h">${ic(tabIcon[g] || 'list', 15, 2)} ${g}</div>
            ${SCREENS.map((x, j) => x.tab === g ? `<button class="cn-item ${j === i ? 'on' : ''}" data-i="${j}">${x.t}</button>` : '').join('')}
          </div>`).join('')}
      </aside>
      <div class="calm-stage">
        <button class="nav-arrow" data-step="-1">${ic('back', 22, 2.2)}</button>
        <div class="phone ${window.CALM.PHONE || 'dir-a'} big-phone"><div class="island"></div><div class="screen" id="scr">${s.fn()}</div></div>
        <button class="nav-arrow" data-step="1">${ic('chev', 22, 2.2)}</button>
      </div>
      <aside class="calm-notes">
        <span class="cn-k">${s.tab} · ${String(i + 1).padStart(2, '0')} / ${SCREENS.length}</span>
        <h2>${s.t}</h2>
        <p>${s.d}</p>
        ${s.b && s.b.length ? `<div class="cn-sub">Patterns used</div><ul>${s.b.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
      </aside>`;
    root.querySelectorAll('#scr .thread').forEach(t => { t.scrollTop = t.scrollHeight; });
    const on = root.querySelector('.cn-item.on'); if (on) on.scrollIntoView({ block: 'nearest' });
    history.replaceState(null, '', '#' + s.id);
  }

  root.addEventListener('click', e => {
    const n = e.target.closest('[data-i]'); if (n) return render(+n.dataset.i);
    const st = e.target.closest('[data-step]'); if (st) return render((cur + +st.dataset.step + SCREENS.length) % SCREENS.length);
  });
  CALM_UI.wire(root, id => { if (byId[id] !== undefined) render(byId[id]); });
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); render((cur + 1) % SCREENS.length); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); render((cur + SCREENS.length - 1) % SCREENS.length); }
  });
  const h = location.hash.slice(1);
  render(byId[h] !== undefined ? byId[h] : (byId[window.CALM.START] ?? 0));
  window.addEventListener('social-lang', () => render(cur));
})();
