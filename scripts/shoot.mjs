// Full-page Firefox screenshots for visual review.
// Usage: node scripts/shoot.mjs <baseUrl> <outDir> <w>x<h> path1 path2 ...
import { firefox } from '@playwright/test';
import fs from 'node:fs';

const [base, out, size, ...paths] = process.argv.slice(2);
const [w, h] = size.split('x').map(Number);
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch(process.env.PW_FIREFOX ? { executablePath: process.env.PW_FIREFOX } : {});
const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: false });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));
for (const p of paths) {
  await page.goto(base + p, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  // scroll through so scroll-triggered reveals fire
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += Math.round(h * 0.7)) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(160); }
  await page.waitForTimeout(1400);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  const name = (p.replace(/^\/|\/$/g, '').replace(/[\/]/g, '_') || 'root') + `-${w}.png`;
  await page.screenshot({ path: `${out}/${name}`, fullPage: true });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log(name, 'overflowX=', overflow);
}
console.log('errors:', errors.length ? errors : 'none');
await browser.close();
