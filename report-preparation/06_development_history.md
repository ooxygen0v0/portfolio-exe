# 06 Git 기록으로 확인한 발전 과정

아래 날짜와 해시는 로컬 Git 이력에 근거한다. PR 번호는 병합 커밋 제목에서 확인했다.

| 날짜 | 커밋 | 확인한 변경과 주요 근거 |
| --- | --- | --- |
| 2026-11-11 | `6e2bdc3` | 이 저장소의 초기 프로토타입. 5개 페이지와 상세, UI/콘텐츠 번역, 테마 Context, 터미널 명령, GitHub Hook, 렌더링 자료와 정적 검사 기반을 포함했다. `src/App.jsx`, `src/i18n.js`, `src/components/Terminal.jsx`, `scripts/step18-check.mjs` |
| 2026-11-11 | `a1852a0` | GitHub Pages 워크플로와 배포 기본 경로, 해시 라우팅 설정. `.github/workflows/deploy.yml`, `vite.config.js`, `src/main.jsx` |
| 2026-11-11 | `fc9fd70`, `b5e785d` | Home 탐색·버튼과 프로젝트 카드 개선. `src/pages/Home.jsx`, `src/components/ProjectCard.jsx` |
| 2026-11-12 | `9ae77d7` → `d91e186` (PR #1) | About 콘텐츠와 구조, 향후 계획 카드, 프로젝트 정보 계층 및 3개 언어 렌더링 검사 추가. `src/data/profile.js`, `src/components/FutureProjects.jsx`, `scripts/check-render.mjs` |
| 2026-11-12 | `3384721` → `5d7f68d` (PR #2) | 소개와 상세 표현을 다듬고 About 섹션 이동, Contact 복사 피드백, 테스트 표시, 대비 검사를 보강. `src/components/SectionJump.jsx`, `src/components/CopyButton.jsx`, `src/components/TestResults.jsx`, `docs/content-clarity-review.md` |
| 2026-11-17 | `f22a5ea` → `33ff2ba` (PR #3) | 중간 점검용 README와 터미널·공통 화면 수정. `README.md`, `src/components/Terminal.jsx`, `src/index.css` |
| 2026-11-28 | `7e6fd1d` → `061d6f5` (PR #4) | 테마·터미널·프로젝트 검색 상태를 Redux Toolkit에 통합. store·slice·Redux 테스트 추가. `src/store/`, `scripts/check-redux.mjs`, `docs/redux-toolkit-integration.md` |
| 2026-12-04 | 작업 트리 | 세 언어 최종 문구, 기술 17개, 대표 프로젝트 4개, 향후 계획 3개, 카드 정렬과 Contact 간소화. 로컬 미리보기의 자원 경로를 맞추고 검증 및 보고서 근거 자료를 작성했다. |

프로토타입 커밋에 이미 언어·테마·터미널·GitHub 조회가 들어 있다. 따라서 기능의 최초 도입은 저장소에 기록된 최초 시점까지 확인할 수 있다. 테마를 Context에서 Redux로 옮긴 시점은 11월 28일 커밋으로 확인된다. `midterm-2026-11-17` 태그는 `5d7f68d`를 가리키며, 중간 점검용 README 커밋 `f22a5ea`와 그 병합 `33ff2ba`는 별도다. 실제 중간 제출본의 기준은 원본 파일로 확인하는 편이 정확하다.

Feature Freeze 단계의 최종 변경은 콘텐츠와 요청된 레이아웃, 로컬 재현의 오류 수정에 해당한다. 검증 결과는 [07 최종 검증](07_final_verification.md)에 정리했다.

## 확보할 원본

초기 기획서, 실제 중간 제출 보고서, 교수님의 최종보고서 양식과 평가 안내 PPT가 현재 저장소에 없다. 초기 계획 대비 변화는 원본을 확보한 뒤 위 Git 이력과 대조한다. miniOS 과제 결과 캡처와 NodeBird·Linux 실습의 소스 또는 실행 기록은 추가 근거로 사용할 수 있다.
