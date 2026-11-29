import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

// Every built page, discovered from dist/
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name === 'index.html' ? [path.join(d, e.name)] : []));
const pages = walk('dist').map((f) => path.relative('dist', path.dirname(f)).replace(/\\/g, '/')).filter((p) => p).map((p) => p + '/').sort();

const watch = (page) => {
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  return errors;
};

test.describe('every page', () => {
  test('all pages load without console errors, broken assets or horizontal overflow', async ({ page }) => {
    test.setTimeout(pages.length * 9000);
    const errors = watch(page);
    const problems = [];
    for (const p of pages) {
      const res = await page.goto(p, { waitUntil: 'load' });
      await page.waitForTimeout(700); // let idle-time motion setup run so its errors are caught
      if (!res || res.status() !== 200) problems.push(`${p} status ${res?.status()}`);
      const info = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        h1: document.querySelectorAll('h1').length,
        lang: document.documentElement.lang, dir: document.documentElement.dir,
        robots: document.querySelector('meta[name=robots]')?.content || '',
        disclaimer: !!document.querySelector('.demo-ribbon'),
        brokenImgs: [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('loading') !== 'lazy').map((i) => i.src),
      }));
      if (info.overflow > 1) problems.push(`${p} overflowX ${info.overflow}`);
      if (info.h1 !== 1) problems.push(`${p} h1 count ${info.h1}`);
      if (!info.robots.includes('noindex')) problems.push(`${p} missing noindex`);
      if (!info.disclaimer) problems.push(`${p} missing disclaimer`);
      if (info.brokenImgs.length) problems.push(`${p} broken images ${info.brokenImgs.join(',')}`);
      const expectedLang = p.startsWith('en/') ? 'en' : 'ar';
      if (info.lang !== expectedLang || info.dir !== (expectedLang === 'ar' ? 'rtl' : 'ltr')) problems.push(`${p} lang/dir ${info.lang}/${info.dir}`);
    }
    expect(problems, problems.join('\n')).toEqual([]);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('every internal link and asset resolves', async ({ request }) => {
    test.setTimeout(240_000);
    const base = '/muhailib-industrial-redesign/';
    const targets = new Set();
    for (const p of pages) {
      const html = fs.readFileSync(path.join('dist', p, 'index.html'), 'utf8');
      for (const m of html.matchAll(/(?:href|src|data-full)="([^"#?]+)/g)) if (m[1].startsWith(base)) targets.add(m[1]);
      for (const m of html.matchAll(/srcset="([^"]+)"/g)) m[1].split(',').forEach((s) => { const u = s.trim().split(' ')[0]; if (u.startsWith(base)) targets.add(u); });
    }
    const bad = [];
    for (const u of targets) { const r = await request.get('http://localhost:' + (process.env.PW_PORT || '4322') + '' + u); if (r.status() !== 200) bad.push(`${r.status()} ${u}`); }
    expect(bad, bad.join('\n')).toEqual([]);
    expect(targets.size).toBeGreaterThan(100);
  });
});

test('language switch keeps the same page', async ({ page }) => {
  await page.goto('ar/products/interlock/');
  await page.locator('[data-lang-switch]').click();
  await expect(page).toHaveURL(/\/en\/products\/interlock\/$/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('h1')).toContainText('Interlock');
});

test('main navigation (desktop) or menu (mobile) reaches every section', async ({ page }, info) => {
  await page.goto('ar/');
  const mobile = info.project.name.includes('mobile');
  for (const [href, re] of [['/ar/about/', /about/], ['/ar/factories/', /factories/], ['/ar/quality/', /quality/]]) {
    if (mobile) {
      await page.locator('[data-menu-open]').click();
      await expect(page.locator('[data-menu]')).toHaveAttribute('data-open', '');
      await page.locator(`[data-menu] nav a[href$="${href}"]`).click();
    } else {
      await page.locator(`.nav a[href$="${href}"]`).click();
    }
    await expect(page).toHaveURL(re);
    await expect(page.locator('h1')).toBeVisible();
  }
  if (mobile) {
    await page.locator('[data-menu-open]').click();
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-menu]')).not.toHaveAttribute('data-open', '');
  }
});

