// Interactive Kingdom map: hover info, click-to-focus regions with animated viewBox,
// wheel / button zoom, drag pan, two-finger pinch, keyboard access. No map service involved.
import { gsap } from 'gsap';

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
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
  let selected = 'overview';

  const paint = () => {
    svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    const k = vb.w / FULL.w; // keep pins and labels a constant on-screen size
    for (const g of pins) for (const c of g.querySelectorAll('circle')) c.setAttribute('r', String(5 * Math.max(k, 0.18)));
    for (const l of labels) l.setAttribute('font-size', String(Number(l.dataset.baseSize) * Math.max(k, 0.3)));
    if (hq) { const s = 10 * Math.max(k, 0.2); hq.setAttribute('width', s); hq.setAttribute('height', s); hq.setAttribute('x', -s / 2); hq.setAttribute('y', -s / 2); }
  };
  const clamp = () => {
    vb.w = Math.min(FULL.w, Math.max(FULL.w / 14, vb.w));
    vb.h = vb.w * (FULL.h / FULL.w);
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

  // Panel switching
  function select(iso, { zoom = true, focusPanel = false } = {}) {
    selected = iso;
    $$('[data-region-panel]', panel).forEach((s) => (s.hidden = s.dataset.regionPanel !== iso));
    $$('.region', svg).forEach((r) => r.classList.toggle('selected', r.dataset.iso === iso));
    pins.forEach((p) => p.classList.remove('on'));
    const shown = panel.querySelector(`[data-region-panel="${iso}"]`);
    if (!reduce.matches && shown) gsap.from(shown.querySelectorAll('header, .fac, .region-list li'), { opacity: 0, y: 14, duration: 0.5, stagger: 0.04, ease: 'expo.out' });
    if (zoom) {
      if (iso === 'overview') animateTo({ ...FULL });
      else { const r = svg.querySelector(`.region[data-iso="${iso}"]`); if (r) animateTo(fitBox(r.dataset.bbox.split(',').map(Number))); }
    }
    if (focusPanel) shown?.querySelector('h3, button')?.focus?.();
  }
  atlas.addEventListener('click', (e) => {
    const b = e.target.closest('[data-select-region]');
    if (b) select(b.dataset.selectRegion, { focusPanel: true });
  });

  // Tooltip
  const showTip = (el, e) => {
    tip.querySelector('b').textContent = el.dataset.name;
    tip.querySelector('span').textContent = el.dataset.count;
    const s = stage.getBoundingClientRect();
    const x = (e?.clientX ?? el.getBoundingClientRect().left + 10) - s.left + 14;
    const y = (e?.clientY ?? el.getBoundingClientRect().top) - s.top + 14;
    tip.style.insetInlineStart = 'auto';
    tip.style.left = `${Math.min(x, s.width - 200)}px`;
    tip.style.top = `${Math.min(y, s.height - 70)}px`;
    tip.setAttribute('data-show', '');
  };
  const hideTip = () => tip.removeAttribute('data-show');
  svg.addEventListener('pointermove', (e) => {
    if (dragging) return hideTip();
    const el = e.target.closest('[data-pin], .region');
    if (el) showTip(el, e); else hideTip();
  });
  svg.addEventListener('pointerleave', hideTip);

  // Click region / pin
  let downAt = null;
  svg.addEventListener('click', (e) => {
    if (moved) return;
    const pin = e.target.closest('[data-pin]');
    if (pin) return choosePin(pin);
    const region = e.target.closest('.region.active, .region.crusher-only');
    if (region) select(region.dataset.iso);
  });
  function choosePin(pin) {
    if (selected !== pin.dataset.region) select(pin.dataset.region);
    pins.forEach((p) => p.classList.toggle('on', p === pin));
    const card = panel.querySelector(`[data-region-panel="${pin.dataset.region}"] [data-fac="${pin.dataset.pin}"]`);
    if (card) {
      card.scrollIntoView({ block: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth' });
      if (!reduce.matches) gsap.fromTo(card, { backgroundColor: 'rgba(221,20,33,.22)' }, { backgroundColor: 'rgba(221,20,33,0)', duration: 1.6, ease: 'power2.out' });
    }
  }
  svg.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const pin = e.target.closest('[data-pin]');
    const region = e.target.closest('.region[tabindex]');
    if (pin) { e.preventDefault(); choosePin(pin); }
    else if (region) { e.preventDefault(); select(region.dataset.iso); }
  });
  svg.addEventListener('focusin', (e) => { const el = e.target.closest('[data-pin], .region[tabindex]'); if (el) showTip(el); });
  svg.addEventListener('focusout', hideTip);

  // Zoom helpers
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
    const target = { ...vb };
    const f = a === 'in' ? 1.6 : 1 / 1.6;
    const nw = Math.min(FULL.w, Math.max(FULL.w / 14, vb.w / f));
    target.x = vb.x + (vb.w - nw) / 2; target.y = vb.y + (vb.h - nw * (FULL.h / FULL.w)) / 2; target.w = nw; target.h = nw * (FULL.h / FULL.w);
    animateTo(target, 0.5);
  }));
  stage.addEventListener('wheel', (e) => {
    if (!e.ctrlKey && !e.metaKey && vb.w >= FULL.w && e.deltaY > 0) return; // let the page scroll when fully zoomed out
    e.preventDefault();
    const p = toSvg(e.clientX, e.clientY);
    zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, p.x, p.y);
  }, { passive: false });

  // Drag + pinch
  const pts = new Map();
  let dragging = false, moved = false, last = null, pinch = null;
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
      const nw = pinch.w * (pinch.d / d);
      zoomAt(vb.w / nw, pinch.c.x, pinch.c.y);
      moved = true;
      return;
    }
    if (!last) return;
    const dx = e.clientX - last.x, dy = e.clientY - last.y;
    if (!dragging && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 6) { dragging = true; moved = true; svg.setPointerCapture(e.pointerId); gsap.killTweensOf(vb); }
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
    if (!pts.size) { dragging = false; last = null; setTimeout(() => (moved = false), 0); }
  };
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', end);

  // Deep link: #region=SA-05
  const m = location.hash.match(/region=(SA-\d\d)/);
  paint();
  if (m) select(m[1]);
  else if (!reduce.matches) {
    // entrance: draw the country outline and fade regions in
    const outline = svg.querySelector('.country');
    const len = outline.getTotalLength?.() || 4000;
    const regionsEls = $$('.region', svg);
    gsap.set(outline, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set([...regionsEls, ...pins], { opacity: 0 });
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((en) => en.isIntersecting)) return;
      io.disconnect();
      gsap.to(outline, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', onComplete: () => gsap.set(outline, { clearProps: 'strokeDasharray,strokeDashoffset' }) });
      gsap.to(regionsEls, { opacity: 1, duration: 1, stagger: 0.04, delay: 0.3 });
      gsap.to(pins, { opacity: 1, duration: 0.5, stagger: 0.06, delay: 1 });
    }, { threshold: 0.25 });
    io.observe(stage);
  }
}
