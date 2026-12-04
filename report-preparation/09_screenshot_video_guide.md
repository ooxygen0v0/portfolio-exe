# 09 보고서 캡처와 시연 가이드

`npm run build` 후 `npm run preview`가 안내하는 `/portfolio-exe/` 주소를 사용한다. 아래 페이지 경로는 그 주소에 붙이는 해시다. 큰 화면은 1366px 전후, 모바일은 약 390px에서 확인하고 캡처한다. 표의 파일명은 저장할 때 사용하는 예시다.

## 핵심 화면

| 화면과 주소 | 수행 동작 | 포함할 정보 | 보고서 용도와 평가 항목 | 파일명 |
| --- | --- | --- | --- | --- |
| Home `#/` | 첫 화면 확인 후 터미널에 `help`, `projects`, `cd projects`, `cat nodebird.txt` 순으로 입력 | `Hello World!`, 이름·전공, 주요 버튼과 NodeBird 터미널 출력 | 디자인 개요·터미널 동작. UI/UX, 코드, 독창성 | `01_home_terminal.png` |
| About `#/about` | Experience와 Language 영역으로 이동하고 자격증까지 확인 | 자기소개 섹션, KATUSA 역할/기간, Guelph 수료, 자격증 4개 | 콘텐츠 계층 및 섹션 탐색. 컴포넌트, UI/UX | `02a_about_experience.png`, `02b_about_credentials.png` |
| Skills `#/skills` | 전체 버튼 선택. 영어로 바꾸고 첫 몇 행을 표시 | Python 학습 경험, 동일 카드 높이, 활용 프로젝트 링크 | 데이터 기반 컴포넌트와 정렬. 컴포넌트, UI/UX | `03_skills_alignment.png` |
| Projects `#/projects` | 전체 목록과 검색어 `Socket.IO` 입력 후 Web 분류 선택 | 대표 프로젝트 4개가 보이는 기본 화면, 검색어, 남은 결과와 결과 수 | 검색 이벤트와 조건부 목록. 코드, 컴포넌트, UI/UX | `04a_featured.png`, `04b_search_filter.png` |
| NodeBird `#/projects`와 `#/projects/nodebird` | 목록에서 NodeBird 썸네일을 확인하고 상세로 이동한다. 대표 이미지와 구현 영역을 각각 캡처한다. | 카드 썸네일, 상세의 실시간 채팅 UI 예시 캡션, 교재 실습 유형과 Chapter 9~12 | 상세 라우팅, 기능 설명용 삽화, 단계별 콘텐츠. 코드, 컴포넌트, UI/UX | `05a_nodebird_card.png`, `05b_nodebird_detail.png` |
| 앞으로의 프로젝트와 도전 `#/projects` 하단 | 넓은 화면에서 세 카드를 캡처한 뒤, 모바일 너비에서 HexaVerse 이미지와 캡션을 다시 캡처한다. | HexaVerse의 개발 계획 상태와 게임 개발 구상 이미지 캡션, 나머지 계획의 상태·목표, 데스크톱 하단 태그 정렬 | 계획 정보 구분과 반응형 정렬. UI/UX | `06a_future_projects.png`, `06b_hexaverse_mobile.png` |
| 테마와 언어 `#/` 또는 `#/projects` | 동일 위치를 라이트/다크로 저장하고 영어·일본어 선택 | 같은 레이아웃, 테마 버튼, 언어 선택, 번역 UI | 사용자 설정과 상태 동기화. 코드, UI/UX, 독창성 | `07a_dark.png`, `07b_light.png`, `07c_ja.png` |
| 모바일·Contact `#/contact` | 좁은 화면에서 메뉴를 열고 Contact로 이동해 링크 복사 | 모바일 메뉴 또는 메뉴 전환 결과, GitHub·Email 버튼과 복사 상태 | 반응형 탐색과 피드백. UI/UX | `08a_mobile_menu.png`, `08b_contact.png` |

## 선택 화면

| 화면과 주소 또는 명령 | 수행 동작 | 포함할 정보 | 보고서 용도와 평가 항목 | 파일명 |
| --- | --- | --- | --- | --- |
| GitHub `#/projects` | GitHub 영역까지 스크롤하고 응답을 기다린다 | 공개 프로필·저장소 또는 오류 안내와 연결 링크 | 비동기 UI의 실제 상태. 코드, 독창성 | `09_github.png` |
| 빌드 `npm run build` | 명령이 끝날 때까지 기다린다 | 빌드 성공 문구, 산출물 목록, 경고가 있으면 해당 문구 | 재현 및 검증 근거. 코드 | `10_build.png` |
| 최종 배포 GitHub Actions·Pages | 릴리스 승인과 병합 이후 실행 기록과 공개 주소를 열고 상세 새로고침 | 같은 커밋의 워크플로 성공, 공개 사이트 주소와 상세 경로 | 배포·발전 과정 근거. 독창성 | `11a_actions.png`, `11b_deployed.png` |

기록할 때는 브라우저의 계정 메뉴와 작업 환경의 개인 경로를 화면에서 가린다. 시연 영상이 요구되면 Home과 터미널 → About과 Skills → 검색과 NodeBird 상세 → 향후 계획 → 모바일·Contact 순으로 시연한다. 영상 유무, 파일 형식과 제한 시간은 교수님의 최종보고서 양식에서 확인한다.
