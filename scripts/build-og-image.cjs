const sharp = require('sharp');
const path = require('path');

const root = path.join(__dirname, '..');
const W = 1200;
const H = 630;

const svg = Buffer.from(
  `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1E2A3A"/>
      <stop offset="100%" style="stop-color:#2D7D8A"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
</svg>`
);

(async () => {
  const base = await sharp(svg).png().toBuffer();
  const birdPath = path.join(root, 'assets', 'Logo Transparent_final.png');
  const birdBuf = await sharp(birdPath).resize(520, null, { fit: 'inside' }).toBuffer();
  const meta = await sharp(birdBuf).metadata();
  const bx = Math.round((W - meta.width) / 2);
  const by = Math.round((H - meta.height) / 2);
  const outPath = path.join(root, 'assets', 'og-image.jpg');
  await sharp(base)
    .composite([{ input: birdBuf, left: bx, top: by }])
    .jpeg({ quality: 88 })
    .toFile(outPath);
  console.log('Wrote', outPath);
})();
