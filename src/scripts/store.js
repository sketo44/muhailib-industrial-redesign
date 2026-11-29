// Demo quote list kept in localStorage only. Nothing is ever sent anywhere.
const KEY = 'mgc-demo-quote';
const subs = new Set();
const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage blocked */ } subs.forEach((f) => f(v)); };
addEventListener('storage', (e) => e.key === KEY && subs.forEach((f) => f(read())));

export const quote = {
  get: read,
  has: (s) => read().includes(s),
  add(s) { const v = read(); if (!v.includes(s)) { v.push(s); write(v); } },
  remove(s) { write(read().filter((x) => x !== s)); },
  toggle(s) { if (read().includes(s)) { this.remove(s); return false; } this.add(s); return true; },
  clear() { write([]); },
  subscribe(f) { subs.add(f); return () => subs.delete(f); },
};
