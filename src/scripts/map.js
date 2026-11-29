// Interactive Kingdom map: hover info, click-to-focus regions with animated viewBox,
// expandable plant cards, wheel / button zoom, drag pan, two-finger pinch, keyboard access.
// No map service and no "nearest plant" geo-claim: plants are listed by administrative region.
import { gsap } from 'gsap';

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 999px)');
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

for (const atlas of document.querySelectorAll('[data-atlas]')) init(atlas);

function init(atlas) {
  const svg = atlas.querySelector('[data-svg]');
  const stage = atlas.querySelector('[data-stage]');
  const tip = atlas.querySelector('[data-tip]');
  const panel = atlas.querySelector('[data-panel]');
  const full = svg.viewBox.baseVal;
  const FULL = { x: full.x, y: full.y, w: full.width, h: full.height };
  const vb = { ...FULL };
  const pins = $$('[data-pin]', svg);
  const labels = $$('.label', svg);
  const hq = svg.querySelector('[data-hq] rect');
  const R = { core: 5, pulse: 5, hit: 14 };
  let selected = 'overview';

  const zoomed = () => vb.w < FULL.w * 0.98;
  const paint = () => {
    svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    const k = vb.w / FULL.w; // keep pins and labels a constant on-screen size
    for (const g of pins) for (const c of g.querySelectorAll('circle')) c.setAttribute('r', String(R[c.getAttribute('class')] * Math.max(k, 0.16)));
    for (const l of labels) l.setAttribute('font-size', String(Number(l.dataset.baseSize) * Math.max(k, 0.3)));
    if (hq) { const s = 10 * Math.max(k, 0.2); hq.setAttribute('width', s); hq.setAttribute('height', s); hq.setAttribute('x', -s / 2); hq.setAttribute('y', -s / 2); }
    // On touch screens, let one finger scroll the page until the map is zoomed in.
    stage.dataset.zoomed = zoomed() ? 'true' : 'false';
  };
  const clamp = () => {
    vb.w = Math.min(FULL.w, Math.max(FULL.w / 14, vb.w));
    vb.h = vb.w * (FULL.h / FULL.w);
    if (vb.w >= FULL.w) { vb.x = FULL.x; vb.y = FULL.y; return; }
    vb.x = Math.min(FULL.x + FULL.w - vb.w * 0.3, Math.max(FULL.x - vb.w * 0.7, vb.x));
    vb.y = Math.min(FULL.y + FULL.h - vb.h * 0.3, Math.max(FULL.y - vb.h * 0.7, vb.y));
  };
  const animateTo = (target, dur = 0.9) => {
    gsap.killTweensOf(vb);
    if (reduce.matches) { Object.assign(vb, target); clamp(); paint(); return; }
    gsap.to(vb, { ...target, duration: dur, ease: 'expo.inOut', onUpdate: paint, onComplete: () => { clamp(); paint(); } });
  };
  const fitBox = ([x0, y0, x1, y1], pad = 0.18) => {
    let w = (x1 - x0) * (1 + pad * 2), h = (y1 - y0) * (1 + pad * 2);
    const ratio = FULL.w / FULL.h;
    if (w / h > ratio) h = w / ratio; else w = h * ratio;
    w = Math.max(w, FULL.w / 5); h = w / ratio;
    return { x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - h / 2, w, h };
  };

  // ---- plant cards (accordion) ----
  function setCard(card, open, animate = true) {
    const btn = card.querySelector('[data-fac-toggle]');
    const body = card.querySelector('[data-fac-body]');
    if (!btn || (btn.getAttribute('aria-expanded') === 'true') === open) return;
    btn.setAttribute('aria-expanded', String(open));
    card.classList.toggle('is-open', open);
    pins.forEach((p) => p.dataset.pin === card.dataset.fac && p.classList.toggle('on', open));
    if (open) {
      body.hidden = false;
      if (animate && !reduce.matches) gsap.fromTo(body, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.45, ease: 'expo.out', clearProps: 'height' });
    } else if (animate && !reduce.matches) {
      gsap.to(body, { height: 0, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => { body.hidden = true; gsap.set(body, { clearProps: 'height,opacity' }); } });
    } else body.hidden = true;
  }
  panel.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-fac-toggle]');
    if (!btn) return;
    const card = btn.closest('[data-fac]');
    const open = btn.getAttribute('aria-expanded') !== 'true';
    $$('[data-fac].is-open', card.parentElement).forEach((c) => c !== card && setCard(c, false));
    setCard(card, open);
    if (open) {
      const pin = pins.find((p) => p.dataset.pin === card.dataset.fac);
      if (pin) focusPoint(pin);
    }
  });

  // ---- panel switching ----
  function select(iso, { zoom = true, focusPanel = false } = {}) {
    selected = iso;
    $$('[data-region-panel]', panel).forEach((s) => (s.hidden = s.dataset.regionPanel !== iso));
    $$('.region', svg).forEach((r) => r.classList.toggle('selected', r.dataset.iso === iso));
    pins.forEach((p) => { p.classList.remove('on'); p.classList.toggle('dim', iso !== 'overview' && p.dataset.region !== iso); });
    $$('[data-fac].is-open', panel).forEach((c) => setCard(c, false, false));
    const shown = panel.querySelector(`[data-region-panel="${iso}"]`);
    if (shown) shown.querySelector('.scroll').scrollTop = 0;
    if (!reduce.matches && shown) gsap.fromTo(shown.querySelectorAll('header > *, .fac, .region-list li'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.035, ease: 'expo.out' });
    if (zoom) {
      if (iso === 'overview') animateTo({ ...FULL });
      else { const r = svg.querySelector(`.region[data-iso="${iso}"]`); if (r) animateTo(fitBox(r.dataset.bbox.split(',').map(Number))); }
    }
    if (focusPanel) shown?.querySelector('.atlas__h')?.focus({ preventScroll: true });
    if (narrow.matches && iso !== 'overview') panel.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'auto' : 'smooth' });
  }
  atlas.addEventListener('click', (e) => {
    const b = e.target.closest('[data-select-region]');
    if (b) select(b.dataset.selectRegion, { focusPanel: true });
  });

  function focusPoint(pin) {
    const m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(pin.getAttribute('transform'));
    if (!m) return;
    const w = Math.min(vb.w, FULL.w / 4);
    const h = w * (FULL.h / FULL.w);
    animateTo({ x: Number(m[1]) - w / 2, y: Number(m[2]) - h / 2, w, h }, 0.8);
  }
  function choosePin(pin) {
    if (selected !== pin.dataset.region) select(pin.dataset.region, { zoom: false });
    const card = panel.querySelector(`[data-region-panel="${pin.dataset.region}"] [data-fac="${pin.dataset.pin}"]`);
    if (card) {
      $$('[data-fac].is-open', card.parentElement).forEach((c) => c !== card && setCard(c, false, false));
      setCard(card, true);
      setTimeout(() => card.scrollIntoView({ block: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth' }), 60);
      if (narrow.matches) panel.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'auto' : 'smooth' });
    }
    focusPoint(pin);
  }

  // ---- tooltip ----
  const showTip = (el, e) => {
    tip.querySelector('b').textContent = el.dataset.name;
    tip.querySelector('span').textContent = el.dataset.count;
    const s = stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const x = (e?.clientX ?? r.left + r.width / 2) - s.left + 14;
    const y = (e?.clientY ?? r.top) - s.top + 14;
    tip.style.left = `${Math.max(8, Math.min(x, s.width - 210))}px`;
    tip.style.top = `${Math.max(8, Math.min(y, s.height - 70))}px`;
    tip.setAttribute('data-show', '');
  };
  const hideTip = () => tip.removeAttribute('data-show');
  svg.addEventListener('pointermove', (e) => {
    if (dragging || e.pointerType === 'touch') return hideTip();
    const el = e.target.closest('[data-pin], .region');
    if (el) showTip(el, e); else hideTip();
  });
  svg.addEventListener('pointerleave', hideTip);

  // ---- click / keyboard ----
  svg.addEventListener('click', (e) => {
    if (moved) return;
    const pin = e.target.closest('[data-pin]');
    if (pin) return choosePin(pin);
    const region = e.target.closest('.region.active, .region.crusher-only');
    if (region) select(region.dataset.iso);
  });
  svg.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const pin = e.target.closest('[data-pin]');
    const region = e.target.closest('.region[tabindex]');
    if (pin) { e.preventDefault(); choosePin(pin); }
    else if (region) { e.preventDefault(); select(region.dataset.iso); }
  });
  svg.addEventListener('focusin', (e) => { const el = e.target.closest('[data-pin], .region[tabindex]'); if (el) showTip(el); });
  svg.addEventListener('focusout', hideTip);

  // ---- zoom ----
  const zoomAt = (factor, cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2) => {
    gsap.killTweensOf(vb);
    const nw = Math.min(FULL.w, Math.max(FULL.w / 14, vb.w / factor));
    const f = nw / vb.w;
    vb.x = cx - (cx - vb.x) * f; vb.y = cy - (cy - vb.y) * f; vb.w = nw; vb.h = nw * (FULL.h / FULL.w);
    clamp(); paint();
  };
  const toSvg = (clientX, clientY) => {
    const r = svg.getBoundingClientRect();
    return { x: vb.x + ((clientX - r.left) / r.width) * vb.w, y: vb.y + ((clientY - r.top) / r.height) * vb.h };
  };
  atlas.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
    const a = b.dataset.zoom;
    if (a === 'reset') return select('overview');
    const f = a === 'in' ? 1.6 : 1 / 1.6;
    const nw = Math.min(FULL.w, Math.max(FULL.w / 14, vb.w / f));
    const nh = nw * (FULL.h / FULL.w);
    const target = nw >= FULL.w ? { ...FULL } : { x: vb.x + (vb.w - nw) / 2, y: vb.y + (vb.h - nh) / 2, w: nw, h: nh };
    animateTo(target, 0.5);
  }));
  stage.addEventListener('wheel', (e) => {
    if (!e.ctrlKey && !e.metaKey && !zoomed() && e.deltaY > 0) return; // let the page scroll when fully zoomed out
    e.preventDefault();
    const p = toSvg(e.clientX, e.clientY);
    zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, p.x, p.y);
  }, { passive: false });

  // ---- drag + pinch ----
  const pts = new Map();
  let dragging = false, moved = false, last = null, pinch = null, downAt = null;
  svg.addEventListener('pointerdown', (e) => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved = false; downAt = { x: e.clientX, y: e.clientY };
    if (pts.size === 1) last = { x: e.clientX, y: e.clientY };
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), w: vb.w, c: toSvg((a.x + b.x) / 2, (a.y + b.y) / 2) };
    }
  });
  svg.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2 && pinch) {
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      zoomAt(vb.w / (pinch.w * (pinch.d / d)), pinch.c.x, pinch.c.y);
      moved = true;
      return;
    }
    if (!last) return;
    // touch + not zoomed: the browser scrolls the page (touch-action: pan-y), so don't pan the map
    if (e.pointerType === 'touch' && !zoomed()) return;
    const dx = e.clientX - last.x, dy = e.clientY - last.y;
    if (!dragging && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 6) { dragging = true; moved = true; svg.setPointerCapture(e.pointerId); gsap.killTweensOf(vb); stage.classList.add('dragging'); }
    if (dragging) {
      const r = svg.getBoundingClientRect();
      vb.x -= (dx / r.width) * vb.w; vb.y -= (dy / r.height) * vb.h;
      clamp(); paint();
    }
    last = { x: e.clientX, y: e.clientY };
  });
  const end = (e) => {
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch = null;
    if (!pts.size) { dragging = false; last = null; stage.classList.remove('dragging'); setTimeout(() => (moved = false), 0); }
  };
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', end);

  // ---- deep link + entrance ----
  const m = location.hash.match(/region=(SA-\d\d)/);
  paint();
  if (m) select(m[1]);
  // Entrance only on desktop-class devices: on phones the SVG repaint costs more than it adds.
  else if (!reduce.matches && matchMedia('(hover: hover) and (pointer: fine)').matches && innerWidth >= 1000) {
    const outline = svg.querySelector('.country');
    const len = outline.getTotalLength?.() || 4000;
    const regionsEls = $$('.region', svg);
    gsap.set(outline, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set([...regionsEls, ...pins], { opacity: 0 });
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((en) => en.isIntersecting)) return;
      io.disconnect();
      gsap.to(outline, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', onComplete: () => gsap.set(outline, { clearProps: 'strokeDasharray,strokeDashoffset' }) });
      gsap.to(regionsEls, { opacity: 1, duration: 0.8, stagger: 0.03, delay: 0.2 });
      gsap.to(pins, { opacity: 1, duration: 0.4, stagger: 0.05, delay: 0.8 });
    }, { threshold: 0.2 });
    io.observe(stage);
  }
}
