import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** 공개 글만, 최신 글부터. 임시 글(draft)은 개발 서버에서만 보인다. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 태그 · 카테고리 이름을 주소에 쓸 모양으로 바꾼다. 한글은 그대로 둔다. */
export function toSlug(name: string): string {
	return name
		.trim()
		.toLowerCase()
		.replace(/[\s/?#%\\]+/g, '-')
		.replace(/-+/g, '-')
		.replace(/^-|-$/g, '');
}

/**
 * 대표 이미지가 바깥 주소(https://...)인지.
 * 글 관리 화면에서 이미지 주소를 붙여 넣으면 Astro 는 그 값을 문자열 그대로 넘긴다.
 * 이런 이미지는 Astro 가 줄이지 못하므로 <img> 로 그대로 쓴다.
 */
export function isRemoteImage(image: unknown): image is string {
	return typeof image === 'string';
}

export function postUrl(post: Post): string {
	return `/blog/${post.id}/`;
}

export function tagUrl(tag: string): string {
	return `/tags/${toSlug(tag)}/`;
}

export function categoryUrl(category: string): string {
	return `/categories/${toSlug(category)}/`;
}

export interface Group {
	name: string;
	slug: string;
	posts: Post[];
}

/** 글을 이름별로 묶는다(태그 또는 카테고리). 글 많은 순. */
function groupBy(posts: Post[], pick: (post: Post) => string[]): Group[] {
	const map = new Map<string, Group>();
	for (const post of posts) {
		for (const raw of pick(post)) {
			const name = raw.trim();
			if (!name) continue;
			const slug = toSlug(name);
			const group = map.get(slug) ?? { name, slug, posts: [] };
			group.posts.push(post);
			map.set(slug, group);
		}
	}
	return [...map.values()].sort(
		(a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, 'ko'),
	);
}

export function groupByTag(posts: Post[]): Group[] {
	return groupBy(posts, (post) => post.data.tags ?? []);
}

export function groupByCategory(posts: Post[]): Group[] {
	return groupBy(posts, (post) => (post.data.category ? [post.data.category] : []));
}

/** 읽는 데 걸리는 시간(분). 한글 기준 1분에 500자 정도로 셈한다. */
export function readingMinutes(body: string | undefined): number {
	const text = (body ?? '')
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, '');
	return Math.max(1, Math.round(text.length / 500));
}
