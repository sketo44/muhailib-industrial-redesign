// Demo RFQ flow. Everything stays in the browser: no fetch, no form action.
// Product + quantity selection is shared with the site-wide quote list (localStorage);
// the rest of the form is kept in sessionStorage so Back / refresh never lose data.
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
  const errBox = document.querySelector('[data-err-summary]');
  const KEY = 'mgc-demo-rfq';
  const FIELDS = ['date', 'pump', 'city', 'ptype', 'plant', 'details', 'name', 'company', 'phone', 'email', 'via', 'consent'];
  let current = 0;
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fmt = new Intl.NumberFormat('en-US');

  // ---------- session persistence ----------
  const value = (n) => { const el = F(n); if (!el) return ''; if (el.type === 'checkbox') return el.checked; return el.value; };
  const save = () => {
    const data = { step: current };
    for (const n of FIELDS) data[n] = value(n);
    try { sessionStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage blocked */ }
  };
  const load = () => { try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; } };
  const setVal = (n, v) => {
    const el = F(n);
    if (!el || v == null) return;
    if (el.type === 'checkbox') el.checked = Boolean(v);
    else if (el instanceof RadioNodeList || el.length) { for (const r of el) r.checked = r.value === v; }
    else el.value = v;
  };

  // ---------- product selection (synced with the quote list) ----------
  const params = new URLSearchParams(location.search);
  if (params.get('p') && D.products[params.get('p')]) quote.add(params.get('p'));
  const syncChecks = () => { const sel = new Set(quote.get()); form.querySelectorAll('input[name=products]').forEach((i) => (i.checked = sel.has(i.value))); };
  syncChecks();
  form.querySelectorAll('input[name=products]').forEach((i) => i.addEventListener('change', () => { i.checked ? quote.add(i.value) : quote.remove(i.value); setErr('products', ''); }));
  let linesKey = '';
  quote.subscribe(() => { syncChecks(); if (current === 1 && selected().join('|') !== linesKey) renderLines(); });
  const selected = () => quote.get().filter((s) => D.products[s]);

  const setErr = (name, msg) => {
    const el = form.querySelector(`[data-err="${name}"]`);
    if (el) el.textContent = msg || '';
    const field = F(name);
    const node = field && (field.closest ? field : field[0]);
    node?.closest?.('.field')?.toggleAttribute('data-invalid', Boolean(msg));
    if (field?.setAttribute) { field.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (el) { el.id ||= `err-${name}`; field.setAttribute('aria-describedby', el.id); } }
  };

  function renderLines() {
    linesKey = selected().join('|');
    linesBox.innerHTML = '';
    for (const slug of selected()) {
      const p = D.products[slug];
      const row = document.createElement('div');
      row.className = 'rfq-line';
      const id = `q-${slug}`;
      if (p.u === 'service') {
        row.innerHTML = `<span class="name">${esc(p.n)}</span><span class="dim" style="font-size:var(--fs-small)">${esc(S.service)}</span><button type="button" class="q-del" data-remove="${slug}" aria-label="✕ ${esc(p.n)}">✕</button>`;
      } else {
        let q = quote.qty(slug);
        if (q == null) { q = p.def; quote.setQty(slug, q); }
        row.innerHTML = `<span class="name" id="${id}-l">${esc(p.n)}</span>
          <div class="odo" data-min="0" data-max="${p.max}" data-step="${p.step}" data-value="${q}">
            <button type="button" data-d="-1" aria-label="−"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9"/></svg></button>
            <div class="odo__reels" role="spinbutton" tabindex="0" aria-labelledby="${id}-l" aria-valuemin="0" aria-valuemax="${p.max}"></div>
            <span class="odo__unit">${esc(p.ul)}</span>
            <button type="button" data-d="1" aria-label="+"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9M8 3.5v9"/></svg></button>
          </div>
          <div class="flex" style="gap:6px"><label class="sr-only" for="${id}-x">${esc(p.n)} (${esc(p.ul)})</label><input class="qty-exact" id="${id}-x" type="number" min="0" max="${p.max}" step="1" inputmode="numeric" value="${q}"><button type="button" class="q-del" data-remove="${slug}" aria-label="✕ ${esc(p.n)}">✕</button></div>`;
        const exact = row.querySelector('.qty-exact');
        const odo = odometer(row.querySelector('.odo'), (v) => { exact.value = v; quote.setQty(slug, v); });
        exact.addEventListener('change', () => { const v = Math.max(0, Math.min(p.max, Math.round(Number(exact.value) || 0))); exact.value = v; odo.set(v); quote.setQty(slug, v); });
      }
      linesBox.append(row);
    }
    if (!selected().length) { const p = document.createElement('p'); p.className = 'note'; p.textContent = S.pickOne; linesBox.append(p); }
  }
  linesBox.addEventListener('click', (e) => { const b = e.target.closest('[data-remove]'); if (b) quote.remove(b.dataset.remove); });

  // ---------- plants by region (no distance claim) ----------
  function renderPlants(keep) {
    const city = D.cities[F('city').value];
    plantsBox.innerHTML = '';
    if (!city) return;
    const list = city.r ? D.plants.filter((p) => p.r === city.r) : [];
    const mk = (val, text, sub) => {
      const l = document.createElement('label');
      l.className = 'choice';
      l.innerHTML = `<input type="radio" name="plant" value="${val}"><span>${esc(text)}${sub ? `<small>${esc(sub)}</small>` : ''}</span>`;
      return l;
    };
    const head = document.createElement('p');
    head.className = list.length ? 'mono-label' : 'note';
    head.style.gridColumn = '1 / -1';
    head.textContent = list.length ? S.regionPlants.replace('{r}', list[0].rn) : S.noPlant;
    plantsBox.append(head, mk('sales', S.salesDecide, ''));
    list.forEach((p) => plantsBox.append(mk(p.slug, p.n, p.rn)));
    setVal('plant', keep && [...plantsBox.querySelectorAll('input')].some((i) => i.value === keep) ? keep : 'sales');
    if (!reduce) gsap.from(plantsBox.children, { opacity: 0, y: 8, stagger: 0.035, duration: 0.35 });
  }
  F('city').addEventListener('change', () => { renderPlants(); setErr('city', ''); save(); });
  const chars = form.querySelector('[data-chars]');
  F('details').addEventListener('input', () => (chars.textContent = F('details').value.length));

  // ---------- validation ----------
  function validate(i) {
    const errs = [];
    const need = (name, cond, msg = S.required) => { setErr(name, cond ? '' : msg); if (!cond) errs.push([name, msg]); };
    if (i === 0 || i === 1) { const ok = selected().length > 0; form.querySelector('[data-err="products"]').textContent = ok ? '' : S.pickOne; if (!ok) errs.push(['products', S.pickOne]); }
    if (i === 2) { need('city', F('city').value); need('ptype', F('ptype').value); need('details', F('details').value.trim().length >= 5); }
    if (i === 3) {
      need('name', F('name').value.trim().length >= 2);
      need('company', F('company').value.trim().length >= 2);
      const phone = F('phone').value.replace(/[\s-]/g, '');
      need('phone', /^(05\d{8}|\+?9665\d{8})$/.test(phone), phone ? S.phone : S.required);
      need('email', !F('email').value || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(F('email').value), S.email);
      need('consent', F('consent').checked, S.consent);
    }
    if (errs.length) {
      errBox.hidden = false;
      errBox.innerHTML = `<b>${esc(S.errSummary)}</b><ul>${errs.map(([n, m]) => `<li><a href="#" data-focus="${n}">${esc(S.labels[n] || n)}: ${esc(m)}</a></li>`).join('')}</ul>`;
      errBox.focus();
      if (!reduce) gsap.fromTo(errBox, { x: -6 }, { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' });
    } else errBox.hidden = true;
    return !errs.length;
  }
  errBox.addEventListener('click', (e) => {
    const a = e.target.closest('[data-focus]');
    if (!a) return;
    e.preventDefault();
    const el = a.dataset.focus === 'products' ? form.querySelector('input[name=products]') : F(a.dataset.focus);
    (el?.focus ? el : el?.[0])?.focus();
  });
  form.addEventListener('input', (e) => { if (e.target.name && form.querySelector(`[data-err="${e.target.name}"]`)?.textContent) setErr(e.target.name, ''); save(); });
  form.addEventListener('change', save);

  // ---------- summary ----------
  function summary() {
    const dl = form.querySelector('[data-summary]');
    const prod = selected().map((s) => { const p = D.products[s]; return p.u === 'service' ? `${esc(p.n)} — <span class="dim">${esc(S.service)}</span>` : `${esc(p.n)} — <b class="ltr">${fmt.format(quote.qty(s) ?? 0)} ${esc(p.ul)}</b>`; }).join('<br>');
    const plantVal = form.querySelector('input[name=plant]:checked')?.value;
    const plant = plantVal && plantVal !== 'sales' ? D.plants.find((p) => p.slug === plantVal)?.n : S.salesDecide;
    const city = D.cities[F('city').value];
    const regionName = city?.r ? D.plants.find((p) => p.r === city.r)?.rn : '';
    const label = (i) => document.querySelectorAll('.steps-nav .t')[i].textContent;
    const pump = form.querySelector('input[name=pump]:checked')?.value === 'yes';
    const rows = [
      [label(0), prod, 0],
      [label(1), `${esc(F('date').value || S.none)} · ${pump ? S.yes : S.no}`, 1],
      [label(2), `${esc(city?.n || '')}${regionName ? ` (${esc(regionName)})` : ''} · ${esc(D.apps[F('ptype').value] || '')}<br>${esc(plant)}<br><span class="dim">${esc(F('details').value)}</span>`, 2],
      [label(3), `${esc(F('name').value)} · ${esc(F('company').value)}<br><span class="ltr">${esc(F('phone').value)}</span>${F('email').value ? ' · <span class="ltr">' + esc(F('email').value) + '</span>' : ''}`, 3],
    ];
    dl.innerHTML = rows.map(([k, v, i]) => `<div><dt>${k}<br><button type="button" class="link-line" data-goto="${i}" style="background:none;border:0;padding:0;font-size:12px">${S.edit}</button></dt><dd>${v}</dd></div>`).join('');
  }

  // ---------- navigation ----------
  function go(i, { focus = true, animate = true } = {}) {
    current = i;
    steps.forEach((s, j) => (s.hidden = j !== i));
    nav.forEach((n, j) => { n.dataset.state = j < i ? 'done' : j === i ? 'current' : 'todo'; j === i ? n.setAttribute('aria-current', 'step') : n.removeAttribute('aria-current'); });
    prevBtn.hidden = i === 0;
    nextBtn.hidden = i === steps.length - 1;
    progress.textContent = `${i + 1} / ${steps.length}`;
    errBox.hidden = true;
    if (i === 1) renderLines();
    if (i === 4) summary();
    if (animate && !reduce) gsap.fromTo(steps[i], { opacity: 0, x: (document.dir === 'rtl' ? -1 : 1) * 20 }, { opacity: 1, x: 0, duration: 0.45, ease: 'expo.out' });
    if (focus) { const h = steps[i].querySelector('h2'); h?.setAttribute('tabindex', '-1'); h?.focus({ preventScroll: true }); }
    const top = form.getBoundingClientRect().top + scrollY - 140;
    if (focus && scrollY > top) scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    save();
  }
  nextBtn.addEventListener('click', () => { if (validate(current)) go(current + 1); });
  prevBtn.addEventListener('click', () => go(current - 1));
  form.addEventListener('click', (e) => { const g = e.target.closest('[data-goto]'); if (g) go(Number(g.dataset.goto)); });
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && !['checkbox', 'radio', 'number'].includes(e.target.type) && current < 4) { e.preventDefault(); nextBtn.click(); } });

  // ---------- submit (hold to confirm) ----------
  holdToConfirm(form.querySelector('[data-hold]'), {
    hint: document.getElementById('hold-hint'),
    tooShort: S.keepHolding,
    onDone() {
      if (![0, 2, 3].every((i) => validate(i))) return;
      const ref = 'DEMO-' + Math.random().toString(36).slice(2, 7).toUpperCase();
      success.querySelector('[data-ref]').textContent = ref;
      try { sessionStorage.removeItem(KEY); } catch { /* ignore */ }
      setTimeout(() => {
        form.hidden = true;
        document.querySelector('.steps-nav').hidden = true;
        document.querySelector('.demo-flag').hidden = true;
        success.hidden = false;
        success.focus();
        if (!reduce) gsap.from(success.children, { opacity: 0, y: 16, stagger: 0.07, duration: 0.55, ease: 'expo.out' });
        window.mgcToast?.(`<b dir="ltr">${ref}</b>`);
      }, 450);
    },
  });
  success.querySelector('[data-print]').addEventListener('click', () => { form.hidden = false; steps.forEach((s, j) => (s.hidden = j !== 4)); window.print(); form.hidden = true; });
  success.querySelector('[data-restart]').addEventListener('click', () => { quote.clear(); location.href = location.pathname; });

  // ---------- restore ----------
  const saved = load();
  const prePlant = params.get('plant');
  if (saved) {
    for (const n of FIELDS) if (n !== 'plant') setVal(n, saved[n]);
    if (F('city').value) renderPlants(saved.plant);
    chars.textContent = F('details').value.length;
  }
  if (prePlant) {
    const plant = D.plants.find((p) => p.slug === prePlant);
    const city = plant && Object.entries(D.cities).find(([, c]) => c.r === plant.r);
    if (city) { F('city').value = city[0]; renderPlants(prePlant); }
  }
  const startStep = saved && Number.isInteger(saved.step) ? Math.min(saved.step, selected().length ? 4 : 0) : 0;
  go(startStep, { focus: false, animate: false });
  if (saved && startStep > 0) window.mgcToast?.(esc(S.restored), 2600);
  form.dataset.ready = '1';
}
