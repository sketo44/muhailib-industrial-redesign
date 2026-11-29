// Final-polish checks: content honesty, responsive sweep, quote list, RFQ persistence, map details, accessibility.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import { geoContains } from 'd3-geo';
import { factories } from '../src/data/factories.js';

test.describe.configure({ mode: 'parallel' });

test('content: no unverified 15/6 headline, no inline source codes, correct Arabic counts', async ({ page }) => {
  for (const p of ['ar/', 'ar/factories/', 'ar/products/ready-mix-concrete/', 'ar/factories/unaizah/', 'en/', 'en/factories/']) {
    await page.goto(p);
    const text = await page.locator('main').innerText();
    // source codes only live on /sources/
    expect(text, `${p} shows source codes`).not.toMatch(/\bS1\b|\bS2\b|S1 INFOGRAPHIC/);
    expect(text).not.toMatch(/mgcgroup-sa\.com\s*$/m);
    // Arabic number agreement
    expect(text, `${p} bad Arabic count`).not.toMatch(/\b([3-9]|10) (مصنع|كسارة)\b|\b1 (مصنع|كسارة)\b|\b2 (مصنع|كسارة)\b/);
    expect(text).not.toMatch(/\b1 plants\b|\b1 crushers\b/);
  }
  await page.goto('ar/');
  const stats = await page.locator('.stats').innerText();
  expect(stats).not.toMatch(/\b15\b/);
  expect(stats).toContain('12');
  await expect(page.locator('#atlas-title')).toContainText('خمس مناطق');
  await page.goto('ar/sources/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('main')).toContainText('15 مصنعًا و6 كسارات');
  await expect(page.locator('table.data').nth(1).locator('tbody tr')).toHaveCount(factories.length + 1);
});

test('map data: every plant pin lies inside its stated region polygon', async () => {
  const regions = JSON.parse(fs.readFileSync('data/sa-regions.json', 'utf8'));
  // data/*.json are RFC 7946 (CCW) — rewind for d3-geo
  for (const f of regions.features) { const g = f.geometry; for (const p of g.type === 'Polygon' ? [g.coordinates] : g.coordinates) for (const r of p) r.reverse(); }
  const wrong = [];
  for (const fac of factories.filter((x) => x.lat != null)) {
    const region = regions.features.find((r) => r.properties.iso_3166_2 === fac.region);
    if (!geoContains(region, [fac.lng, fac.lat])) wrong.push(`${fac.slug} not in ${fac.region}`);
  }
  expect(wrong).toEqual([]);
});

const widths = [360, 390, 430, 768, 1024, 1440, 1920];
for (const w of widths) {
  test(`responsive ${w}px: no overflow, nav usable, key pages`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 800 ? 820 : 900 }, hasTouch: w < 800 });
    const page = await ctx.newPage();
    const base = 'http://localhost:' + (process.env.PW_PORT || '4322') + '/muhailib-industrial-redesign/';
    for (const p of ['ar/', 'en/', 'ar/factories/', 'ar/products/', 'ar/quote/', 'ar/sources/', 'en/products/interlock/']) {
      await page.goto(base + p);
      const r = await page.evaluate(() => {
        const over = [...document.querySelectorAll('main *')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > innerWidth + 1 || b.left < -1) && !e.closest('.rail__track, .table-wrap, .cta-band, .footer-mega, .hero__media'); }).slice(0, 3).map((e) => e.className || e.tagName);
        const small = [...document.querySelectorAll('main button:not(.sr-only), main a.btn')].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.height < 32 || b.width < 32); }).slice(0, 3).map((e) => e.textContent.trim().slice(0, 20));
        return { scroll: document.documentElement.scrollWidth - document.documentElement.clientWidth, over, small };
      });
      expect(r.scroll, `${p} @${w} horizontal overflow`).toBeLessThanOrEqual(1);
      expect(r.over, `${p} @${w} elements outside viewport`).toEqual([]);
      expect(r.small, `${p} @${w} small tap targets`).toEqual([]);
    }
    await page.goto(base + 'ar/');
    if (w < 1180) {
      await page.locator('[data-menu-open]').click();
      await expect(page.locator('[data-menu] nav a').first()).toBeVisible();
      await page.keyboard.press('Escape');
    } else await expect(page.locator('.nav')).toBeVisible();
    await ctx.close();
  });
}

