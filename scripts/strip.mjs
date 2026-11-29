// Put several tiles side by side: node scripts/strip.mjs out.png a.png b.png ...
import sharp from 'sharp';
const [out, ...files] = process.argv.slice(2);
const metas = await Promise.all(files.map((f) => sharp(f).metadata()));
const H = Math.max(...metas.map((m) => m.height)), W = metas.reduce((a, m) => a + m.width + 12, 0);
let x = 0; const comp = [];
for (const [i, f] of files.entries()) { comp.push({ input: f, left: x, top: 0 }); x += metas[i].width + 12; }
await sharp({ create: { width: W, height: H, channels: 3, background: '#ff00ff' } }).composite(comp).png().toFile(out);
