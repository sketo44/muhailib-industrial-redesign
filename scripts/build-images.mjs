// Converts the source assets into responsive WebP + AVIF files under public/media.
// Run: npm run assets
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const SRC = 'source-assets';
const OUT = 'public/media';
await fs.mkdir(OUT, { recursive: true });

/** name -> [source file, widths, optional crop {left,top,width,height} in source px] */
const jobs = {
  // Illustrative (supplied by the proposal author, not real MGC sites)
  'hero-plant': ['illustrative/plant-dusk.webp', [1760, 1200, 800]],
  'products-still': ['illustrative/products-still.webp', [1600, 1200, 800]],
  'engineer': ['illustrative/engineer.webp', [1600, 1200, 800]],
  // Official photographs published on mgcgroup-sa.com
  'plant-mgc': ['official/mgc1600.png', [1600, 960, 640]],
  'fleet': ['official/ban1.png', [1024, 640]],
  'lab': ['official/p_qc.png', [800, 560]],
  'blocks-yard': ['official/p_block.png', [800, 560]],
  'aggregate': ['official/p_agg.png', [800, 560]],
  'concrete-pour': ['official/p_rmc.png', [800, 560]],
  'neom-piling': ['official/s_1-1.png', [800, 560]],
  'neom-branch': ['official/s_4MGC-1.png', [800, 560]],
  'pump-rebar': ['official/s_2-MGC-1.png', [800, 560]],
  'mixer-truck': ['official/s_3-MGC-1.png', [800, 560]],
  'pump-site': ['official/s_5-MGC-1.png', [800, 560]],
  'pump-residential': ['official/s_7-MGC-1.png', [800, 560]],
  'coverage-infographic': ['official/gpt.png', [1024, 640]],
  'saudi-german': ['official/saudigerman.jpg', [1300, 800]],
};
for (const p of ['14', '15', '11', '10', '6-1', '8', '16', '17', '5', '9-1', '7-1', '12-1']) jobs['proj-' + p] = ['official/proj_' + p + '.jpg', [300]];
const certs = ['204949_', '205048_', '205220_', '205233_', '205248_', '20524_', '205315_', '20531_', '205344_', '205358_', '205410_', '205450_', '205523_', '20559_', 'sqm'];
for (const c of certs) jobs['cert-' + c.replace(/_$/, '')] = ['official/cert_' + c + '.jpg', [900, 420]];

let count = 0;
for (const [name, [file, widths]] of Object.entries(jobs)) {
  const src = path.join(SRC, file);
  const meta = await sharp(src).metadata();
  for (const w of widths) {
    const width = Math.min(w, meta.width);
    const base = sharp(src).resize({ width, withoutEnlargement: true });
    await base.clone().webp({ quality: 80 }).toFile(path.join(OUT, `${name}-${w}.webp`));
    await base.clone().avif({ quality: 55 }).toFile(path.join(OUT, `${name}-${w}.avif`));
    count += 2;
  }
}

// Logo: official JPEG lockup on white -> transparent PNG/WebP by unmixing white.
{
  const src = path.join(SRC, 'official/logo-full.jpg');
  const { data, info } = await sharp(src).trim({ threshold: 12 }).raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += info.channels, j += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const a = 1 - Math.min(r, g, b) / 255;
    if (a < 0.04) { out[j + 3] = 0; continue; }
    out[j] = Math.round(Math.max(0, Math.min(255, (r - 255 * (1 - a)) / a)));
    out[j + 1] = Math.round(Math.max(0, Math.min(255, (g - 255 * (1 - a)) / a)));
    out[j + 2] = Math.round(Math.max(0, Math.min(255, (b - 255 * (1 - a)) / a)));
    out[j + 3] = Math.round(Math.min(1, a * 1.15) * 255);
  }
  const img = sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
  await img.clone().resize({ width: 480 }).png().toFile(path.join(OUT, 'logo-mgc.png'));
  await img.clone().resize({ width: 480 }).webp({ quality: 90 }).toFile(path.join(OUT, 'logo-mgc.webp'));
  // Emblem only (official transparent PNG from almuhailibgroup.com.sa) for favicon
  await sharp(path.join(SRC, 'official/logo2.png')).trim().resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile('public/favicon.png');
  await sharp(path.join(SRC, 'official/logo2.png')).trim().resize(180, 180, { fit: 'contain', background: '#ffffff' }).png().toFile('public/apple-touch-icon.png');
  count += 4;
}
// Open Graph image
await sharp(path.join(SRC, 'illustrative/plant-dusk.webp')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toFile('public/og.jpg');
console.log('wrote', count, 'image files');

// Product-specific crops from the illustrative still life (so catalogue cards are not identical).
const still = path.join(SRC, 'illustrative/products-still.webp');
const crops = {
  'still-barrier': { left: 940, top: 150, width: 640, height: 480 },
  'still-interlock': { left: 470, top: 560, width: 560, height: 380 },
  'still-curb': { left: 1150, top: 470, width: 522, height: 391 },
  'still-tiles': { left: 820, top: 330, width: 520, height: 390 },
  'still-blocks': { left: 0, top: 440, width: 680, height: 500 },
  'still-texture': { left: 540, top: 370, width: 480, height: 360 },
};
for (const [name, box] of Object.entries(crops)) {
  for (const w of [800, 560]) {
    const img = sharp(still).extract(box).resize({ width: w, height: Math.round(w * 0.75), fit: 'cover' });
    await img.clone().webp({ quality: 82 }).toFile(path.join(OUT, `${name}-${w}.webp`));
    await img.clone().avif({ quality: 56 }).toFile(path.join(OUT, `${name}-${w}.avif`));
  }
}
console.log('crops done');
