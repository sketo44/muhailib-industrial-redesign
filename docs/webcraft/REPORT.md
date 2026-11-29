# Delivery report — MGC redesign proposal

## What was built
- Astro 7 static site, Arabic (RTL, default) + English (LTR), 98 generated HTML files (48 pages × 2 languages + language redirect + 404).
- Pages: Home, About, History, Products (filterable catalogue) + 16 product pages, Plants & Branches (interactive map + directory) + 12 plant pages, Projects + 9 project pages, Quality & Certification, News, Request a Quote (5-step demo), Contact (demo form + regional routing), Careers (demo form).
- Interactive SVG map built from Natural Earth (public domain) boundaries: hover tooltips, click-to-focus regions with animated zoom, plant pins (exact vs approximate), region panels with phones and map links, wheel/button zoom, drag pan, two-finger pinch, keyboard access, deep links (`#region=SA-05`).
- Quote list (localStorage only) shared across pages, drawer, toasts; RFQ with odometer quantity steppers, plant suggestion by city, validation, summary and hold-to-confirm submit. Nothing is sent anywhere.

## Stack & licences
Astro (MIT), GSAP + ScrollTrigger + Flip (GSAP no-charge licence), Fontsource fonts (OFL), UI Moments adapted controls (MIT, credited in `src/scripts/uim.js` and `THIRD_PARTY_NOTICES.md`), Natural Earth (public domain). No paid services.

## Interactions used (and where)
Cinematic hero push-in + parallax · word-by-word text reveal on headings · image clip reveal · animated counters · magnetic buttons · tilt + follow-the-light on certificates/cards/map panel · 3D cover-flow product rail with progress · morphing (condensing) header · full-screen staggered mobile menu · page curtain / native view transitions · FLIP product filters · skeleton image loading · toasts · lightbox with zoom/pan/pinch/swipe · sticky scrollytelling capabilities · cursor-following project image · UI Moments odometer stepper + hold-to-confirm · copy-to-clipboard. All honour `prefers-reduced-motion`.

## Tests (Playwright 1.65, Firefox 159, run 2026-11-29)
`npm test` → **24 passed** (12 tests × desktop 1440×900 and mobile 390×844 with touch):
1. All 96 language pages: HTTP 200, exactly one `h1`, correct `lang`/`dir`, `noindex` meta, disclaimer present, no broken images, no horizontal overflow, zero console errors / failed requests.
2. Every internal link, image `src`/`srcset` and lightbox target in `dist/` returns 200.
3. Language switch keeps the same page. 4. Desktop nav / mobile menu (open, navigate, Escape).
5. Map: tooltip, region select + zoom, pin highlight, reset, zoom-in, keyboard Enter.
6. Catalogue: category/application filters, URL state, search, empty state, add-to-quote, drawer.
7. Product page lightbox + quote CTA prefill. 8. RFQ: validation, odometer, exact entry, plant suggestion, phone validation, summary, short tap does not submit, hold submits, no external requests.
9. Contact demo form validation, no POST, region tabs. 10. Reduced motion shows final counter values and visible content.
11. Arabic fonts loaded, no clipped headings. 12. Home load on local preview: DOMContentLoaded ≈ 2.3 s under 4 parallel workers, ≈ 0.6–0.8 MB transferred.

Screenshots: `docs/webcraft/screenshots/` (desktop, tablet, mobile; AR + EN), reviewed visually; issues found and fixed: oversized logo in Firefox, unsized icons, overlapping stat numbers, nav wrapping, images not filling frames, repeated product images, mobile overflow from long tags, map legend crowding.

Not run: axe automated accessibility scan, Lighthouse, real-device testing, Safari/Chrome (Firefox only, as requested). The default Playwright Firefox download (build 1572) was blocked from launching on this machine, so an already-installed Playwright Firefox 159 build (1578) was used via `PW_FIREFOX`.

## Content honesty
See `facts.md`. No specifications, sizes, strengths, capacities, client logos, testimonials or dates were invented. Missing items are stated on the pages as review notes. Differences between the two official sites are listed in `facts.md` and on the plants page.

## Assets
Official logo/photos/certificates are the group's property, used only to present this proposal (credited on every image). Cinematic images supplied with the brief are labelled "illustrative — not an MGC site". Original source images are not committed (`source-assets/` is git-ignored).

## Recommended next steps
Confirm plant list, numbers and coordinates; supply high-resolution project photos and certificate PDFs; publish product dimensions/grades; connect the RFQ to a CRM/email endpoint; run an axe/Lighthouse pass on the hosting environment.

## Deployment (verified 2026-11-29)
- Repository: https://github.com/sketo44/muhailib-industrial-redesign (public)
- Live site: https://sketo44.github.io/muhailib-industrial-redesign/ (GitHub Actions → GitHub Pages)
- The same 24 Firefox tests were re-run against the live URL: **24 passed**; live home page DOMContentLoaded ≈ 0.9 s, ≈ 0.56–0.73 MB transferred.
- Indexing: every page has `noindex, nofollow`; `robots.txt` disallows all. Note that GitHub Pages is public — anyone with the link can open it.
