// Generic demo form validation (contact, careers). Never submits anywhere.
const ar = document.documentElement.lang === 'ar';
const msg = {
  req: ar ? 'هذا الحقل مطلوب.' : 'This field is required.',
  phone: ar ? 'أدخل رقم جوال سعودي صحيح مثل 05xxxxxxxx.' : 'Enter a valid Saudi mobile such as 05xxxxxxxx.',
  email: ar ? 'صيغة البريد الإلكتروني غير صحيحة.' : 'Email format is not valid.',
  short: ar ? 'النص قصير جدًا.' : 'Text is too short.',
};
for (const form of document.querySelectorAll('[data-demo-form]')) {
  const check = (el) => {
    const v = el.value.trim();
    let m = '';
    if (el.required && !v) m = msg.req;
    else if (v && el.dataset.saudiPhone !== undefined && !/^(05\d{8}|\+?9665\d{8})$/.test(v.replace(/[\s-]/g, ''))) m = msg.phone;
    else if (v && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = msg.email;
    else if (v && el.minLength > 0 && v.length < el.minLength) m = msg.short;
    const f = el.closest('.field');
    f?.toggleAttribute('data-invalid', Boolean(m));
    el.setAttribute('aria-invalid', m ? 'true' : 'false');
    const err = f?.querySelector('.err');
    if (err) { err.textContent = m; if (!err.id) err.id = el.id + '-err'; el.setAttribute('aria-describedby', err.id); }
    return !m;
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const els = [...form.querySelectorAll('input, select, textarea')];
    const bad = els.filter((el) => !check(el));
    const ok = form.querySelector('[data-ok]');
    if (bad.length) { ok.hidden = true; bad[0].focus(); return; }
    ok.hidden = false;
    window.mgcToast?.(ok.textContent);
    form.reset();
  });
  form.addEventListener('input', (e) => { if (e.target.closest('.field')?.hasAttribute('data-invalid')) check(e.target); });
}
