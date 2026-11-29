# Al-Muhaylib Group (MGC) — Industrial redesign proposal

> ⚠️ **Unofficial design proposal.** This is not the official website of شركة مجموعة المهيلب للمنتجات الأسمنتية.
> All forms are demos and send no data. Pages are marked `noindex` and `robots.txt` disallows crawling.

Bilingual (Arabic RTL default / English LTR) static site built with Astro + GSAP. 49 pages per language (incl. Sources & verification):
home, about, history, product catalogue + 16 product pages, plants & branches + 12 plant pages with an interactive SVG map,
projects + 9 project pages, quality & certification, news, contact, careers, and a 5-step request-for-quotation demo.

## Run
```sh
npm install
npm run dev        # http://localhost:4321/muhailib-industrial-redesign/
npm run build      # static output in dist/
npm test           # Playwright (Firefox, desktop + mobile) against `astro preview`
```
If Playwright's own Firefox download cannot launch, point the tests at another Playwright Firefox build: `PW_FIREFOX=/path/to/firefox.exe npm test`.

Regenerate data/assets (optional; source images are not committed):
- `npm run map` — projects `data/sa-*.json` (Natural Earth, simplified with mapshaper) to `src/data/map.generated.json`
- `npm run assets` — WebP/AVIF responsive images into `public/media` from `source-assets/`

## Where things live
- `src/data/content.js`, `src/data/factories.js` — every business fact, each with its source
- `src/components/SaudiMap.astro`, `src/scripts/map.js` — interactive map
- `src/scripts/uim.js` — controls adapted from UI Moments (MIT)
- `docs/webcraft/` — fact sheet, direction, delivery report, final review, screenshots
- `/ar/sources/` page — every figure, plant number and discrepancy with its source
- `THIRD_PARTY_NOTICES.md` — licences and asset ownership