test('quote list: "added" only after adding, quantities editable, delete, persists across pages and reload', async ({ page }) => {
  await page.goto('ar/products/');
  const btn = page.locator('.add-quote[data-slug="interlock"]');
  await expect(btn.locator('[data-state="on"]')).toBeHidden();
  await expect(btn.locator('[data-state="off"]')).toBeVisible();
  await btn.click();
  await expect(btn.locator('[data-state="on"]')).toBeVisible();
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  await page.locator('.add-quote[data-slug="ready-mix-concrete"]').click();
  await page.locator('.add-quote[data-slug="quality-control"]').click();
  // navigate away and back: state kept
  await page.goto('ar/about/');
  await expect(page.locator('[data-quote-count]').first()).toHaveText('3');
  await page.locator('.quote-pill').click();
  const rows = page.locator('[data-drawer] .q-item');
  await expect(rows).toHaveCount(3);
  const rmc = page.locator('[data-q-slug="ready-mix-concrete"]');
  await expect(rmc.locator('input')).toHaveValue('50');
  await rmc.locator('[data-q="1"]').click();
  await expect(rmc.locator('input')).toHaveValue('55');
  await rmc.locator('input').fill('240');
  await rmc.locator('input').press('Tab');
  await expect(page.locator('[data-q-slug="quality-control"] input')).toHaveCount(0); // services: no quantity
  await page.locator('[data-q-slug="interlock"] .q-del').click();
  await expect(rows).toHaveCount(2);
  await page.reload();
  await expect(page.locator('[data-quote-count]').first()).toHaveText('2');
  // quantities carry into the RFQ
  await page.goto('ar/quote/');
  await expect(page.locator('[data-rfq][data-ready]')).toHaveCount(1);
  await expect(page.locator('input[value="ready-mix-concrete"]')).toBeChecked();
  await page.locator('[data-next]').click();
  await expect(page.locator('.rfq-line').first().locator('.odo__reels')).toHaveAttribute('aria-valuenow', '240');
  // clear + undo
  await page.locator('.quote-pill').click();
  await page.locator('[data-clear-quote]').click();
  await expect(page.locator('[data-quote-count]').first()).toHaveText('0');
  await page.locator('[data-undo-clear]').click();
  await expect(page.locator('[data-quote-count]').first()).toHaveText('2');
});

test('catalogue: no-result state, plates for products without photos, image/name match', async ({ page }) => {
  await page.goto('en/products/');
  await page.locator('[data-search]').fill('xyz-not-a-product');
  await expect(page.locator('[data-empty]')).toBeVisible();
  await expect(page.locator('[data-count-text]')).toHaveText('0 results');
  await page.locator('[data-reset]').click();
  await expect(page.locator('[data-count-text]')).toHaveText('16 results');
  for (const slug of ['battery-rooms', 'light-pole-bases', 'volcanic-block', 'insulated-block', 'safety-barriers']) {
    await expect(page.locator(`[data-product="${slug}"] .plate`)).toBeVisible();
  }
  await page.goto('ar/products/light-pole-bases/');
  await expect(page.locator('.plate--large')).toBeVisible();
});

