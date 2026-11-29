// Demo RFQ flow. Everything stays in the browser: no fetch, no form action, no storage of contact data.
import { gsap } from 'gsap';
import { quote } from './store.js';
import { odometer, holdToConfirm } from './uim.js';

const form = document.querySelector('[data-rfq]');
if (form) {
  const D = JSON.parse(document.getElementById('rfq-data').textContent);
  const S = D.s;
  const F = (n) => form.elements.namedItem(n);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const steps = [...form.querySelectorAll('[data-step]')];
  const nav = [...document.querySelectorAll('.steps-nav li')];
  const prevBtn = form.querySelector('[data-prev]');
  const nextBtn = form.querySelector('[data-next]');
  const progress = form.querySelector('[data-progress]');
  const linesBox = form.querySelector('[data-lines]');
  const plantsBox = form.querySelector('[data-plants]');
  const success = document.querySelector('[data-success]');
  const qty = {}; // slug -> number
  let current = 0;

  // Preselect from quote list and URL (?p=slug, ?plant=slug)
  const params = new URLSearchParams(location.search);
  const pre = new Set([...quote.get(), ...(params.get('p') ? [params.get('p')] : [])]);
  form.querySelectorAll('input[name=products]').forEach((i) => (i.checked = pre.has(i.value)));
  const prePlant = params.get('plant');
  if (prePlant) {
    const plant = D.plants.find((p) => p.slug === prePlant);
    const city = plant && Object.entries(D.cities).find(([, c]) => c.r === plant.r);
    if (city) { F('city').value = city[0]; renderPlants(); const r = form.querySelector(`input[name=plant][value="${prePlant}"]`); if (r) r.checked = true; }
  }

  const selected = () => [...form.querySelectorAll('input[name=products]:checked')].map((i) => i.value);
  const setErr = (name, msg) => {
    const el = form.querySelector(`[data-err="${name}"]`);
    if (el) el.textContent = msg || '';
    const field = F(name);
    const f = (field?.closest ? field : field?.[0])?.closest?.('.field');
    if (f) f.toggleAttribute('data-invalid', Boolean(msg));
    if (field && field.setAttribute) field.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };

  function renderLines() {
    const keep = selected();
    linesBox.innerHTML = '';
    for (const slug of keep) {
      const p = D.products[slug];
      if (qty[slug] == null) qty[slug] = p.def;
      const row = document.createElement('div');
      row.className = 'rfq-line';
      const id = `q-${slug}`;
      row.innerHTML = `<span class="name" id="${id}-l">${p.n}</span>
        <div class="odo" data-min="0" data-max="${p.max}" data-step="${p.step}" data-value="${qty[slug]}">
          <button type="button" data-d="-1" aria-label="−"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9"/></svg></button>
          <div class="odo__reels" role="spinbutton" tabindex="0" aria-labelledby="${id}-l" aria-valuemin="0" aria-valuemax="${p.max}"></div>
          <span class="odo__unit">${p.ul}</span>
          <button type="button" data-d="1" aria-label="+"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9M8 3.5v9"/></svg></button>
        </div>
        <label class="sr-only" for="${id}-x">${p.n}</label><input class="qty-exact" id="${id}-x" type="number" min="0" max="${p.max}" step="1" inputmode="numeric" value="${qty[slug]}">`;
      linesBox.append(row);
      const exact = row.querySelector('.qty-exact');
      const odo = odometer(row.querySelector('.odo'), (v) => { qty[slug] = v; exact.value = v; });
      exact.addEventListener('change', () => { const v = Math.max(0, Math.min(p.max, Math.round(Number(exact.value) || 0))); qty[slug] = v; odo.set(v); exact.value = v; });
    }
  }

  function renderPlants() {
    const city = D.cities[F('city').value];
    plantsBox.innerHTML = '';
    if (!city) return;
    const list = city.r ? D.plants.filter((p) => p.r === city.r) : [];
    const mk = (value, text, sub, checked) => {
      const l = document.createElement('label');
      l.className = 'choice';
      l.innerHTML = `<input type="radio" name="plant" value="${value}" ${checked ? 'checked' : ''}><span>${text}${sub ? `<small>${sub}</small>` : ''}</span>`;
      return l;
    };
    if (!list.length) { const p = document.createElement('p'); p.className = 'note'; p.textContent = S.noPlant; plantsBox.append(p); }
    plantsBox.append(mk('sales', S.salesDecide, '', !list.length));
    list.forEach((p, i) => plantsBox.append(mk(p.slug, p.n, i === 0 ? `${S.suggested} · ${p.rn}` : p.rn, i === 0)));
    if (!reduce) gsap.from(plantsBox.children, { opacity: 0, y: 10, stagger: 0.04, duration: 0.4 });
  }
  F('city').addEventListener('change', () => { renderPlants(); setErr('city', ''); });
  const chars = form.querySelector('[data-chars]');
  F('details').addEventListener('input', () => (chars.textContent = F('details').value.length));

  function validate(i) {
    let ok = true;
    const need = (name, cond, msg = S.required) => { const bad = !cond; setErr(name, bad ? msg : ''); if (bad && ok) { ok = false; (F(name)?.focus ? F(name) : null)?.focus(); } };
    if (i === 0) { const n = selected().length; form.querySelector('[data-err="products"]').textContent = n ? '' : S.pickOne; ok = n > 0; if (!ok) form.querySelector('input[name=products]').focus(); }
    if (i === 2) { need('city', F('city').value); need('ptype', F('ptype').value); need('details', F('details').value.trim().length >= 5); }
    if (i === 3) {
      need('name', F('name').value.trim().length >= 2);
      need('company', F('company').value.trim().length >= 2);
      const phone = F('phone').value.replace(/[\s-]/g, '');
      need('phone', /^(05\d{8}|\+?9665\d{8})$/.test(phone), phone ? S.phone : S.required);
      need('email', !F('email').value || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(F('email').value), S.email);
      need('consent', F('consent').checked, S.consent);
    }
    return ok;
  }
  form.addEventListener('input', (e) => { if (e.target.name && form.querySelector(`[data-err="${e.target.name}"]`)?.textContent) setErr(e.target.name, ''); });

  function summary() {
    const dl = form.querySelector('[data-summary]');
    const rows = [];
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const prod = selected().map((s) => `${esc(D.products[s].n)} — <b class="ltr">${new Intl.NumberFormat('en-US').format(qty[s] ?? 0)} ${esc(D.products[s].ul)}</b>`).join('<br>');
    const plantVal = form.querySelector('input[name=plant]:checked')?.value;
    const plant = plantVal && plantVal !== 'sales' ? D.plants.find((p) => p.slug === plantVal)?.n : S.salesDecide;
    const label = (i) => document.querySelectorAll('.steps-nav .t')[i].textContent;
    rows.push([label(0), prod, 0]);
    rows.push([label(1), `${F('date').value || S.none} · ${F('pump').value === 'yes' ? '🚚 ' + S.yes : S.no}`, 1]);
    rows.push([label(2), `${esc(D.cities[F('city').value]?.n || '')} · ${esc(D.apps[F('ptype').value] || '')}<br>${esc(plant)}<br><span class="dim">${esc(F('details').value)}</span>`, 2]);
    rows.push([label(3), `${esc(F('name').value)} · ${esc(F('company').value)}<br><span class="ltr">${esc(F('phone').value)}</span>${F('email').value ? ' · <span class="ltr">' + esc(F('email').value) + '</span>' : ''}`, 3]);
    dl.innerHTML = rows.map(([k, v, i]) => `<div><dt>${k}<br><button type="button" class="link-line" data-goto="${i}" style="background:none;border:0;padding:0;font-size:12px">${S.edit}</button></dt><dd>${v}</dd></div>`).join('');
  }

  function go(i, focus = true) {
    const from = steps[current];
    current = i;
    steps.forEach((s, j) => (s.hidden = j !== i));
    nav.forEach((n, j) => { n.dataset.state = j < i ? 'done' : j === i ? 'current' : 'todo'; j === i ? n.setAttribute('aria-current', 'step') : n.removeAttribute('aria-current'); });
    prevBtn.hidden = i === 0;
    nextBtn.hidden = i === steps.length - 1;
    progress.textContent = `${i + 1} / ${steps.length}`;
    if (i === 1) renderLines();
    if (i === 4) summary();
    if (!reduce) gsap.fromTo(steps[i], { opacity: 0, x: (document.dir === 'rtl' ? -1 : 1) * 24 }, { opacity: 1, x: 0, duration: 0.5, ease: 'expo.out' });
    if (focus) { steps[i].querySelector('h2')?.setAttribute('tabindex', '-1'); steps[i].querySelector('h2')?.focus(); }
    const top = form.getBoundingClientRect().top + scrollY - 120;
    if (from !== steps[i] && scrollY > top) scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  }
  nextBtn.addEventListener('click', () => { if (validate(current)) go(current + 1); });
  prevBtn.addEventListener('click', () => go(current - 1));
  form.addEventListener('click', (e) => { const g = e.target.closest('[data-goto]'); if (g) go(Number(g.dataset.goto)); });
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox' && e.target.type !== 'radio') { e.preventDefault(); nextBtn.click(); } });

  holdToConfirm(form.querySelector('[data-hold]'), {
    hint: document.getElementById('hold-hint'),
    tooShort: S.keepHolding,
    onDone() {
      const ref = 'DEMO-' + Math.random().toString(36).slice(2, 7).toUpperCase();
      success.querySelector('[data-ref]').textContent = ref;
      setTimeout(() => {
        form.hidden = true;
        document.querySelector('.steps-nav').hidden = true;
        success.hidden = false;
        success.focus();
        if (!reduce) gsap.from(success.children, { opacity: 0, y: 20, stagger: 0.08, duration: 0.6, ease: 'expo.out' });
        window.mgcToast?.(`<b dir="ltr">${ref}</b>`);
      }, 500);
    },
  });
  success.querySelector('[data-print]').addEventListener('click', () => { form.hidden = false; steps.forEach((s, j) => (s.hidden = j !== 4)); window.print(); form.hidden = true; });
  success.querySelector('[data-restart]').addEventListener('click', () => location.reload());

  go(0, false);
}
