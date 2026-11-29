// Demo quote list kept in this browser's localStorage only. Nothing is ever sent anywhere.
// Shape: [{ s: slug, q: quantity | null }]. Older saves (plain slug arrays) are migrated.
const KEY = 'mgc-demo-quote';
const subs = new Set();
const read = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(v)) return [];
    const seen = new Set();
    return v.map((x) => (typeof x === 'string' ? { s: x, q: null } : x)).filter((x) => x && x.s && !seen.has(x.s) && seen.add(x.s));
  } catch { return []; }
};
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage blocked */ } subs.forEach((f) => f(v)); };
addEventListener('storage', (e) => e.key === KEY && subs.forEach((f) => f(read())));

export const quote = {
  items: read,
  get: () => read().map((x) => x.s),
  has: (s) => read().some((x) => x.s === s),
  qty: (s) => read().find((x) => x.s === s)?.q ?? null,
  add(s, q = null) { const v = read(); if (!v.some((x) => x.s === s)) { v.push({ s, q }); write(v); } },
  remove(s) { write(read().filter((x) => x.s !== s)); },
  setQty(s, q) { const v = read(); const it = v.find((x) => x.s === s); if (it) { it.q = q; write(v); } },
  set(list) { write(list); },
  toggle(s) { if (this.has(s)) { this.remove(s); return false; } this.add(s); return true; },
  clear() { write([]); },
  subscribe(f) { subs.add(f); return () => subs.delete(f); },
};