test('RFQ: back keeps data, refresh restores, error summary, region listing without "nearest", demo notice', async ({ page }) => {
  await page.goto('en/quote/');
  await expect(page.locator('[data-rfq][data-ready]')).toHaveCount(1);
  await expect(page.locator('.demo-flag')).toContainText('will not be sent');
  await page.locator('[data-next]').click();
  await expect(page.locator('[data-err-summary]')).toBeVisible();
  await page.locator('input[value="hollow-block"]').check({ force: true });
  await page.locator('input[value="mix-design"]').check({ force: true });
  await page.locator('[data-next]').click();
  await expect(page.locator('.rfq-line')).toHaveCount(2);
  await expect(page.locator('.rfq-line').nth(0)).toContainText('pcs');
  await expect(page.locator('.rfq-line').nth(1).locator('.odo')).toHaveCount(0); // service
  await page.locator('[data-next]').click();
  await page.selectOption('#city', 'tabuk');
  await expect(page.locator('[data-plants]')).toContainText('not by distance');
  await expect(page.locator('[data-plants]')).not.toContainText(/nearest|suggested/i);
  await expect(page.locator('[data-plants] input[name=plant]')).toHaveCount(4); // sales + 3 Tabuk-region plants
  const neom = page.locator('[data-plants] input[value="neom"]');
  await expect(async () => { await neom.check({ force: true }); await expect(neom).toBeChecked({ timeout: 500 }); }).toPass({ timeout: 5000 });
  await page.selectOption('#ptype', 'infrastructure');
  await page.fill('#details', 'Road works package');
  await page.locator('[data-next]').click();
  await page.fill('#name', 'A Tester');
  // back keeps data
  await page.locator('[data-prev]').click();
  await expect(page.locator('#details')).toHaveValue('Road works package');
  await expect(page.locator('[data-plants] input[value="neom"]')).toBeChecked();
  // refresh restores step + fields
  await page.reload();
  await expect(page.locator('[data-step="2"]')).toBeVisible();
  await expect(page.locator('#city')).toHaveValue('tabuk');
  await expect(page.locator('[data-plants] input[value="neom"]')).toBeChecked();
  await page.locator('[data-next]').click();
  await expect(page.locator('#name')).toHaveValue('A Tester');
  await page.fill('#company', 'Co');
  await page.fill('#phone', '0551234567');
  await page.locator('input[name=consent]').check({ force: true });
  await page.locator('[data-next]').click();
  await expect(page.locator('[data-summary]')).toContainText('Tabuk');
  await expect(page.locator('[data-summary]')).toContainText('NEOM');
  // edit from the summary jumps back
  await page.locator('[data-goto="2"]').click();
  await expect(page.locator('[data-step="2"]')).toBeVisible();
});

test('map: plant card opens from pin and list, shows products and contacts', async ({ page }) => {
  await page.goto('ar/factories/');
  await page.locator('[data-select-region="SA-05"]').first().click();
  await page.waitForTimeout(1100); // let the region zoom finish
  await page.locator('[data-pin="buraydah-south"]').click({ force: true });
  const card = page.locator('[data-region-panel="SA-05"] [data-fac="buraydah-south"]');
  await expect(card.locator('[data-fac-toggle]')).toHaveAttribute('aria-expanded', 'true');
  await expect(card.locator('[data-fac-body]')).toBeVisible();
  await expect(card).toContainText('0546766805');
  await expect(card.locator('a[href*="/products/ready-mix-concrete/"]')).toHaveCount(1);
  await page.locator('[data-region-panel="SA-05"] [data-fac="unaizah"] [data-fac-toggle]').click();
  await expect(page.locator('[data-region-panel="SA-05"] [data-fac="unaizah"] [data-fac-body]')).toBeVisible();
  await expect(card.locator('[data-fac-toggle]')).toHaveAttribute('aria-expanded', 'false');
});

test('accessibility: axe finds no serious or critical issues on key pages', async ({ page }) => {
  test.setTimeout(120_000);
  const out = [];
  for (const p of ['ar/', 'en/', 'ar/factories/', 'ar/products/', 'ar/products/interlock/', 'ar/quote/', 'ar/contact/', 'ar/sources/']) {
    await page.goto(p);
    await page.waitForTimeout(400);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).exclude('.atlas__svg').analyze();
    for (const v of r.violations.filter((v) => ['serious', 'critical'].includes(v.impact))) out.push(`${p} ${v.id}: ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`);
  }
  expect(out, out.join('\n')).toEqual([]);
});
