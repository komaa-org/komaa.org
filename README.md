# KOMAA 웹사이트 (komaa.org)

캐나다 한의사 협회 (Korean Oriental Medicine and Acupuncturist Association of Canada, KOMAA)의 공식 웹사이트입니다.
[Jekyll](https://jekyllrb.com/) + [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) 원격 테마(`remote_theme`)로 만들었고, GitHub Pages로 배포합니다. 사이트 내용은 한국어 중심입니다.

- 사이트: <https://komaa.org> (`CNAME`)
- 문의: komaaofbc@gmail.com
- Instagram: [@komaa_canada](https://www.instagram.com/komaa_canada/)

## 사이트 구성

| 경로 | 설명 |
|---|---|
| `/` | 홈 (`index.md`, splash 레이아웃): 협회 소개, 가입 혜택, 최신 교육·공지 미리보기, 파트너 협회, Instagram 위젯 |
| `/about/` | 협회 소개 |
| `/about/executives/` | 임원진 소개 (`_data/executives.yml`에서 데이터를 읽음) |
| `/bylaws/` | 정관·규정 |
| `/privacy-policy/` | 개인정보처리방침 |
| `/education/` | 교육·세미나 |
| `/notices/` | 공지사항 |
| `/membership/` | 회원가입 (Google Forms를 iframe으로 삽입) |
| `/dues/` | 연회비 납부 (Stripe Payment Link) |

상단 메뉴와 협회 소개 사이드바는 `_data/navigation.yml`에서 관리합니다.

## 디렉터리 구조

```
.
├── _config.yml        # 사이트 전역 설정 (플러그인, 기본 레이아웃, 작성자/푸터 링크)
├── index.md           # 홈 페이지
├── _pages/            # 고정 페이지 (about, bylaws, dues, membership, ...)
├── _posts/            # 교육·세미나 및 공지 글
├── _data/             # navigation.yml, executives.yml
├── _includes/         # head-custom, masthead, partners, membership-form
├── assets/
│   ├── images/        # 로고, 배너, 포스터/전단지
│   └── js/            # instafeed 관련 스크립트
├── Gemfile
└── CNAME
```

## 로컬에서 실행하기

필요한 것: Ruby, Bundler. (`remote_theme`을 내려받아야 하므로 네트워크 연결이 필요합니다.)

```bash
bundle install
bundle exec jekyll serve
```

브라우저에서 <http://localhost:4000> 을 엽니다. `_config.yml`은 자동으로 다시 로드되지 않으므로, 수정했다면 서버를 재시작하세요.

## 콘텐츠 추가·수정

### 글(교육·공지) 올리기

`_posts/YYYY-MM-DD-slug.md` 파일을 만듭니다. 홈의 "다가오는 교육·세미나"와 "최근 공지사항", 그리고 `/notices/` 목록은 **카테고리**로 글을 골라 보여주므로 카테고리를 꼭 지정해야 합니다.

```yaml
---
layout: single
title: "[보수교육] 제목"
date: 2026-06-08 12:00:00 -0800
categories: [education]   # 교육·세미나는 education, 공지는 notice (둘 다 지정 가능)
tags: [보수교육, 통증]
excerpt: "한 줄 요약"
---
```

- 포스터·전단지 이미지는 `assets/images/`에 `YYYY-MM-DD-slug-flyer.png` 형식으로 둡니다.
- 연회비, 가입 링크 등 공지에 들어가는 외부 링크는 글을 올리기 전에 한 번 확인하세요.

### 자주 바꾸는 항목

| 바꿀 내용 | 수정할 파일 |
|---|---|
| 메뉴, 사이드바 | `_data/navigation.yml` |
| 임원진 정보 | `_data/executives.yml` |
| 연회비 금액 및 Stripe 결제 링크 | `_pages/dues.md` |
| 회원가입 신청서 (Google Forms) | `_includes/membership-form.html` |
| 파트너 협회 | `_includes/partners.html` |
| 홈 문구, 가입 혜택 | `index.md` |
| 이메일, Instagram 링크 | `_config.yml` (`author`, `footer`) |

## 배포

GitHub Pages로 배포하며 도메인은 `CNAME`(`komaa.org`)으로 지정되어 있습니다. 기본 브랜치에 병합하면 사이트에 반영됩니다. 기본 브랜치에는 직접 푸시하지 말고, 기능 브랜치에서 작업한 뒤 Pull Request로 병합하세요.

## 코드 스타일

`.editorconfig`와 `.prettierrc`를 따릅니다: UTF-8, LF, 공백 2칸 들여쓰기, 줄 너비 120.

## 알려진 사항

- `index.html`(`layout: home`)과 `index.md`(`permalink: /`)가 둘 다 홈(`/`)을 가리킵니다. 실제 홈 디자인은 `index.md`입니다. 두 파일이 충돌할 수 있으니 `index.html`을 정리할지 검토하세요.
- `_config.yml`의 `instagram.access_token`은 비어 있고, 홈의 Instagram 피드는 LightWidget iframe(`index.md`)으로 표시합니다. `assets/js/`의 instafeed 스크립트는 현재 어떤 페이지에서도 참조하지 않습니다.
- `Gemfile`에는 `jekyll-algolia`가 있지만 `_config.yml`의 `plugins`에는 없습니다.
- `_data/executives.yml`의 사진·서명은 임시 이미지(placehold.co)이고, 직함은 "2024–2025" 기준입니다.
- `_config.yml`에는 페이지네이션(`paginate: 5`)이 설정되어 있지만, 홈이 splash 레이아웃이라 홈에서는 쓰이지 않습니다.

## 참고 자료

- [Minimal Mistakes 문서](https://mmistakes.github.io/minimal-mistakes/docs/configuration/)
- [Jekyll 문서](https://jekyllrb.com/docs/)
- [GitHub Pages와 Jekyll](https://jekyllrb.com/docs/github-pages/)