test('factory map: hover info, click region, pin, zoom controls', async ({ page }, info) => {
  await page.goto('ar/factories/');
  const qassim = page.locator('.region[data-iso="SA-05"]');
  await qassim.scrollIntoViewIfNeeded();
  if (!info.project.name.includes('mobile')) {
    await qassim.hover({ force: true });
    await expect(page.locator('[data-tip]')).toHaveAttribute('data-show', '');
    await expect(page.locator('[data-tip] b')).toContainText('القصيم');
  }
  await page.locator('[data-select-region="SA-05"]').first().click();
  const panel = page.locator('[data-region-panel="SA-05"]');
  await expect(panel).toBeVisible();
  await expect(panel.locator('[data-fac]')).toHaveCount(5);
  await expect(qassim).toHaveClass(/selected/);
  await page.waitForTimeout(1100);
  const vb = await page.locator('[data-svg]').getAttribute('viewBox');
  expect(vb).not.toBe('0 0 1000 860'); // zoomed into the region
  await page.locator('[data-pin="buraydah-almanar"]').click({ force: true });
  await expect(page.locator('[data-pin="buraydah-almanar"]')).toHaveClass(/on/);
  await page.locator('[data-zoom="reset"]').click();
  await page.waitForTimeout(1100);
  await expect(page.locator('[data-region-panel="overview"]')).toBeVisible();
  await page.locator('[data-zoom="in"]').click();
  await page.waitForTimeout(700);
  expect(await page.locator('[data-svg]').getAttribute('viewBox')).not.toBe('0 0 1000 860');
  // keyboard access
  await page.locator('.region[data-iso="SA-07"]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-region-panel="SA-07"]')).toBeVisible();
  await expect(page.locator('[data-region-panel="SA-07"] [data-fac]')).toHaveCount(3);
});

test('product catalogue filters, search and quote list', async ({ page }) => {
  await page.goto('en/products/');
  const visible = () => page.locator('.p-grid .p-card:not([hidden])');
  await expect(visible()).toHaveCount(16);
  await page.locator('[data-filter-cat="blocks"]').click();
  await expect(visible()).toHaveCount(4);
  await expect(page).toHaveURL(/cat=blocks/);
  await page.locator('[data-filter-cat="all"]').click();
  await page.locator('[data-filter-app="landscape"]').click();
  expect(await visible().count()).toBeGreaterThan(0);
  await page.locator('[data-reset]').click();
  await page.locator('[data-search]').fill('interlock');
  await expect(visible()).toHaveCount(1);
  await page.locator('[data-search]').fill('zzzz');
  await expect(page.locator('[data-empty]')).toBeVisible();
  await page.locator('[data-reset]').click();
  await expect(visible()).toHaveCount(16);
  // add to quote list
  await page.locator('.add-quote[data-slug="interlock"]').click();
  await expect(page.locator('.toast')).toBeVisible();
  await expect(page.locator('[data-quote-count]').first()).toHaveText('1');
  await page.locator('.quote-pill').click();
  await expect(page.locator('[data-drawer]')).toBeVisible();
  await expect(page.locator('.q-item')).toHaveCount(1);
  await page.locator('[data-close-drawer]').click();
});

test('product page: lightbox zoom and quote CTA', async ({ page }) => {
  await page.goto('ar/products/ready-mix-concrete/');
  await page.locator('.zoomable').first().click();
  await expect(page.locator('.lightbox')).toBeVisible();
  await expect(page.locator('.lightbox__count')).toHaveText('1 / 4');
  await page.locator('[data-lb="next"]').click();
  await expect(page.locator('.lightbox__count')).toHaveText('2 / 4');
  await page.keyboard.press('Escape');
  await page.locator(`a[href$="/quote/?p=ready-mix-concrete"]`).click();
  await expect(page.locator('input[name=products][value="ready-mix-concrete"]')).toBeChecked();
});

