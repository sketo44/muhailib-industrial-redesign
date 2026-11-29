// Global interactions. One GSAP engine; every effect has a reduced-motion path.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { quote } from './store.js';

gsap.registerPlugin(ScrollTrigger);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const motionOK = () => !reduce.matches;
const rtl = document.documentElement.dir === 'rtl';
const strings = JSON.parse($('#i18n-strings')?.textContent || '{}');
const productIndex = JSON.parse($('#product-index')?.textContent || '{}');

/* ---------------- Page curtain (smooth page transitions) ---------------- */
const curtain = $('.curtain');
addEventListener('pageshow', (e) => { if (e.persisted) { curtain.removeAttribute('data-leaving'); gsap.set(curtain, { clearProps: 'transform' }); } });
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (a.target === '_blank' || a.hasAttribute('download')) return;
  const href = new URL(a.href, location.href);
  if (href.origin !== location.origin || (href.pathname === location.pathname && href.hash)) return;
  if (href.protocol !== 'http:' && href.protocol !== 'https:') return;
  if (!motionOK() || 'startViewTransition' in document) return; // native cross-document view transitions handle it
  e.preventDefault();
  curtain.setAttribute('data-leaving', '');
  gsap.fromTo(curtain, { scaleY: 0 }, { scaleY: 1, transformOrigin: 'bottom', duration: 0.45, ease: 'expo.in', onComplete: () => (location.href = href.href) });
});

/* ---------------- Header morph ---------------- */
const header = $('[data-header]');
const onScroll = () => header?.toggleAttribute('data-scrolled', scrollY > 40);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

/* ---------------- Mobile menu ---------------- */
const menu = $('[data-menu]');
const openBtn = $('[data-menu-open]');
let lastFocus;
function setMenu(open) {
  menu.toggleAttribute('data-open', open);
  openBtn?.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) { lastFocus = document.activeElement; setTimeout(() => $('[data-menu-close]', menu)?.focus(), 50); }
  else lastFocus?.focus();
}
openBtn?.addEventListener('click', () => setMenu(true));
$('[data-menu-close]')?.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu?.hasAttribute('data-open')) setMenu(false); });
menu?.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    const f = $$('a, button', menu);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
matchMedia('(min-width: 1100px)').addEventListener('change', (m) => m.matches && menu?.hasAttribute('data-open') && setMenu(false));

/* ---------------- Toasts ---------------- */
const toastBox = $('body > .toasts');
export function toast(html, ms = 3200) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.innerHTML = html;
  (document.querySelector('dialog[open] .toasts') || toastBox).append(el);
  if (motionOK()) gsap.from(el, { y: 24, opacity: 0, scale: 0.96, duration: 0.5, ease: 'back.out(1.6)' });
  setTimeout(() => {
    if (motionOK()) gsap.to(el, { y: 12, opacity: 0, duration: 0.3, onComplete: () => el.remove() });
    else el.remove();
  }, ms);
}
window.mgcToast = toast;

