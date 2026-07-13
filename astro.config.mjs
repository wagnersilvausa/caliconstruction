// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.PUBLIC_SITE_URL || 'https://caliconstructionremodeling.com';

export default defineConfig({
	site,
	trailingSlash: 'always',
	build: {
		format: 'directory',
	},
	integrations: [
		sitemap({
			filter: (page) => !page.includes('/404/'),
		}),
	],
});
