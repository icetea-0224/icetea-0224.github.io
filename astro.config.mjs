// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://icetea-0224.github.io',
	trailingSlash: 'ignore',
	integrations: [mdx(), sitemap()],
	markdown: {
		shikiConfig: {
			// 밝은 · 어두운 화면 코드 색. 어두운 쪽은 global.css 에서 바꿔 끼운다.
			themes: { light: 'github-light', dark: 'github-dark' },
		},
	},
});
