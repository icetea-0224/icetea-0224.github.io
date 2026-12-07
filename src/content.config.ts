import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 블로그 글: src/content/blog/<글주소>/index.md
// 글 관리 화면(Sveltia CMS)이 이 모양으로 저장하고, 이미지는 같은 폴더에 둔다.
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().optional(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			category: z.string().optional(),
			tags: z.array(z.string()).optional(),
			draft: z.boolean().optional(),
		}),
});

// 소개 같은 고정 페이지: src/content/pages/<이름>.md
const pages = defineCollection({
	loader: glob({ base: './src/content/pages', pattern: '*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
	}),
});

export const collections = { blog, pages };
