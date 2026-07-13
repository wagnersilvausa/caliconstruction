import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const source = path.join(root, 'src', 'assets', 'images', 'originals', 'hero-cali-real-team-source.png');
const output = path.join(root, 'src', 'assets', 'images', 'originals', 'hero-cali-real-team.png');

const sourceWidth = 1122;
const sourceHeight = 1402;

const patchedSource = await sharp(source).png().toBuffer();

const background = await sharp({
	create: {
		width: 1920,
		height: 900,
		channels: 3,
		background: '#ffffff',
	},
})
	.png()
	.toBuffer();

const resizedForegroundHeight = 900;
const foregroundWidth = Math.round((sourceWidth / sourceHeight) * resizedForegroundHeight);
const resizedForeground = sharp(patchedSource).resize({ height: resizedForegroundHeight, kernel: sharp.kernel.lanczos3 });

const croppedForeground = await resizedForeground.png().toBuffer();

const edgeMaskSvg = Buffer.from(`
<svg width="${foregroundWidth}" height="900" viewBox="0 0 ${foregroundWidth} 900" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="black"/>
      <stop offset="14%" stop-color="white"/>
      <stop offset="100%" stop-color="white"/>
    </linearGradient>
  </defs>
  <rect width="${foregroundWidth}" height="900" fill="url(#edge)"/>
</svg>`);

const foreground = await sharp(croppedForeground)
	.ensureAlpha()
	.composite([{ input: edgeMaskSvg, blend: 'dest-in' }])
	.png()
	.toBuffer();

await fs.mkdir(path.dirname(output), { recursive: true });

await sharp(background)
	.composite([{ input: foreground, left: 1200, top: 0 }])
	.png({ compressionLevel: 9, adaptiveFiltering: true })
	.toFile(output);

console.log(path.relative(root, output).replaceAll('\\', '/'));
