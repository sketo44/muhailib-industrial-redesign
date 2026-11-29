# Final review & polish — 2026-11-29

Restore point before this work: git tag `v1.0-proposal` (commit `2b68c51`). Work done on branch `polish/final-review`, merged into `main`.

## Problems found
1. Home figures showed "15 plants / 6 crushers" (from one official infographic) while the named lists contain 12 plants / 7 crushers.
2. Map headline said "six regions" while plants exist in five administrative regions (Ha’il has a crusher only).
3. Source codes (S1, S2, PDF, "S1 INFOGRAPHIC", site names after phone numbers) cluttered the interface.
4. Arabic number agreement errors: "5 مصنع · 3 كسارة", "1 مصنع", "0 كسارة"; English "1 plants".
5. Five products showed photos that did not match them (light-pole bases with tiles, battery rooms with block texture, etc.).
6. Quote list had no quantities and no way to edit them; RFQ forgot everything on refresh.
7. Services (quality control, mix design, fleet) were quoted in invented "visits".
8. RFQ labelled a plant "suggested for your city" / "nearest" without any distance data.
9. Holding the quantity "+" could keep auto-repeating (list re-rendered under the finger).
10. Toasts (and "Undo") were hidden behind the open quote drawer.
11. One-finger touch on the map blocked page scrolling on phones.
12. Map plant details were a flat list; no card per plant with products.
13. Project archive photos (300 px) were upscaled into large cards — visibly soft.
14. English hero word "foundations" overflowed at 360 px.
15. Accessibility (Lighthouse/axe): low-contrast labels (faded capability steps, faded rail cards, watermark), tooltip without name, quote buttons whose accessible name did not match visible text, `aria-pressed` on tabs, invalid `<dl>`, form fields hidden under the sticky header on focus.
16. Performance (mobile): page-intro curtain and hero image scale animation delayed first paint; rail scroll code forced layout on every frame; scrubbed parallax and word-splitting ran on phones; 1.3 s total blocking time.
17. `hreflang` links were relative (invalid).
18. Bug introduced and fixed during this pass: a `$$`→`$` substitution broke the counters init (caught by Lighthouse console audit; tests now wait past idle time).

## Fixed
All 18 items above. Details:
- **Content**: figures now = 4 published numbers + "12 plants named / 7 crushers named" with a note explaining the 15/6 infographic; map headline "Plants in five regions, crushers reaching Ha’il"; new **Sources & verification** page (`/ar/sources/`, `/en/sources/`) with every figure, every plant number per source, discrepancies, unverified items and asset ownership; Arabic counting helper (`count()` in `src/i18n.js`) used everywhere.
- **Map**: expandable plant cards (city, precision badge, products/services with links, all published numbers, Google Maps link, plant page, quote link) opened from the list or by tapping a pin; pins outside the selected region dim; smooth zoom to the plant; mobile: one finger scrolls the page until the map is zoomed, then drags it; panel scrolls into view; larger pin hit areas; test verifies every pin lies inside its region polygon.
- **Catalogue**: typographic plates for products without a matching photo; "In quote list" state only after a real add; quote drawer with quantity steppers + typed quantities, correct units (m³, pcs, m², t; services have no quantity), delete, clear + undo, persisted across pages and reloads; correct result counts and a clear empty state.
- **RFQ**: shared quantities with the quote list; session persistence (Back/refresh keep every field and the current step); error summary with links to fields; region-based plant list ("grouped by administrative region, not by distance"); explicit demo notice; edit links from the summary; still sends nothing.
- **Visual**: projects index is now an editorial list with sharp 128 px thumbnails; project galleries never upscale; hero type scale fixed for 360 px; contrast fixes.
- **Motion/performance**: hero entrance in CSS; below-the-fold motion initialised at idle time; low-power path on touch/narrow screens (fades instead of word-splitting, no scrubbed parallax); rail reads geometry once per frame; no intro curtain.

## Could not be verified (left as-is, documented on /sources/)
Final plant/crusher count; exact locations of 6 plants; which products each plant makes; product sizes/grades/specs; project years/volumes/owners; ISO 9001 certificate; official client list; whether S2's "Riyadh plant" is S1's Al-Sulay plant (inferred).

