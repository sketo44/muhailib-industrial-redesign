# Fact sheet — Al-Muhaylib Group (MGC)

Sources (crawled 2026-11-29):
- **S1** https://mgcgroup-sa.com/ (WordPress, AR + EN via TranslatePress; 120 pages crawled, ~100 are blog posts)
- **S2** https://almuhailibgroup.com.sa/ar/ (single-page site builder)
- **PDF** company profile linked from S2: `/images/document/11188175/PROFILEprint.pdf` (12 pages)
- **CERT** certificate images published on S1 (15 images, read visually)

| Fact | Value | Source |
|---|---|---|
| Legal name (AR) | شركة مجموعة المهيلب للمنتجات الأسمنتية | S1, S2, PDF, CERT |
| Name (EN) | Al-Muhaylib Group Co. for Cement Products (also "Al-Muhaylib Group Company For Cement Products" on ISO certs) | PDF, CERT |
| Abbreviation | MGC | S1 |
| Founded | 1976 | S1, S2, PDF |
| Owner | Sheikh Ibrahim bin Mohammed Al-Muhaylib and his sons | S2, PDF |
| Chairman | إبراهيم محمد المهيلب | S1 (about) |
| Employees | 2,000+ | S1, S2, PDF |
| Concrete supplied annually | 2,500,000 m (displayed as "2,500,000m") | S1 |
| Quality certificates | 50+ | S1 |
| Years in market | 40+ | S1 |
| Plants / crushers (infographic) | 15 plants, 6 crushers | S1 infographic image |
| HQ address | 4468, 8044, Ar Rayan, Buraydah 52379 — "القصيم بريدة 5707 حي الريان غرب طريق الإمام البخاري" | S1, S2 |
| Sales / WhatsApp | +966573797615 | S1 |
| Complaints | +966163810271 ext. 117 | S2 |
| Profile phone | +966 16 3810363 | PDF |
| Email | Info@almuhailibgroup.com.sa | S1, PDF |
| LinkedIn | linkedin.com/company/almuhylib-group-co-for-cement-products | S2 |
| NEOM | Plants in NEOM area; took part in NEOM / THE LINE infrastructure | S2, PDF |
| ISO 14001:2015 | SISTEMA-KSA/AMG-E20434, initial 27.01.2025, issued 29.01.2026, expires 26.01.2027 | CERT |
| ISO 45001:2018 | SISTEMA-KSA/AMG-O20435, same dates | CERT |
| SASO Quality Mark | Licence 20240621731, ready-mixed concrete, SASO ASTM C94M:2024, Buraydah + Al-Mashael (Riyadh) stations, granted 2024/08/11, expires 2027/08/11; Riyadh A/B/C added 2025/02/10 | CERT |
| Calibration | House of Measurement sieve calibration (Sulay, 28-01-2026, due 28-07-2026); cement/aggregate scale calibration Plant 3 Riyadh (30/10/25, due 30/04/26) | CERT |

Products and plants: see `src/data/content.js` and `src/data/factories.js` — each entry carries its source.

## Differences between S1 and S2
- **NEOM plant** appears only on S2. **Al-Sulay, Mulham, MODON Tabuk** plants and all crushers appear only on S1.
- **Phone numbers differ** for North Buraydah, Unaizah, Bukayriyah, Dammam, Madinah, Tabuk (S1 lists engineers' mobiles; S2 lists different numbers). The site shows both with the source. Engineer names from S1 were deliberately **not** reproduced.
- **Crushers**: S1 names 7 (Unaizah ×2, Al-Asyah, Al-Summan, Jabal Burk, Madinah, Ha'il); infographic says 6; PDF lists Tabuk, Al-Summan, Madinah, Unaizah, Ha'il.
- **Plant count**: 12 named vs "15" in the infographic.
- S2 lists admixtures (retarder, perlite, microsilica, nano-silica, fly ash, super chemical, ice) and block types (solid, hollow, insulated, volcanic) not detailed on S1. S1 adds interlock, curbstones, cement tiles and services pages.
- Typo on S1 contact link: `malito:` instead of `mailto:`.

## Not published (left out, not invented)
Strength grades, block/tile/curb dimensions, load ratings, production capacities per plant, plant opening dates, project years/volumes, client logos, ISO 9001 certificate (only a badge is shown), coordinates for 6 plants.

## Coordinates
Resolved from the official Google Maps short links: HQ, Riyadh (Al-Sulay), Al-Manar, South Buraydah, Madinah, NEOM = exact. North Buraydah, Unaizah, Bukayriyah, Dammam, Tabuk Industrial = street address only → city-centre pin labelled "approximate". Mulham, MODON Tabuk, all crushers = no pin. "Riyadh plant (S2) = Al-Sulay (S1)" is an inference from the SASO licence and calibration certificates (Al-Sulay / Al-Mashael).
