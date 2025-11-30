// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://kmalakoff.github.io',
	base: '/_.m',
	integrations: [
		starlight({
			title: '_.m',
			description: 'The Objective-C port of Underscore.js',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/kmalakoff/_.m' },
			],
			sidebar: [
				{ label: 'Introduction', slug: 'intro' },
				{ label: 'Installation', slug: 'install' },
				{
					label: 'API Reference',
					items: [
						{ label: 'Collections', slug: 'api/collections' },
						{ label: 'Arrays', slug: 'api/arrays' },
						{ label: 'Functions', slug: 'api/functions' },
						{ label: 'Objects', slug: 'api/objects' },
						{ label: 'Utility', slug: 'api/utility' },
						{ label: 'Chaining', slug: 'api/chaining' },
					],
				},
				{
					label: 'More',
					items: [
						{ label: 'Extensions', slug: 'extensions' },
						{ label: 'Underscore.js Differences', slug: 'differences' },
					],
				},
			],
		}),
	],
});
