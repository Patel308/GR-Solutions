// Renders the icon PNGs and the logo JPG from the SVG masters
// (sharp, from the site's own deps).
import sharp from 'sharp';
const [dir, out] = process.argv.slice(2);
const svg = (name, height) => sharp(`${dir}/${name}`, { density: Math.min(600, Math.max(72, (72 * height * 4) / 512)) })
  .resize({ height, kernel: 'lanczos3' });
const icons = [
  ['icon-small.svg', 16, 'icon-16.png'],
  ['icon.svg', 32, 'icon-32.png'],
  ['icon.svg', 48, 'icon-48.png'],
  ['icon.svg', 96, 'icon-96.png'],
  ['icon.svg', 192, 'icon-192.png'],
  ['icon.svg', 512, 'icon-512.png'],
  ['icon-square.svg', 180, 'apple-touch-icon.png'],
];
for (const [src, size, name] of icons) {
  await svg(src, size).png({ compressionLevel: 9 }).toFile(`${out}/${name}`);
}

// The logo as a JPG on white: Google schema, link previews, and the old address.
await sharp({ create: { width: 1200, height: 650, channels: 3, background: '#ffffff' } })
  .composite([{ input: await svg('gr-solution-logo.svg', 480).png().toBuffer() }])
  .jpeg({ quality: 90 })
  .toFile(`${out}/logo.jpg`);
