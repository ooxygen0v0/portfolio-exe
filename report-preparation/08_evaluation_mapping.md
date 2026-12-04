# 08 평가 기준 대응

사용자가 제공한 평가 기준은 항목당 5점, 총 20점이다. 각 항목의 점수는 교수님의 평가로 결정된다. 원본 양식의 제출 항목은 최종 제출 전에 확인한다.

| 평가 항목 | 구현과 핵심 근거 | 보고서에서 설명할 내용 | 실행 화면 | 확인이 필요한 부분 |
| --- | --- | --- | --- | --- |
| 코드 구현 능력 · 5점 | `Projects.jsx`의 제어 검색 입력과 `filter`, `projectSlice.js`의 action, `Terminal.jsx`의 제출·기록 처리, `useGithub.js`의 `useEffect`와 요청 취소 | 사용자 입력 → Redux 또는 지역 상태 업데이트 → 파생 결과 출력 과정을 검색과 터미널 예시로 설명한다. 조건부 UI의 빈 검색 결과와 API 오류도 언급한다. | 검색 전후·빈 결과, 터미널 명령 결과 | GitHub 외부 API는 상태별 실험과 실제 요청 결과를 구분해 표기한다. |
| 컴포넌트 설계 · 5점 | `main.jsx`의 `Provider`와 `HashRouter`, `Projects.jsx`의 `<ProjectCard project={project} />`, `SkillCard.jsx`의 Props 계약, `getLocalized.js` | 정적 데이터와 컴포넌트를 분리하고 같은 데이터로 목록, 상세, Skills 링크, 터미널을 갱신한 과정에 주목한다. 공통 `Reveal`과 `CopyButton`의 역할도 설명한다. | 대표 목록, NodeBird 상세, Skills 관련 링크 | 구조도에서 라우트 및 사용자 상태의 소유 위치를 실제 코드와 대조한다. |
| UI/UX 디자인 · 5점 | `Navbar.jsx`의 모바일 메뉴·키보드 포커스 처리, `SectionJump.jsx`, `SkillCard.jsx`, `FutureProjects.jsx`, `Contact.jsx` | 정보 우선순위, 태그·카드 배치, 모바일 탐색, 테마와 언어 전환, Contact의 이동·복사 피드백을 실행 화면으로 설명한다. | Skills, Future Projects, Contact, 두 테마 또는 모바일 비교 | 최종 캡처에서 영어·일본어 상태 표시와 긴 본문을 읽을 수 있는지 확인한다. |
| 독창성 및 발전 정도 · 5점 | `terminalEngine.js`의 가상 파일 조회, `i18n.js`의 세 언어, `githubApi.js` 세션 캐시, 커밋 `7e6fd1d`의 Redux 통합 | 페이지와 터미널에서 공유 데이터를 탐색하는 방식, 브라우저 언어·테마 저장, 중간 점검 이후의 상태 관리 발전을 Git 이력과 연결한다. | Home 터미널, GitHub 성공 또는 오류 화면, Git 이력 | 초기 기획서·중간 제출 원본이 추가로 필요하다. HexaVerse와 일본 인턴십은 향후 계획으로 표시한다. |

실제 코드 원문은 [03 React 구현](03_react_implementation.md)과 [04 기능 분석](04_feature_analysis.md), 이력은 [06 발전 과정](06_development_history.md), 실행과 캡처 항목은 [07 검증](07_final_verification.md) 및 [09 가이드](09_screenshot_video_guide.md)를 참고한다.
