# KOMAA 사이트 디자인 규칙

사람이든 코딩 에이전트든 이 사이트의 화면을 만들거나 고칠 때는 이 문서를 먼저 읽습니다.
값의 실제 정의는 `src/styles/global.css` 의 `@theme` 에 있고, 이 문서와 다르면 둘을 함께 고칩니다.

## 방향

- **차분하고 믿음직한 전문 단체.** 진녹색(먹·옥) 바탕에 따뜻한 종이색, 강조는 한 가지(적갈색)만.
- **내용이 먼저.** 장식 애니메이션, 그라데이션 배경, 이모지 아이콘은 쓰지 않습니다.
- **정적인 것이 기본.** 페이지는 Astro 컴포넌트로 빌드할 때 완성하고, 상호작용이 꼭 필요한 부분만 React 아일랜드로 만듭니다. 지금은 교육 페이지의 방식별 필터(`ActivityFilter.tsx`) 하나뿐입니다.

## 색 (토큰 이름은 Tailwind 클래스로 그대로 씀: `bg-ink`, `text-muted` 등)

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `ink` | `#12352f` | 브랜드 진녹색. 히어로, 푸터, 제목 글자, 선택된 필터 |
| `ink-2` | `#1b463c` | 진녹색 위의 보조 면 |
| `jade` / `jade-soft` | `#1f6b5a` / `#e3efea` | 차트 막대, 온라인 표시, 링크 |
| `ochre` / `ochre-soft` / `ochre-ink` | `#c98a2b` / `#f6e8d2` / `#7a4b0c` | 대면 표시, 포커스 테두리 |
| `accent` / `accent-hover` | `#b5532c` / `#96421f` | 가장 중요한 행동 하나 (회원가입). 한 화면에 한두 번만 |
| `paper` | `#f6f4ee` | 페이지 바탕 |
| `surface` | `#ffffff` | 카드 |
| `sand` | `#f1ede4` | 보조 칩, 안내 상자 |
| `line` / `line-strong` | `#e3ded2` / `#c9c2b2` | 카드 테두리 / 점선 빈 상태, 버튼 테두리 |
| `text` / `text-2` / `muted` | `#1c2522` / `#3b4743` / `#55625d` | 본문 / 보조 본문 / 날짜·설명 |
| `on-ink` / `on-ink-2` | `#f6f4ee` / `#d6e4de` | 진녹색 위의 글자 |

- 글자 대비는 4.5:1 이상 (`muted` 를 `paper` 위에 써도 약 5.9:1).
- 온라인/대면처럼 구분해야 하는 색은 색상만이 아니라 밝기도 다르게 (jade 진하게, ochre 밝게) 하고, 항상 글자 라벨을 함께 둡니다.

## 글꼴

- 본문: **Noto Sans KR** 400/500/700 (`font-sans`)
- 큰 제목(페이지 제목, 섹션 제목): **Noto Serif KR** 600/700 (`font-serif`)
- Google Fonts 에서 `BaseLayout.astro` 한 곳에서만 불러옵니다. 글마다 다른 글꼴을 추가하지 않습니다.

| 용도 | 크기 |
|---|---|
| 홈 히어로 제목 | 36px, 넓은 화면 46px |
| 페이지 제목 | 30px, 넓은 화면 36px |
| 섹션 제목 | 24px (홈 대시보드 30px) |
| 카드 제목 | 17–18px |
| 본문 | 15–17px, 줄 간격 1.7–1.8 |
| 날짜·보조 | 13–14px |

## 간격과 모양

- 콘텐츠 최대 너비 1180px, 좌우 여백 24px. 글 본문은 920px.
- 카드: 흰 바탕, 1px `line` 테두리, 모서리 12px (`rounded-card`), 안쪽 여백 20–24px. 그림자는 쓰지 않습니다.
- 카드 묶음은 `grid-cols-[repeat(auto-fit,minmax(260px,1fr))]` + `gap-4` 로 화면 너비에 따라 줄 수가 바뀌게 합니다.
- 두 칸 배치는 `flex-wrap` + `flex-[999_1_560px]` 로 좁은 화면에서 자연스럽게 한 칸이 되게 합니다.

## 컴포넌트

| 컴포넌트 | 파일 | 규칙 |
|---|---|---|
| 헤더 | `components/Header.astro` | 로고 + 메뉴 + 오른쪽 회원가입 버튼(accent). 현재 페이지는 굵게, `aria-current` |
| 푸터 | `components/Footer.astro` | 진녹색 바탕, 연락처와 정책 링크 |
| 활동 대시보드 | `components/Dashboard.astro` | `activities.yml` 에서 빌드 때 집계. 숫자 카드 4개, 월별 막대, 진행 방식 비율. 협회 활동(KOMAA 주관·공동 개최)은 `jade` 막대, 파트너 주관 연계 활동은 그 위에 `jade-soft` 바탕 + `jade` 테두리 막대로 쌓고 범례를 둔다. 차트에는 `role="img"` 와 숫자를 읽어주는 `aria-label` |
| 행사 한 줄 | `components/ActivityRow.astro` | 왼쪽에 큰 날짜, 오른쪽에 제목과 "방식 · 회차 · 공동 주최 · 참가비" |
| 글 목록 | `components/PostList.astro` | 제목 + 게시일, 구분선 있는 한 장의 카드 |
| 방식 필터 | `components/ActivityFilter.tsx` | React 아일랜드. 둥근 토글 버튼, `aria-pressed`, 높이 44px 이상 |
| 빈 상태 | (홈·교육 페이지 안) | 점선 `line-strong` 테두리 상자에 한 줄 설명. "예정된 행사가 없습니다" 를 숨기지 않고 보여줌 |
| 버튼 | 링크에 클래스 | 주요: `bg-accent text-white rounded-lg px-5 py-3.5`. 보조: 테두리만 |

## UI 라이브러리

- 버튼·토글·대화상자 같은 상호작용 부품이 더 필요해지면 **shadcn/ui** 방식으로 (컴포넌트 코드를 `src/components/ui/` 에 복사해 위 토큰으로 맞춤) 추가합니다. 라이브러리 전체를 설치하지 않습니다.
- Magic UI, Aceternity, React Bits 같은 애니메이션 컴포넌트는 속도와 검색 노출을 해치므로 쓰지 않습니다. 꼭 필요하면 한 곳에만, `prefers-reduced-motion` 을 지켜서.
- 외부 서버로 요청을 보내는 디자인 도구(예: 21st.dev MCP)는 협회 데이터가 들어간 화면에는 쓰지 않습니다.

## 접근성

- 의미 있는 태그를 씁니다: `<nav>`, `<main>`, `<section aria-labelledby>`, `<time datetime>`, 진짜 `<button>`·`<a href>`.
- 모든 페이지 맨 위에 "본문으로 건너뛰기" 링크가 있습니다.
- 키보드 포커스는 `ochre` 3px 테두리로 보입니다.
- 장식 이미지는 `alt=""`, 정보가 있는 이미지는 내용을 설명하는 `alt`.

## 데이터와 개인정보

- 이 저장소는 공개입니다. `activities.yml` 과 글에는 회원 이름, 연락처, 참석자 명단, 결제 내역을 넣지 않습니다.
- 참석 인원 같은 숫자를 대시보드에 넣게 되면, 개인을 알아볼 수 없는 합계만 씁니다.
