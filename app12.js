/* Farabi Social v1.9: Reset password flow (replaces the old Forgot password sheet).
   Sign in › Forgot password? › Enter email › 6-digit code › New password › Done. Any email and code work in the prototype.
   Load after app9.js and before app5.js. */
(() => {
  const E = window.EXTRA;
  const T = s => (window.I18N ? I18N.t(s) : s);
  const toast = m => window.APP_TOAST && APP_TOAST(T(m));
  const R = window.RP12 = window.RP12 || { email: '' };
  const mask = e => { const [u, d] = String(e).split('@'); if (!d) return e; return (u.length <= 2 ? u[0] + '•' : u[0] + '•'.repeat(Math.min(4, u.length - 2)) + u.slice(-1)) + '@' + d; };
  const steps = n => `<div class="rp12-steps" aria-label="Step ${n} of 3">${[1, 2, 3].map(i => `<i class="${i < n ? 'done' : i === n ? 'on' : ''}"></i>`).join('')}</div>`;
  const top = n => `<div class="lg9-bar rp12-bar"><button class="rp12-back" data-back aria-label="Back">${ph('caret-left', 22)}</button>${n ? steps(n) : ''}<span class="rp12-sp"></span></div>`;
  const eye = () => `<button type="button" class="lf9-eye" data-eye12 aria-label="Show password">${ph('eye', 19)}</button>`;
  const busy = (btn, ms, fn) => { if (btn.classList.contains('loading')) return; btn.classList.add('loading'); setTimeout(() => { btn.classList.remove('loading'); fn(); }, ms); };
  const shake = (form, el, err, msg) => { err.textContent = T(msg); if (el) { el.closest('.lf9') && el.closest('.lf9').classList.add('bad'); el.focus(); } form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); };
  const eyes = (scr, signal) => scr.addEventListener('click', e => { const b = e.target.closest('[data-eye12]'); if (!b) return; const i = b.parentElement.querySelector('input'), show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.innerHTML = ph(show ? 'eye-slash' : 'eye', 19); }, { signal });

  // ---------- 1. Email ----------
  E.reset = { t: 'Reset password', g: 'Start', p: 'login', d: 'Step 1 of 3. Enter the clinic email and get a 6-digit code.',
    fn: () => `${statusBar()}
      <div class="scroll lg9 rp12">
        ${top(1)}
        <div class="lg9-head"><span class="rp12-ic">${ph('lock-simple', 26)}</span><h1>Reset password</h1><p>Enter the email you sign in with. We’ll send you a 6-digit code.</p></div>
        <form class="lg9-form" novalidate>
          <label class="lf9" data-f="email"><span class="lf9-l">Email</span><span class="lf9-box"><input type="email" autocomplete="username" inputmode="email" dir="ltr" placeholder="name@farabiclinics.com"></span></label>
          <p class="lg9-err" role="alert"></p>
          <button class="lg9-go" type="submit"><span class="t">Send code</span><i class="sp"></i></button>
        </form>
        <div class="lg9-foot"><p>Remembered it? <button data-back>Back to sign in</button></p><small>Can’t get in at all? Ask your admin to reset your account.</small></div>
      </div><div class="home-ind"></div>`,
    init: (scr, signal) => {
      const f = scr.querySelector('form'), em = f.querySelector('input'), err = f.querySelector('.lg9-err');
      em.value = R.email || ((document.querySelector('[data-f=email] input') || {}).value || '');
      em.addEventListener('input', () => { em.closest('.lf9').classList.remove('bad'); err.textContent = ''; }, { signal });
      f.addEventListener('submit', e => { e.preventDefault();
        const v = em.value.trim();
        if (!/^\S+@\S+\.\S+$/.test(v)) return shake(f, em, err, v ? 'That email doesn’t look right. Use your clinic email.' : 'Enter your email.');
        R.email = v; busy(f.querySelector('.lg9-go'), 700, () => APP.open('resetcode'));
      }, { signal });
    } };

  // ---------- 2. Code ----------
  E.resetcode = { t: 'Enter code', g: 'Start', p: 'reset', d: 'Step 2 of 3. Six boxes that move on as you type, accept a pasted code, and a resend timer.',
    fn: () => `${statusBar()}
      <div class="scroll lg9 rp12">
        ${top(2)}
        <div class="lg9-head"><span class="rp12-ic">${ph('envelope-simple', 26)}</span><h1>Check your email</h1><p>We sent a 6-digit code to <b dir="ltr" class="rp12-em">${mask(R.email || 'sara@farabiclinics.com')}</b></p></div>
        <form class="lg9-form" novalidate>
          <div class="otp12" dir="ltr">${[0, 1, 2, 3, 4, 5].map(i => `<input inputmode="numeric" autocomplete="${i ? 'off' : 'one-time-code'}" maxlength="1" aria-label="Digit ${i + 1}">`).join('')}</div>
          <p class="lg9-err" role="alert"></p>
          <button class="lg9-go" type="submit" disabled><span class="t">Verify</span><i class="sp"></i></button>
          <div class="rp12-rs"><span data-rs></span></div>
        </form>
        <div class="lg9-foot"><p>Wrong email? <button data-back>Change it</button></p><small>Check your spam folder if it doesn’t arrive in a minute.</small></div>
      </div><div class="home-ind"></div>`,
    init: (scr, signal) => {
      const f = scr.querySelector('form'), box = [...f.querySelectorAll('.otp12 input')], go = f.querySelector('.lg9-go'), err = f.querySelector('.lg9-err'), rs = f.querySelector('[data-rs]');
      const code = () => box.map(b => b.value).join('');
      const upd = () => { box.forEach(b => b.classList.toggle('fill', !!b.value)); go.disabled = code().length < 6; err.textContent = ''; f.querySelector('.otp12').classList.remove('bad'); };
      const fillFrom = (i, s) => { const d = s.replace(/\D/g, '').slice(0, 6 - i).split(''); d.forEach((c, k) => box[i + k].value = c); const n = Math.min(5, i + d.length); box[n].focus(); upd(); if (code().length === 6) f.requestSubmit(); };
      box.forEach((b, i) => {
        b.addEventListener('input', () => { const v = b.value.replace(/\D/g, ''); if (v.length > 1) return fillFrom(i, v); b.value = v; if (v && i < 5) box[i + 1].focus(); upd(); if (code().length === 6) f.requestSubmit(); }, { signal });
        b.addEventListener('keydown', e => { if (e.key === 'Backspace' && !b.value && i > 0) { box[i - 1].value = ''; box[i - 1].focus(); upd(); e.preventDefault(); } if (e.key === 'ArrowLeft' && i > 0) box[i - 1].focus(); if (e.key === 'ArrowRight' && i < 5) box[i + 1].focus(); }, { signal });
        b.addEventListener('paste', e => { e.preventDefault(); fillFrom(i, (e.clipboardData || window.clipboardData).getData('text')); }, { signal });
        b.addEventListener('focus', () => b.select(), { signal });
      });
      let left = 30, tm = null;
      const tick = () => { if (left > 0) { rs.innerHTML = `${T('Resend code in')} <b>0:${String(left).padStart(2, '0')}</b>`; left--; } else { rs.innerHTML = `<button type="button" data-resend>${T('Resend code')}</button>`; clearInterval(tm); } };
      const start = () => { left = 30; clearInterval(tm); tick(); tm = setInterval(tick, 1000); };
      start(); signal.addEventListener('abort', () => clearInterval(tm));
      scr.addEventListener('click', e => { if (e.target.closest('[data-resend]')) { box.forEach(b => b.value = ''); upd(); box[0].focus(); start(); toast('New code sent'); } }, { signal });
      f.addEventListener('submit', e => { e.preventDefault();
        if (code().length < 6) { f.querySelector('.otp12').classList.add('bad'); return shake(f, null, err, 'Enter all 6 digits.'); }
        busy(go, 650, () => APP.open('resetnew'));
      }, { signal });
      setTimeout(() => box[0].focus(), 350);
    } };

  // ---------- 3. New password ----------
  const RULES = [['len', 'At least 8 characters', v => v.length >= 8], ['case', 'Upper and lowercase letters', v => /[a-z]/.test(v) && /[A-Z]/.test(v)], ['num', 'At least one number', v => /\d/.test(v)]];
  E.resetnew = { t: 'New password', g: 'Start', p: 'resetcode', d: 'Step 3 of 3. New password and confirm, with show/hide, a strength bar and a checklist that ticks as you type.',
    fn: () => `${statusBar()}
      <div class="scroll lg9 rp12">
        ${top(3)}
        <div class="lg9-head"><span class="rp12-ic">${ph('password', 26)}</span><h1>Create a new password</h1><p>Use something you haven’t used before for your clinic account.</p></div>
        <form class="lg9-form" novalidate>
          <label class="lf9" data-f="pw1"><span class="lf9-l">New password</span><span class="lf9-box"><input type="password" autocomplete="new-password" dir="ltr" placeholder="Enter a new password">${eye()}</span></label>
          <div class="rp12-str" data-str><i></i><i></i><i></i><i></i><span data-strl></span></div>
          <label class="lf9" data-f="pw2"><span class="lf9-l">Confirm password</span><span class="lf9-box"><input type="password" autocomplete="new-password" dir="ltr" placeholder="Type it again">${eye()}</span></label>
          <ul class="rp12-rules">${RULES.map(([k, t]) => `<li data-r="${k}"><i>${ph('check', 12)}</i>${t}</li>`).join('')}<li data-r="match"><i>${ph('check', 12)}</i>Passwords match</li></ul>
          <p class="lg9-err" role="alert"></p>
          <button class="lg9-go" type="submit" disabled><span class="t">Update password</span><i class="sp"></i></button>
        </form>
        <div style="height:24px"></div>
      </div><div class="home-ind"></div>`,
    init: (scr, signal) => {
      const f = scr.querySelector('form'), a = f.querySelector('[data-f=pw1] input'), b = f.querySelector('[data-f=pw2] input'), go = f.querySelector('.lg9-go'), err = f.querySelector('.lg9-err'), st = f.querySelector('[data-str]');
      const check = () => {
        const v = a.value, ok = RULES.map(([k, , fn]) => { const y = fn(v); f.querySelector(`[data-r=${k}]`).classList.toggle('ok', y); return y; });
        const m = !!b.value && v === b.value; f.querySelector('[data-r=match]').classList.toggle('ok', m);
        const score = !v ? 0 : ok.filter(Boolean).length + (v.length >= 12 ? 1 : 0);
        st.dataset.s = score; f.querySelector('[data-strl]').textContent = T(['', 'Weak', 'Fair', 'Good', 'Strong'][score] || '');
        go.disabled = !(ok.every(Boolean) && m); err.textContent = '';
        [a, b].forEach(i => i.closest('.lf9').classList.remove('bad'));
      };
      [a, b].forEach(i => i.addEventListener('input', check, { signal }));
      eyes(scr, signal);
      f.addEventListener('submit', e => { e.preventDefault(); check();
        if (go.disabled) return shake(f, a.value === b.value ? a : b, err, a.value === b.value ? 'Your password needs all the items below.' : 'The passwords don’t match.');
        busy(go, 800, () => APP.replace('resetdone'));
      }, { signal });
      setTimeout(() => a.focus(), 350);
    } };

  // ---------- 4. Done ----------
  E.resetdone = { t: 'Password updated', g: 'Start', p: 'login', d: 'Success: a check draws itself, then one button back to Sign in with the email filled in.',
    fn: () => `${statusBar()}
      <div class="scroll lg9 rp12 rp12-done">
        <div class="rp12-ok"><svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="44"/><path d="M30 49l12 12 25-26"/></svg></div>
        <div class="lg9-head"><h1>Password updated</h1><p>You can now sign in with your new password.</p></div>
        <div class="lg9-form"><button class="lg9-go" type="button" data-signin12><span class="t">Back to sign in</span></button></div>
      </div><div class="home-ind"></div>`,
    init: (scr, signal) => {
      scr.addEventListener('click', e => { if (!e.target.closest('[data-signin12]')) return;
        APP.root('login'); setTimeout(() => { const i = document.querySelector('#scr [data-f=email] input'); if (i && R.email) i.value = R.email; const p = document.querySelector('#scr [data-f=pw] input'); if (p) p.focus(); }, 60);
        toast('Sign in with your new password');
      }, { signal });
    } };

  const O = window.ORDER7; if (O) { const i = O.indexOf('login'); O.splice(i + 1, 0, 'reset', 'resetcode', 'resetnew', 'resetdone'); }
  Object.assign(window.PARENT7 || {}, { reset: 'login', resetcode: 'reset', resetnew: 'resetcode', resetdone: 'login' });
})();
