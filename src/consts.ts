// 사이트 정보는 src/data/site.json 에 있고, 글 관리 화면(/admin)의 '사이트 설정'에서 고칠 수 있다.
import site from './data/site.json';

export const SITE_TITLE: string = site.title;
export const SITE_DESCRIPTION: string = site.description;
export const SITE_AUTHOR: string = site.author;
export const SITE_INTRO: string = site.intro ?? '';
export const SITE_GITHUB: string = (site as { github?: string }).github ?? '';

// 날짜를 보여 줄 때 쓰는 시간대
export const TIME_ZONE = 'Asia/Seoul';

// giscus 댓글 설정. repoId · categoryId 가 비어 있으면 댓글 칸을 그리지 않는다.
// 값은 https://giscus.app/ko 에서 저장소를 넣으면 나온다.
export const GISCUS = {
	repo: 'icetea-0224/icetea-0224.github.io',
	repoId: 'R_kgDOWJwabQ',
	category: 'Announcements',
	categoryId: 'DIC_kwDOWJwabc4DM3Ud',
};
