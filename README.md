# ICETEA 블로그

<https://icetea-0224.github.io>

[Astro](https://astro.build) 로 만든 정적 블로그입니다. GitHub Pages 에 올라가고, 글은 브라우저의 글 관리 화면([Sveltia CMS](https://sveltiacms.app))에서 씁니다.

## 글 쓰기 (글 관리 화면)

1. <https://icetea-0224.github.io/admin/> 에 들어갑니다.
2. **액세스 토큰으로 로그인**을 누르고 GitHub 토큰을 붙여 넣습니다. 토큰은 처음 한 번만 넣으면 브라우저에 기억됩니다.
3. **블로그 글 → 새 글**에서 쓰고 **저장**합니다.
4. 저장하면 저장소에 바로 커밋되고, GitHub Actions 가 빌드해서 1~2분 뒤 사이트에 반영됩니다.

| 칸 | 설명 |
| --- | --- |
| 제목 | 글 제목. 글 주소도 처음엔 제목에서 만들어집니다('슬러그' 칸에서 영문 주소로 바꿀 수 있음) |
| 요약 | 글 목록 · 검색 결과 · 링크 미리보기에 보이는 설명 |
| 작성일 · 수정일 | 글 날짜. 목록은 작성일 최신순 |
| 카테고리 | 글 하나에 하나. 예) 개발, 일상 |
| 태그 | 여러 개. 쉼표로 나눠 적습니다 |
| 대표 이미지 | 목록 카드 · 글 맨 위 · 링크 미리보기에 쓰입니다 |
| 임시 글 | 켜 두면 사이트에 공개되지 않습니다 |

- 본문에 넣은 이미지와 대표 이미지는 그 글 폴더(`src/content/blog/<글주소>/`)에 함께 저장되고, 빌드할 때 알맞은 크기 · webp 로 줄여집니다.
- **페이지 → 소개**에서 소개 페이지를, **사이트 설정 → 사이트 정보**에서 블로그 이름 · 설명 · 첫 화면 소개 글을 고칩니다.

### 토큰 만들기

1. GitHub → Settings → Developer settings → **Personal access tokens → Fine-grained tokens → Generate new token**
2. Repository access: **Only select repositories** → `icetea-0224.github.io`
3. Repository permissions: **Contents → Read and write** (Metadata 읽기는 자동으로 붙습니다)
4. 만료일을 정하고 만든 뒤, 나온 토큰을 글 관리 화면에 붙여 넣습니다.

> 로그인 창에 있는 링크를 누르면 필요한 권한이 미리 골라진 토큰 만들기 화면이 열립니다.
> 토큰이 만료되면 새로 만들어 다시 로그인하면 됩니다.

## 기능

- 글 목록 · 카테고리 · 태그 · 이전/다음 글 · 읽는 시간
- 사이트 검색: [Pagefind](https://pagefind.app) (빌드할 때 색인을 만듭니다)
- 댓글: [giscus](https://giscus.app/ko) (GitHub Discussions 에 저장)
- RSS(`/rss.xml`) · 사이트맵(`/sitemap-index.xml`) · `robots.txt` · Open Graph · 구조화 데이터(JSON-LD)
- 밝은/어두운 화면, 한글 글꼴(Pretendard)

## 댓글(giscus) 켜기

처음 한 번만 하면 됩니다.

1. 저장소 Settings → General → Features 에서 **Discussions** 를 켭니다.
2. <https://github.com/apps/giscus> 에서 giscus 앱을 이 저장소에 설치합니다.
3. <https://giscus.app/ko> 에 저장소 이름(`icetea-0224/icetea-0224.github.io`)과 카테고리(Announcements)를 넣으면 `data-repo-id` · `data-category-id` 가 나옵니다.
4. 그 두 값을 `src/consts.ts` 의 `GISCUS.repoId` · `GISCUS.categoryId` 에 넣고 올립니다.

두 값이 비어 있으면 댓글 칸은 나타나지 않습니다.

## PC 에서 고치고 확인하기

Node.js **22.23.4 이상**(24 권장)이 필요합니다.

```bash
npm install
npm run dev        # http://localhost:4321 — 글 관리 화면은 /admin/index.html
npm run build      # dist/ 에 사이트 + 검색 색인
npm run preview    # 빌드한 사이트 보기(검색은 이쪽에서만 됨)
```

개발 서버에서 글 관리 화면을 열면 **로컬 저장소로 작업**을 눌러 PC 의 이 폴더를 직접 고칠 수도 있습니다(Chrome · Edge).

## 폴더

```
src/
  content/blog/<글주소>/index.md   글 + 그 글의 이미지
  content/pages/about.md           소개 페이지
  data/site.json                   블로그 이름 · 설명 등
  consts.ts                        시간대 · 댓글 설정
  layouts/  components/  pages/    화면
public/admin/                      글 관리 화면(index.html · config.yml)
.github/workflows/deploy.yml       main 에 올라오면 빌드해서 GitHub Pages 로 배포
```
