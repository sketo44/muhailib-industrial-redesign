/*
 * Adapted from UI Moments by 观默 (Guanmo) — https://github.com/guanmo-ai/ui-moments
 * Original controls "Odometer Stepper" and "Hold to Confirm" and the helpers
 * springValue / bindDrag (gallery/originals/interaction.mjs, gallery/originals/index.html).
 * MIT License, Copyright (c) 2026 guanmo-ai. Full notice: THIRD_PARTY_NOTICES.md
 *
 * Changes: multi-digit configurable reels, step sizes, RTL-aware fill direction,
 * form integration (hidden value + change events), bilingual labels, simplified pointer handling.
 */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const motion = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;

export function springValue(initial, paint) {
  let value = initial, frame = 0;
  const stop = () => { cancelAnimationFrame(frame); frame = 0; };
  const set = (next) => { stop(); value = next; paint(value); };
  function to(target) {
    stop();
    if (!motion()) return set(target);
    const from = value, start = performance.now();
    const tick = (now) => {
      const time = Math.max(0, now - start) / 1000;
      if (time >= 0.48) return set(target);
      const decay = Math.exp(-15 * time), cos = Math.cos(13 * time), sin = Math.sin(13 * time);
      value = target.map((end, i) => { const d = from[i] - end; return end + decay * (d * cos + (15 * d) / 13 * sin); });
      paint(value);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  return { get value() { return value; }, set, to, stop };
}

/** Odometer stepper. Markup: .odo[data-min][data-max][data-step][data-value] > button[data-d=-1], .odo__reels, button[data-d=1] */
export function odometer(root, onChange) {
  const reelsBox = root.querySelector('.odo__reels');
  const [minus, plus] = root.querySelectorAll('button[data-d]');
  const min = Number(root.dataset.min || 0), max = Number(root.dataset.max || 99999), step = Number(root.dataset.step || 1);
  const digits = String(max).length;
  let value = clamp(Number(root.dataset.value || min), min, max);
  reelsBox.innerHTML = '';
  const cols = Array.from({ length: digits }, () => {
    const reel = document.createElement('span'); reel.className = 'odo__reel'; reel.setAttribute('aria-hidden', 'true');
    const strip = document.createElement('span'); strip.className = 'odo__strip';
    strip.append(...Array.from({ length: 11 }, (_, i) => { const s = document.createElement('span'); s.textContent = i % 10; return s; }));
    reel.append(strip); reelsBox.append(reel);
    return { reel, strip, digit: 0, pos: 0, anim: null };
  });
  const line = () => cols[0].reel.offsetHeight || 30;
  const off = (p) => `translateY(${-p * line()}px)`;
  function roll(c, d, rising) {
    let from = new DOMMatrixReadOnly(getComputedStyle(c.strip).transform).m42;
    c.anim?.cancel();
    if (c.pos === 10) { c.pos = 0; from += 10 * line(); }
    let target = d;
    if (rising && d < c.digit) target = 10;
    if (!rising && d > c.digit) from = -10 * line();
    c.strip.style.transform = off(target); c.pos = target; c.digit = d;
    const settle = () => { if (c.pos === 10) { c.strip.style.transform = off(0); c.pos = 0; } };
    if (!motion() || Math.abs(from + target * line()) < 0.5) return settle();
    c.anim = c.strip.animate([{ transform: `translateY(${from}px)` }, { transform: off(target) }], { duration: 420, easing: 'cubic-bezier(.25,1.35,.45,1)' });
    c.anim.onfinish = settle;
  }
  function render(rising = true) {
    const ds = String(value).padStart(digits, '0').split('').map(Number);
    let lead = true;
    cols.forEach((c, i) => { roll(c, ds[i], rising); lead = lead && ds[i] === 0 && i < digits - 1; c.reel.toggleAttribute('data-lead', lead); });
    reelsBox.setAttribute('aria-valuenow', String(value));
    reelsBox.setAttribute('aria-valuetext', String(value));
    minus.setAttribute('aria-disabled', String(value <= min));
    plus.setAttribute('aria-disabled', String(value >= max));
  }
  function set(v, rising) { const next = clamp(Math.round(v / step) * step || (v > 0 ? step : min), min, max); if (next === value) return; const up = rising ?? next > value; value = next; render(up); onChange?.(value); }
  function change(dir) {
    const next = clamp(value + dir * step, min, max);
    if (next === value) { if (motion()) reelsBox.animate([{ translate: '0 0' }, { translate: `${dir * 4}px 0` }, { translate: '0 0' }], { duration: 260 }); return; }
    set(next, dir > 0);
  }
  let rep, delay;
  const stop = () => { clearTimeout(rep); clearTimeout(delay); minus.removeAttribute('data-pressing'); plus.removeAttribute('data-pressing'); };
  for (const b of [minus, plus]) {
    const dir = Number(b.dataset.d);
    b.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault(); b.setAttribute('data-pressing', ''); change(dir);
      let interval = 140;
      delay = setTimeout(function tick() { change(dir); interval = Math.max(40, interval * 0.86); rep = setTimeout(tick, interval); }, 380);
    });
    for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, stop);
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); change(dir); } });
  }
  reelsBox.addEventListener('keydown', (e) => {
    const map = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 };
    if (e.key in map) { e.preventDefault(); change(map[e.key]); }
    if (e.key === 'Home') { e.preventDefault(); set(min, false); }
    if (e.key === 'End') { e.preventDefault(); set(max, true); }
  });
  render();
  return { get value() { return value; }, set };
}

