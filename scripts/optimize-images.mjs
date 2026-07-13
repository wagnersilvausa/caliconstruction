import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const originalsDir = path.join(root, 'src', 'assets', 'images', 'originals');
const outputDir = path.join(root, 'public', 'images', 'optimized');

const images = [
	{
		source: 'hero-cali-team.png',
		output: 'hero-cali-team',
		widths: [960, 1280, 1600, 1919],
		webpQuality: 90,
		avifQuality: 72,
		jpegQuality: 88,
	},
	{
		source: 'hero-cali-real-team-no-caps.png',
		output: 'hero-cali-real-team',
		widths: [640, 820, 1122],
		webpQuality: 90,
		avifQuality: 72,
		jpegQuality: 88,
	},
	{
		source: 'composite-deck-installation.jpeg',
		output: 'hero-deck-remodel',
		widths: [820, 1200, 1448],
		webpQuality: 90,
		avifQuality: 72,
		jpegQuality: 88,
	},
	{
		source: 'cali-construction-team-portrait.webp',
		output: 'cali-construction-team-portrait',
		widths: [640, 960, 1280, 1536],
		webpQuality: 88,
	},
	{
		source: 'flooring-installation-professional.webp',
		output: 'services/flooring-installation-professional',
		widths: [640, 960, 1280, 1536],
		webpQuality: 88,
	},
	{
		source: 'kitchen-cabinet-countertop-remodel.jpeg',
		output: 'projects/kitchen-cabinet-countertop-remodel',
		widths: [480, 820, 1200],
		webpQuality: 88,
		avifQuality: 70,
		jpegQuality: 86,
	},
	{
		source: 'walk-in-shower-bathroom-remodel.png',
		output: 'projects/walk-in-shower-bathroom-remodel',
		widths: [480, 820, 1086],
		webpQuality: 88,
		avifQuality: 70,
		jpegQuality: 86,
	},
	{
		source: 'sliding-glass-door-installation.png',
		output: 'projects/sliding-glass-door-installation',
		widths: [480, 820, 1086],
		webpQuality: 88,
		avifQuality: 70,
		jpegQuality: 86,
	},
	{
		source: 'composite-deck-installation.jpeg',
		output: 'projects/composite-deck-installation',
		widths: [480, 820, 1200],
		webpQuality: 88,
		avifQuality: 70,
		jpegQuality: 86,
	},
	{
		source: 'exterior-siding-trim-painting.png',
		output: 'projects/exterior-siding-trim-painting',
		widths: [480, 820, 1086],
		webpQuality: 88,
		avifQuality: 70,
		jpegQuality: 86,
	},
];

async function optimizeImage(image) {
	const input = path.join(originalsDir, image.source);
	const outputBase = path.join(outputDir, image.output);
	await fs.mkdir(path.dirname(outputBase), { recursive: true });

	const metadata = await sharp(input).metadata();
	const sourceWidth = metadata.width ?? Math.max(...image.widths);
	const targetWidths = [...new Set(image.widths.map((width) => Math.min(width, sourceWidth)))].sort((a, b) => a - b);

	for (const width of targetWidths) {
		const pipeline = sharp(input).resize({
			width,
			withoutEnlargement: true,
			kernel: sharp.kernel.lanczos3,
		});

		const outputs = [
			pipeline.clone().webp({ quality: image.webpQuality, effort: 5, smartSubsample: true }).toFile(`${outputBase}-${width}.webp`),
		];

		if (image.avifQuality) {
			outputs.push(pipeline.clone().avif({ quality: image.avifQuality, effort: 6 }).toFile(`${outputBase}-${width}.avif`));
		}

		if (image.jpegQuality) {
			outputs.push(
				pipeline
					.clone()
					.jpeg({ quality: image.jpegQuality, mozjpeg: true, progressive: true })
					.toFile(`${outputBase}-${width}.jpeg`),
			);
		}

		await Promise.all(outputs);
	}
}

await Promise.all(images.map(optimizeImage));

const generated = [];
async function collect(dir) {
	const entries = await fs.readdir(dir, { withFileTypes: true });
	for (const entry of entries) {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			await collect(fullPath);
		} else {
			const stats = await fs.stat(fullPath);
			generated.push({
				file: path.relative(root, fullPath).replaceAll('\\', '/'),
				kb: Math.round((stats.size / 1024) * 10) / 10,
			});
		}
	}
}

await collect(outputDir);

console.table(generated.sort((a, b) => b.kb - a.kb));