test('RFQ: validation, plant suggestion, review and hold-to-confirm', async ({ page }) => {
  const requests = [];
  page.on('request', (r) => { if (!r.url().startsWith('http://localhost:' + (process.env.PW_PORT || '4322') + '')) requests.push(r.url()); });
  await page.goto('en/quote/');
  await expect(page.locator('[data-rfq][data-ready]')).toHaveCount(1);
  const next = page.locator('[data-next]');
  await next.click();
  await expect(page.locator('[data-err="products"]')).not.toBeEmpty();
  await page.locator('input[value="ready-mix-concrete"]').check({ force: true });
  await page.locator('input[value="hollow-block"]').check({ force: true });
  await next.click();
  await expect(page.locator('.rfq-line')).toHaveCount(2);
  const reels = page.locator('.rfq-line').first().locator('.odo__reels');
  await expect(reels).toHaveAttribute('aria-valuenow', '50');
  await page.locator('.rfq-line').first().locator('button[data-d="1"]').click();
  await expect(reels).toHaveAttribute('aria-valuenow', '55');
  await page.locator('.rfq-line').first().locator('.qty-exact').fill('120');
  await page.locator('.rfq-line').first().locator('.qty-exact').press('Tab');
  await expect(reels).toHaveAttribute('aria-valuenow', '120');
  await next.click();
  await next.click(); // invalid
  await expect(page.locator('[data-err="city"]')).not.toBeEmpty();
  await page.selectOption('#city', 'buraydah');
  await expect(page.locator('[data-plants] input[name=plant]')).toHaveCount(6); // sales + 5 Qassim plants
  await page.selectOption('#ptype', 'industrial');
  await page.fill('#details', 'Warehouse foundation pour in Buraydah');
  await next.click();
  await page.fill('#name', 'Test User');
  await page.fill('#company', 'Test Co');
  await page.fill('#phone', '12345');
  await next.click();
  await expect(page.locator('[data-err="phone"]')).toContainText('Saudi');
  await page.fill('#phone', '0500000000');
  await page.locator('input[name=consent]').check({ force: true });
  await next.click();
  await expect(page.locator('[data-summary]')).toContainText('120');
  await expect(page.locator('[data-summary]')).toContainText('Buraydah');
  // a short tap must NOT submit
  const hold = page.locator('[data-hold]');
  await hold.click();
  await expect(page.locator('[data-success]')).toBeHidden();
  // press and hold
  const box = await hold.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(1400);
  await page.mouse.up();
  await expect(page.locator('[data-success]')).toBeVisible();
  await expect(page.locator('[data-ref]')).toHaveText(/^DEMO-/);
  expect(requests, 'no external requests from the demo form').toEqual([]);
});

test('contact demo form validates and never posts', async ({ page }) => {
  let posted = false;
  page.on('request', (r) => { if (r.method() === 'POST') posted = true; });
  await page.goto('ar/contact/');
  await page.locator('[data-demo-form] button[type=submit]').click();
  await expect(page.locator('#c-name')).toHaveAttribute('aria-invalid', 'true');
  await page.fill('#c-name', 'اختبار');
  await page.fill('#c-phone', '0551234567');
  await page.selectOption('#c-topic', { index: 1 });
  await page.fill('#c-msg', 'رسالة اختبار للنموذج التجريبي');
  await page.locator('[data-demo-form] button[type=submit]').click();
  await expect(page.locator('[data-ok]')).toBeVisible();
  await page.locator('[data-region-tab="SA-07"]').click();
  await expect(page.locator('[data-region-panel-c="SA-07"]')).toBeVisible();
  expect(posted).toBe(false);
});

test('motion: counters animate and reduced motion shows final values', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto('http://localhost:' + (process.env.PW_PORT || '4322') + '/muhailib-industrial-redesign/ar/');
  await page.locator('.stats').scrollIntoViewIfNeeded();
  await expect(page.locator('.counter').nth(1)).toHaveText('2,500,000');
  const fade = await page.locator('.fade-up').first().evaluate((e) => getComputedStyle(e).opacity);
  expect(fade).toBe('1');
  await ctx.close();
});

test('arabic text renders with Arabic fonts and no clipped headings', async ({ page }) => {
  await page.goto('ar/');
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family).join('|'));
  expect(fonts).toMatch(/Alexandria|IBM Plex Sans Arabic/);
  const clipped = await page.evaluate(() => [...document.querySelectorAll('h1, h2, h3')].filter((h) => !h.classList.contains('sr-only')).filter((h) => h.scrollWidth > h.clientWidth + 2).map((h) => h.textContent.trim().slice(0, 40)));
  expect(clipped).toEqual([]);
});

test('load performance budget (local production build)', async ({ page }) => {
  await page.goto('ar/', { waitUntil: 'load' });
  const nav = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { dcl: n.domContentLoadedEventEnd, load: n.loadEventEnd, bytes: performance.getEntriesByType('resource').reduce((a, r) => a + (r.transferSize || 0), 0) + n.transferSize }; });
  console.log('home perf', JSON.stringify(nav));
  // Local astro preview serves uncompressed files and shares CPU with a parallel worker;
  // the published site (gzip, CDN) measures ~0.9-1.1 s. Budget here guards against regressions only.
  expect(nav.dcl).toBeLessThan(3000);
  expect(nav.bytes).toBeLessThan(3_500_000);
});
