# KOMAA 웹사이트 (komaa.org)

캐나다 한의사 협회 (Korean Oriental Medicine and Acupuncturist Association of Canada, KOMAA)의 공식 웹사이트입니다.
[Astro](https://astro.build/) + [Tailwind CSS](https://tailwindcss.com/) 정적 사이트이고, GitHub Actions로 빌드해 GitHub Pages에 배포합니다. 사이트 내용은 한국어 중심입니다.

- 사이트: <https://komaa.org> (`public/CNAME`)
- 문의: komaaofbc@gmail.com
- Instagram: [@komaa_canada](https://www.instagram.com/komaa_canada/)
- 디자인 규칙: [DESIGN.md](DESIGN.md)

## 사이트 구성

| 주소 | 설명 | 파일 |
|---|---|---|
| `/` | 홈: 소개, 연도별 활동 대시보드(기본 올해), 다가오는/지난 행사, 공지, 가입 혜택, 협력 협회, Instagram | `src/pages/index.astro` |
| `/about/` | 협회 소개 | `src/content/pages/about.md` |
| `/about/executives/` | 임원진 소개 | `src/pages/about/executives/index.astro` + `src/data/executives.yml` |
| `/bylaws/` | 정관·규정 | `src/content/pages/bylaws.md` |
| `/privacy-policy/` | 개인정보처리방침 | `src/content/pages/privacy-policy.md` |
| `/education/` | 교육·세미나 (예정/지난 행사, 방식별 필터, 안내 글) | `src/pages/education/index.astro` |
| `/notices/` | 공지사항 | `src/pages/notices/index.astro` |
| `/membership/` | 회원가입 (Google Forms) | `src/pages/membership/index.astro` |
| `/dues/` | 연회비 납부 (Stripe Payment Link) | `src/content/pages/dues.md` |
| `/become-member/` | 예전 가입 안내 | `src/content/pages/become-member.md` |
| `/posts/`, `/categories/`, `/tags/` | 연도·분류·태그별 글 목록 | `src/pages/*/index.astro` |
| `/:categories/:title/` | 교육·공지 글 (예: `/education/shoulder-workshop-2026/`) | `src/content/posts/*.md` |

Jekyll 시절 주소는 모두 그대로 유지됩니다.

## 디렉터리 구조

```
.
├── astro.config.mjs        # 사이트 주소, React·Tailwind 설정
├── public/                 # 그대로 복사되는 파일
│   ├── CNAME
│   └── assets/images/      # 로고, 포스터/전단지 (주소는 /assets/images/...)
├── src/
│   ├── content/
│   │   ├── posts/          # 교육·세미나 및 공지 글 (마크다운)
│   │   └── pages/          # 마크다운 고정 페이지 (front matter 의 permalink 가 주소)
│   ├── content.config.ts   # 글·페이지 front matter 규칙
│   ├── data/
│   │   ├── activities.yml  # 협회 활동 기록: 홈 대시보드와 행사 목록의 단일 소스
│   │   ├── executives.yml  # 임원진
│   │   └── navigation.ts   # 상단 메뉴, 협회 안내 사이드바, 연락처
│   ├── components/         # Header, Footer, Dashboard, Partners, ActivityFilter(React) ...
│   ├── layouts/            # BaseLayout, PageLayout
│   ├── lib/                # 글 주소, 활동 집계 함수
│   ├── pages/              # 주소별 페이지
│   └── styles/global.css   # Tailwind 와 디자인 토큰
└── .github/workflows/      # deploy.yml (배포), build-check.yml (PR 빌드 확인)
```

## 로컬에서 실행하기

필요한 것: Node.js 22.23.4 이상.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # dist/ 에 정적 파일 생성
npm run preview   # 빌드 결과 미리보기
```

## 콘텐츠 추가·수정

### 교육·행사 올리기 (두 곳)

1. **안내 글**: `src/content/posts/YYYY-MM-DD-slug.md` 를 만듭니다. 주소는 `/카테고리/slug/` 가 됩니다.

   ```yaml
   ---
   title: "[보수교육] 제목"
   date: 2026-06-08 12:00:00 -0800
   categories: [education]   # 교육·세미나는 education, 공지는 notice (둘 다 가능)
   tags: [보수교육, 통증]
   excerpt: "한 줄 요약"
   ---
   ```

2. **활동 기록**: `src/data/activities.yml` 에 한 항목을 추가합니다. 홈의 대시보드 숫자, "다가오는 교육·행사", 교육 페이지 목록은 여기서 만들어집니다. `sessions` 에 행사 날짜를 적으면, 마지막 날짜가 지난 다음 날부터 자동으로 "지난 행사"로 옮겨집니다 (매일 한 번 다시 빌드). 파트너 협회·학회와 함께한 활동은 `partner` 에 이름을, `relation` 에 `joint`(공동 개최) 또는 `partner`(파트너 주관 연계)를 적습니다. 대시보드의 협회 활동 숫자에는 KOMAA 주관과 공동 개최만 들어가고, 파트너 주관 연계 활동은 따로 표시됩니다. 외부 기관이 주관한 수업(예: 응급처치 재인증)은 넣지 않습니다. 협회 활동이 하나라도 있는 해는 홈 대시보드에 연도 탭으로 자동으로 생깁니다 (지금 2023–2026). 지난 해 기록에서 주제나 방식을 모르는 항목은 `confirmed: false` 로 두면 대시보드에 "확인하지 못한 행사 N건" 으로 표시됩니다.

   ```yaml
   - id: pain-neuroscience-series-2026
     title: 통증의 신경과학 3강 시리즈
     type: education          # education | workshop | meeting | admin
     format: online           # online | in-person | hybrid | unknown
     sessions: [2026-06-09, 2026-06-16, 2026-06-23]
     time: "19:00–21:00"
     fee: 회원 무료
     post: pain-neuroscience-series-2026   # 1번 글 파일 이름에서 날짜를 뺀 부분
   ```

   이 저장소는 공개입니다. 회원 이름, 연락처, 참석자 명단, 결제 내역은 넣지 마세요.

- 포스터·전단지 이미지는 `public/assets/images/` 에 `YYYY-MM-DD-slug-flyer.png` 형식으로 두고, 글에서는 `/assets/images/...` 로 씁니다.
- 연회비, 가입 링크 등 공지에 들어가는 외부 링크는 글을 올리기 전에 한 번 확인하세요.

### 자주 바꾸는 항목

| 바꿀 내용 | 수정할 파일 |
|---|---|
| 메뉴, 사이드바, 이메일, Instagram | `src/data/navigation.ts` |
| 임원진 정보 | `src/data/executives.yml` |
| 연회비 금액 및 Stripe 결제 링크 | `src/content/pages/dues.md` |
| 회원가입 신청서 (Google Forms) | `src/pages/membership/index.astro` |
| 협력 협회 | `src/components/Partners.astro` |
| 홈 문구, 가입 혜택 | `src/pages/index.astro` |
| 색, 글꼴 | `src/styles/global.css` (규칙은 `DESIGN.md`) |

## 배포

`.github/workflows/deploy.yml` 이 `master` 에 병합될 때와 매일 한 번 사이트를 빌드해 GitHub Pages 에 배포합니다.

처음 한 번은 저장소 **Settings > Pages > Build and deployment > Source** 를 **GitHub Actions** 로 바꿔야 합니다. (예전에는 "Deploy from a branch" 로 GitHub 이 Jekyll 을 직접 빌드했습니다.) 도메인은 `public/CNAME` 이 빌드 결과에 함께 들어가므로 그대로 유지됩니다.

기본 브랜치에는 직접 푸시하지 말고, 기능 브랜치에서 작업한 뒤 Pull Request 로 병합하세요. PR 마다 `build-check.yml` 이 빌드가 되는지 확인합니다.

## 코드 스타일

`.editorconfig`와 `.prettierrc`를 따릅니다: UTF-8, LF, 공백 2칸 들여쓰기, 줄 너비 120.

## 알려진 사항

- `src/data/executives.yml` 의 사진·서명은 임시 이미지(placehold.co)이고, 직함은 "2024–2025" 기준입니다.
- 교육 글 대부분은 글 안에 자체 `<style>` 과 글꼴을 갖고 있어 사이트 공통 디자인과 모양이 다릅니다. 새 글은 DESIGN.md 의 규칙을 따르고, 예전 글은 그대로 둡니다.
- `public/assets/js/` 의 instafeed 스크립트는 어떤 페이지에서도 쓰지 않습니다. Instagram 은 LightWidget iframe 으로 보여줍니다.