/** Hold to confirm. Calls onDone after the press is held for `duration` ms (Enter/Space also supported). */
export function holdToConfirm(button, { duration = 1100, onDone, hint, tooShort } = {}) {
  const fill = button.querySelector('.hold__fill');
  const label = button.querySelector('.hold__label');
  let progress, tremble, started, timer;
  const level = springValue([0], ([v]) => (fill.style.scale = `${clamp(v, 0, 1)} 1`));
  const say = (t) => { if (!hint) return; hint.textContent = t; clearTimeout(hint._t); hint._t = setTimeout(() => (hint.textContent = ''), 1800); };
  function start() {
    if (button.hasAttribute('data-done') || button.hasAttribute('data-holding') || button.getAttribute('aria-disabled') === 'true') return;
    started = performance.now();
    button.setAttribute('data-holding', '');
    level.stop();
    if (motion()) {
      progress = fill.animate([{ scale: fill.style.scale || '0 1' }, { scale: '1 1' }], { duration, easing: 'cubic-bezier(.45,0,.6,1)', fill: 'forwards' });
      tremble = label.animate([{ translate: '0 0' }, { translate: '-.6px 0' }, { translate: '.6px 0' }, { translate: '0 0' }], { duration: 110, iterations: Infinity, delay: duration * 0.55 });
    } else level.set([1]);
    timer = setTimeout(finish, duration);
  }
  function release() {
    if (!button.hasAttribute('data-holding')) return;
    button.removeAttribute('data-holding');
    clearTimeout(timer);
    const amount = parseFloat(getComputedStyle(fill).scale) || 0;
    progress?.cancel(); tremble?.cancel();
    level.set([amount]); level.to([0]);
    if (performance.now() - started < 300 && tooShort) say(tooShort);
  }
  function finish() {
    if (!button.hasAttribute('data-holding')) return;
    progress?.cancel(); tremble?.cancel();
    level.set([1]);
    button.removeAttribute('data-holding');
    button.setAttribute('data-done', '');
    navigator.vibrate?.(12);
    onDone?.();
  }
  button.addEventListener('pointerdown', (e) => { if (e.button === 0) { e.preventDefault(); button.setPointerCapture(e.pointerId); start(); } });
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
  button.addEventListener('contextmenu', (e) => e.preventDefault());
  button.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(); } });
  button.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') release(); });
  button.addEventListener('blur', release);
  // prevent the click from submitting the form directly
  button.addEventListener('click', (e) => e.preventDefault());
  return { reset() { button.removeAttribute('data-done'); level.to([0]); } };
}
