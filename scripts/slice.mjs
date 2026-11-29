// Split a tall screenshot into review tiles: node scripts/slice.mjs file.png [tileHeight] [outWidth]
import sharp from 'sharp';
const [file, th = 1800, ow = 720] = process.argv.slice(2);
const m = await sharp(file).metadata();
const n = Math.ceil(m.height / th);
for (let i = 0; i < n; i++) {
  const top = i * th, height = Math.min(th, m.height - top);
  await sharp(file).extract({ left: 0, top, width: m.width, height }).resize({ width: Number(ow) }).toFile(file.replace('.png', `.t${i}.png`));
}
console.log(file, m.width, m.height, 'tiles', n);