## Tests (Playwright, Firefox 159 only)
`PW_PORT=<preview port> PW_FIREFOX=<firefox.exe> npm test` → **52 passed**, 0 failed (26 tests × desktop 1440×900 and mobile 390×844 touch), against the production build:
- every page (98 language pages + root + 404): status, one h1, lang/dir, noindex, disclaimer, no broken images, no overflow, no console errors (after idle-time init)
- every internal link / image / srcset / lightbox target → 200
- language switch, desktop nav, mobile menu (open/navigate/Escape)
- map: tooltip, region focus + zoom, pin → plant card, accordion, zoom controls, keyboard; pin-in-region geometry check
- catalogue: filters, URL state, search, empty state, plates, add/"in list" state, drawer
- quote list: quantity +/−/typed, services without quantity, delete, clear/undo, persistence across pages + reload, quantities carried into RFQ
- RFQ: validation + error summary, units, back keeps data, refresh restores step and fields, region list without "nearest", summary edit links, short tap does not submit, hold submits, no external requests
- contact demo form (no POST), region tabs
- reduced motion, Arabic fonts/no clipped headings, load budget
- responsive sweep at 360, 390, 430, 768, 1024, 1440, 1920 px on 7 key pages: no horizontal overflow, nothing outside the viewport, no tap target under 32 px, menu/nav usable
- axe (WCAG 2.1 AA, serious/critical) on 8 key pages: 0 violations
Note: under 4 parallel workers on one local preview server two tests were flaky (connection refused / click before script init); fixed with a readiness flag and 2 workers.

## Performance (Lighthouse 12, Chromium, simulated mobile / desktop)
Before/after figures are recorded below in "Live results" (measured on the published site).

## Remaining
- Lighthouse SEO is intentionally low: every page is `noindex` (requested).
- Mobile Lighthouse LCP is bounded by simulated slow-4G + 4× CPU on a dark full-bleed hero image; real unthrottled LCP ≈ 0.8 s.
- GitHub Pages cache headers (10 min) cannot be changed on Pages.
- Logo, official photos and certificate images are the group’s property, published in a public repository for this proposal only (credited, noindex); replace or remove before any wider distribution if the group has not approved it.
- Smooth-scroll library (e.g. Lenis) deliberately not added: native scrolling keeps input latency, accessibility and the map’s wheel/touch handling intact.

## Live results (https://sketo44.github.io/muhailib-industrial-redesign/)
Lighthouse 12 (Chromium, default simulated throttling). "Before" = v1.0 live site; "After" = this release on the live site.

| Page | Mode | Perf before → after | A11y before → after | LCP before → after | TBT before → after | CLS before → after |
|---|---|---|---|---|---|---|
| /ar/ | mobile | 58 → 88–96 (2 runs) | 93 → 100 | 4.1 s → 2.6–3.4 s | 1,330 → 0–52 ms | 0 → 0 |
| /ar/ | desktop | 98 → 99 | 93 → 100 | 0.84 → 0.86 s | 92 → 1 ms | 0.056 → 0.032 |
| /ar/factories/ | mobile | 76 → 96 | 92 → 100 | 2.9 s → 2.0 s | 763 → 187 ms | 0 → 0 |
| /ar/factories/ | desktop | 99 → 99 | 92 → 100 | 0.82 → 0.79 s | 0 → 0 ms | 0.010 → 0.013 |
| /ar/products/ | mobile | — → 95–99 | — → 100 | — → 1.9–2.6 s | — → 0–62 ms | — → 0 |
| /ar/quote/ | mobile | — → 94 | — → 100 | — → 3.1 s | — → 0 ms | — → 0 |
Best practices 100 everywhere. SEO 54 → 63 (capped by the intentional `noindex`).
\All “after” values re-measured on the live site after the final deploy; mobile Lighthouse varies between runs on a CDN, so ranges are shown.

Firefox tests against the live site: **52 passed / 52**; live home DOMContentLoaded ≈ 0.85 s.