/* ---------------- Quote list (store + drawer + buttons) ---------------- */
const drawer = $('[data-drawer]');
const list = $('[data-drawer-list]');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
let renderedKey = '';
function syncButtons(slugs) {
  $$('[data-quote-count]').forEach((c) => { c.textContent = slugs.length; c.dataset.n = slugs.length; });
  $$('.add-quote[data-slug]').forEach((b) => {
    const on = slugs.includes(b.dataset.slug);
    b.setAttribute('aria-pressed', String(on));
    const off = b.querySelector('[data-state="off"]'), yes = b.querySelector('[data-state="on"]');
    if (off && yes) { off.hidden = on; yes.hidden = !on; }
  });
}
function renderQuote() {
  const items = quote.items();
  const slugs = items.map((x) => x.s);
  syncButtons(slugs);
  if (!list) return;
  $('[data-drawer-empty]', list).hidden = items.length > 0;
  $('[data-drawer-go]')?.setAttribute('aria-disabled', String(items.length === 0));
  const key = slugs.join('|');
  if (key === renderedKey) { // quantities only: update values in place (keeps focus while typing)
    for (const it of items) { const inp = list.querySelector(`[data-q-slug="${it.s}"] input`); if (inp && document.activeElement !== inp) inp.value = it.q ?? ''; }
    return;
  }
  renderedKey = key;
  $$('.q-item', list).forEach((n) => n.remove());
  for (const it of items) {
    const p = productIndex[it.s];
    if (!p) continue;
    const row = document.createElement('div');
    row.className = 'q-item';
    row.dataset.qSlug = it.s;
    const thumb = p.img ? `<img src="${p.img}" alt="" width="64" height="64" loading="lazy">` : `<span class="q-plate" aria-hidden="true"></span>`;
    const qty = p.u === 'service'
      ? `<span class="dim" style="font-size:12px">${strings.service}</span>`
      : `<div class="q-qty" role="group" aria-label="${strings.qty}: ${esc(p.n)}"><button type="button" data-q="-1" aria-label="${strings.less}">−</button><input type="number" inputmode="numeric" min="0" max="${p.max}" step="1" value="${it.q ?? p.def}" aria-label="${strings.qty} (${esc(p.ul)})"><span class="u">${esc(p.ul)}</span><button type="button" data-q="1" aria-label="${strings.more}">+</button></div>`;
    row.innerHTML = `${thumb}<div class="q-main"><a href="${p.href}">${esc(p.n)}</a>${qty}</div><button type="button" class="q-del" aria-label="${strings.remove}: ${esc(p.n)}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
    if (it.q == null && p.u !== 'service') quote.setQty(it.s, p.def);
    row.querySelector('.q-del').addEventListener('click', () => {
      if (motionOK()) gsap.to(row, { opacity: 0, height: 0, paddingBlock: 0, duration: 0.3, onComplete: () => quote.remove(it.s) });
      else quote.remove(it.s);
      toast(`${strings.removed}: <b>${esc(p.n)}</b>`, 2200);
    });
    const inp = row.querySelector('input');
    if (inp) {
      const commit = (v) => { const n = Math.max(0, Math.min(p.max, Math.round(Number(v) || 0))); inp.value = n; quote.setQty(it.s, n); };
      inp.addEventListener('change', () => commit(inp.value));
      row.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => commit(Number(inp.value || 0) + Number(b.dataset.q) * p.step)));
    }
    list.append(row);
  }
}
quote.subscribe(renderQuote);
renderQuote();
document.addEventListener('click', (e) => {
  const b = e.target.closest('.add-quote[data-slug]');
  if (!b) return;
  e.preventDefault();
  const slug = b.dataset.slug;
  const on = quote.toggle(slug);
  const name = productIndex[slug]?.n || '';
  toast(`<span>${on ? strings.added : strings.removed}: <b>${esc(name)}</b></span>${on ? ` <button type="button" class="link-line" data-open-drawer style="background:none;border:0;padding:0;font-weight:700">${strings.view}</button>` : ''}`);
  const pill = $('.quote-pill');
  if (on && pill && motionOK()) gsap.fromTo(pill, { scale: 1 }, { scale: 1.18, yoyo: true, repeat: 1, duration: 0.18, ease: 'power2.out' });
});
let undoBuffer = null;
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-open-drawer]')) { drawer?.showModal(); }
  if (e.target.closest('[data-close-drawer]')) drawer?.close();
  if (e.target.closest('[data-clear-quote]')) {
    const saved = quote.items();
    if (!saved.length) return;
    quote.clear();
    undoBuffer = saved;
    toast(`${strings.cleared} <button type="button" class="link-line" data-undo-clear style="background:none;border:0;padding:0;font-weight:700">${strings.undo}</button>`, 5000);
  }
  if (e.target.closest('[data-undo-clear]') && undoBuffer) { quote.set(undoBuffer); undoBuffer = null; }
});
drawer?.addEventListener('click', (e) => { if (e.target === drawer) drawer.close(); });

/* ---------------- Copy buttons ---------------- */
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); } catch { /* clipboard unavailable */ }
  b.setAttribute('data-copied', '');
  toast(`${strings.copied}: <b dir="ltr">${b.dataset.copy}</b>`, 1800);
  setTimeout(() => b.removeAttribute('data-copied'), 1600);
});

/* ---------------- Lightbox with zoom / pan / pinch ---------------- */
const lb = $('.lightbox');
if (lb) {
  const stage = $('.lightbox__stage', lb);
  const img = document.createElement('img');
  img.alt = '';
  img.decoding = 'async';
  // appended on first open so no empty <img> sits in the page
  const cap = $('.lightbox__cap', lb);
  const count = $('.lightbox__count', lb);
  let group = [], idx = 0, z = 1, x = 0, y = 0;
  const apply = () => { img.style.transform = `translate(${x}px, ${y}px) scale(${z})`; stage.toggleAttribute('data-zoom', z > 1); };
  const reset = () => { z = 1; x = 0; y = 0; apply(); };
  const show = (i) => {
    idx = (i + group.length) % group.length;
    const el = group[idx];
    if (!img.isConnected) stage.append(img);
    img.src = el.dataset.full; img.alt = el.dataset.alt || '';
    cap.textContent = el.dataset.caption || '';
    count.textContent = `${idx + 1} / ${group.length}`;
    $('[data-lb=prev]', lb).hidden = $('[data-lb=next]', lb).hidden = group.length < 2;
    reset();
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-full]');
    if (!t) return;
    e.preventDefault();
    group = t.dataset.group ? $$(`[data-full][data-group="${t.dataset.group}"]`) : [t];
    lb.showModal();
    show(group.indexOf(t));
  });
  lb.addEventListener('click', (e) => {
    const a = e.target.closest('[data-lb]')?.dataset.lb;
    if (a === 'close' || e.target === lb) lb.close();
    if (a === 'prev') show(idx - 1);
    if (a === 'next') show(idx + 1);
  });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(idx + (rtl ? 1 : -1));
    if (e.key === 'ArrowRight') show(idx + (rtl ? -1 : 1));
  });
  img.addEventListener('click', (e) => { if (moved) return; if (z > 1) reset(); else { z = 2.2; const r = img.getBoundingClientRect(); x = (r.width / 2 - (e.clientX - r.left)) * 1.2; y = (r.height / 2 - (e.clientY - r.top)) * 1.2; apply(); } });
  stage.addEventListener('wheel', (e) => { e.preventDefault(); z = Math.min(5, Math.max(1, z * (e.deltaY < 0 ? 1.15 : 0.87))); if (z === 1) { x = y = 0; } apply(); }, { passive: false });
  const pts = new Map(); let startDist = 0, startZ = 1, last = null, moved = false;
  stage.addEventListener('pointerdown', (e) => { stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); moved = false; last = { x: e.clientX, y: e.clientY }; if (pts.size === 2) { const [a, b] = [...pts.values()]; startDist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); startZ = z; } });
  stage.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, e);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; z = Math.min(5, Math.max(1, startZ * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / startDist)); moved = true; apply(); }
    else if (z > 1 && last) { const dx = e.clientX - last.x, dy = e.clientY - last.y; if (Math.abs(dx) + Math.abs(dy) > 2) moved = true; x += dx; y += dy; last = { x: e.clientX, y: e.clientY }; apply(); }
    else if (last) { const dx = e.clientX - last.x; if (Math.abs(dx) > 60 && group.length > 1) { moved = true; show(idx + ((dx < 0) !== rtl ? 1 : -1)); last = null; } }
  });
  const up = (e) => { pts.delete(e.pointerId); if (!pts.size) last = null; };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
}

/* ---------------- Motion: reveals, parallax, counters ---------------- */
function splitWords(el) {
  if (el.dataset.split) return;
  el.dataset.split = '1';
  const walk = (node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(part); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.textContent = part;
          w.append(i); frag.append(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && !child.classList.contains('w')) walk(child);
    }
  };
  walk(el);
}

const counterFmt = new Intl.NumberFormat('en-US');
function runCounter(el) {
  const to = Number(el.dataset.to);
  const isYear = el.dataset.format === 'year';
  if (!motionOK()) { el.textContent = isYear ? String(to) : counterFmt.format(to); return; }
  const from = isYear ? to - 50 : 0;
  const o = { v: from };
  gsap.to(o, { v: to, duration: isYear ? 1.6 : 2.2, ease: 'power3.out', onUpdate: () => (el.textContent = isYear ? String(Math.round(o.v)) : counterFmt.format(Math.round(o.v))) });
}

// Low-power path: touch devices / narrow screens get the same content with cheaper motion
// (no scrubbed parallax, headings fade instead of word-splitting).
const lite = !fine.matches || innerWidth < 900;
// Below-the-fold motion is set up when the browser is idle so it never delays first paint.
const onIdle = (cb) => ('requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 600 }) : setTimeout(cb, 120));
onIdle(() => {
if (motionOK()) {
  $$('.reveal-words').forEach((el) => {
    const inHero = !!el.closest('.hero');
    if (inHero) return; // hero headline animates in CSS (no JS on the critical path)
    if (lite) {
      gsap.from(el, { opacity: 0, y: 18, duration: 0.8, ease: 'expo.out', delay: inHero ? 0.1 : 0, scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 90%' } });
      return;
    }
    splitWords(el);
    const words = $$('.w > span', el);
    gsap.from(words, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.04, scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 88%' }, delay: inHero ? 0.15 : 0 });
  });
  ScrollTrigger.batch('.fade-up', { start: 'top 92%', once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 }) });
  ScrollTrigger.batch('.img-reveal', { start: 'top 88%', once: true, onEnter: (els) => gsap.to(els, { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'expo.inOut', stagger: 0.1 }) });
  if (!lite) {
    $$('[data-parallax]').forEach((el) => {
      const img = $('img', el) || el;
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.4 } });
    });
    const heroMedia = $('.hero__media');
    if (heroMedia) gsap.to(heroMedia, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.4 } });
  }
  $$('.datum[data-draw]').forEach((d) => gsap.fromTo(d, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: d, start: 'top 90%', end: 'top 40%', scrub: true } }));
  const bar = $('.timeline .bar');
  if (bar) gsap.to(bar, { height: '100%', ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: true } });
} else {
  $$('.datum[data-draw]').forEach((d) => d.style.setProperty('--p', 1));
  const bar = $('.timeline .bar'); if (bar) bar.style.height = '100%';
}
$$('.counter').forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => runCounter(el) }));
});

/* ---------------- Capabilities scrollytelling ---------------- */
const capSteps = $$('.cap-step');
if (capSteps.length) {
  const figs = $$('.cap-visual figure');
  const activate = (i) => { capSteps.forEach((s, j) => s.classList.toggle('on', i === j)); figs.forEach((f) => f.classList.toggle('on', Number(f.dataset.i) === Number(capSteps[i].dataset.fig))); };
  activate(0);
  capSteps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 60%', end: 'bottom 60%', onToggle: (st) => st.isActive && activate(i) }));
}

/* ---------------- Magnetic buttons, tilt cards, follow-light ---------------- */
if (fine.matches && motionOK()) {
  $$('.magnetic').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.28); yTo((e.clientY - r.top - r.height / 2) * 0.35); });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
  $$('.tilt').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg) translateZ(0)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });
}
document.addEventListener('pointermove', (e) => {
  const el = e.target.closest?.('.p-card, .cert, .atlas__panel, [data-light]');
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}, { passive: true });

/* ---------------- Cover-flow rail ---------------- */
// Reads all geometry first, then writes (no layout thrashing); 3D tilt only on fine pointers.
$$('[data-rail]').forEach((rail) => {
  const track = $('.rail__track', rail);
  const items = $$('.rail__item', track);
  const bar = $('.rail__progress i', rail);
  const tilt = motionOK() && !lite;
  let ticking = false;
  const update = () => {
    ticking = false;
    const sw = track.scrollWidth, cw = track.clientWidth;
    const max = sw - cw;
    const p = max > 0 ? Math.abs(track.scrollLeft) / max : 0;
    const tr = tilt ? track.getBoundingClientRect() : null;
    const rects = tilt ? items.map((it) => it.getBoundingClientRect()) : null;
    const w = Math.max(12, (cw / sw) * 100);
    if (bar) { bar.style.inlineSize = `${w}%`; bar.style.insetInlineStart = `${p * (100 - w)}%`; }
    if (!tilt) return;
    const mid = tr.left + cw / 2;
    rects.forEach((r, i) => {
      const d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / (cw / 1.3)));
      items[i].style.transform = `rotateY(${(-d * 12).toFixed(2)}deg) scale(${(1 - Math.abs(d) * 0.06).toFixed(3)})`;
    });
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  track.addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  queue();
  $$('[data-rail-dir]', rail).forEach((b) => b.addEventListener('click', () => {
    const dir = Number(b.dataset.railDir) * (rtl ? -1 : 1);
    track.scrollBy({ left: dir * (items[0]?.offsetWidth || 300) * 1.05, behavior: motionOK() ? 'smooth' : 'auto' });
  }));
});

/* ---------------- Projects hover image ---------------- */
const float = $('.proj-float');
if (float && fine.matches) {
  const fimg = $('img', float);
  const xTo = gsap.quickTo(float, 'x', { duration: 0.45, ease: 'power3.out' });
  const yTo = gsap.quickTo(float, 'y', { duration: 0.45, ease: 'power3.out' });
  $$('.proj-row[data-img]').forEach((row) => {
    row.addEventListener('pointerenter', () => { fimg.src = row.dataset.img; float.setAttribute('data-show', ''); });
    row.addEventListener('pointerleave', () => float.removeAttribute('data-show'));
    row.addEventListener('pointermove', (e) => { xTo(e.clientX + (rtl ? -280 : 24)); yTo(e.clientY - 130); });
  });
}

/* ---------------- Skeleton image loading ---------------- */
$$('.skeleton img').forEach((img) => {
  const box = img.closest('.skeleton');
  const done = () => { box.classList.remove('skeleton'); box.classList.add('img-loaded'); };
  if (img.complete && img.naturalWidth) done();
  else { box.classList.add('img-loading'); img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
});

addEventListener('load', () => ScrollTrigger.refresh());
