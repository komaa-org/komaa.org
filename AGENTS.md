# AGENTS.md

KOMAA 웹사이트(komaa.org) 저장소의 에이전트 진입점입니다. 공개 저장소이므로 회원 명단, 개인 연락처, 금액 정산 내역, 비밀 값은 올리지 않습니다.

1. [STATUS.md](STATUS.md): 지금 상태와 다음 할 일
2. [DECISIONS.md](DECISIONS.md): 결정 기록
3. [DESIGN.md](DESIGN.md): 디자인 규칙
4. [README.md](README.md): 구조, 명령, 콘텐츠 올리는 법

코드나 문서를 바꾼 작업을 끝낼 때는 STATUS.md를 고치고, 새 결정은 DECISIONS.md 끝에 한 줄로 덧붙입니다.

Jiman의 Mac에서 작업할 때는 그의 공용 에이전트 규칙(`~/workspace/agentos/AGENTS.md`)도 따르고, 끝낼 때 `session-log` 스킬로 기록할 수 있습니다:
`~/workspace/agentos/skills/session-log/scripts/session-log.sh -a <에이전트> --done "..." --next "..." [--decision "..."]`
이 저장소에 관한 것은 이 파일과 위 문서가 우선합니다.
