# STATUS

_마지막 갱신: 2026-12-20 · 처음 내용은 README와 커밋 기록에서 옮김_

작업을 끝낸 에이전트는 "지금"·"다음"·"열린 질문"과 날짜를 고칩니다. 결정은 [DECISIONS.md](DECISIONS.md)에 씁니다.

## 지금

- 2026-12-18 Jekyll → Astro + Tailwind 전환과 새 디자인, 홈 연도별 활동 대시보드 (PR #5, #6). `master`에 push하면 GitHub Actions로 GitHub Pages에 배포됩니다.
- 2023–2026 강의 주제 보강 (PR #7~#9), 2027 연회비 안내 글과 납부 페이지 갱신 (2026-12-18).

## 다음

- 정해진 다음 작업 없음.

## 열린 질문

1. [docs/2026-activity-inventory.md](docs/2026-activity-inventory.md) "6. 빈 곳"의 항목들 (1월 30일 강의 주제, 행사 참석 인원, 총회 결과와 임원진 갱신, 2027 계획 등). PR #7~#9로 일부가 채워졌을 수 있어 확인이 필요합니다.
2. `src/data/executives.yml`은 2024–2025 임원진 기준입니다 (인벤토리 문서 기준).

## 세션 로그

- 2026-12-30 · claude
  - 완료: AGENTS.md의 시작 pull 명령에 --no-rebase 추가 (pull.rebase=true에서 수정 중인 파일이 있으면 거부되던 문제)
