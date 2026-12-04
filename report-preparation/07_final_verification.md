# 07 최종 검증

로컬 검증일은 2026년 12월 4일이다. 대상은 `feature/final-content`의 최종 콘텐츠와 대표 이미지 변경이며 작업 시작 커밋은 `061d6f567ea3abf9213b023f821e86480ffb96be`다.

- PASS는 아래 범위에서 실제 검사에 성공한 항목이다.
- FAIL은 실제 검사에서 실패한 항목이다. 수정한 실패는 재검증 결과를 함께 기록한다.
- NOT TESTED는 실행하지 않은 항목이다.
- SOURCE REVIEW ONLY는 코드 또는 설정을 읽어 동작과 요구사항의 관계를 확인한 항목이다.

## 실행 명령과 결과

| 실행 | 결과 | 확인 범위 |
| --- | --- | --- |
| `npm.cmd run lint` | PASS | ESLint 위반 0건 |
| `npm.cmd run build` | PASS | Vite 8.3.7, 522개 모듈, `dist/index.html` 및 JS·CSS 생성. JS 601.68 kB, gzip 192.74 kB. 500 kB 청크 경고 1건 |
| `npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort` | PASS | 개발 서버 및 루트의 Vite 클라이언트, 진입 모듈과 favicon 응답. 브라우저에서 Home과 터미널 Enter도 확인 |
| `npm.cmd run preview -- --host 127.0.0.1 --port 4173 --strictPort` | PASS | `/portfolio-exe/`의 HTML·JS·CSS·favicon HTTP 200과 파일 유형 |
| `node scripts/check-content.mjs` | PASS | 프로젝트 4개, 활동 4개, 자격증 4개, 3개 언어 |
| `node scripts/step18-check.mjs` | PASS | 필수 파일, 번역 키, 프로젝트 ID 및 아카이브, Skills 17개, 프로젝트 참조, 계획 3개, 이력과 상세 번역 |
| `node scripts/check-render.mjs` | PASS | KO·EN·JA 각각 Home·About·Contact·Skills·Projects, 상세 4개 및 미존재 ID의 React 렌더링 |
| `node --test --test-isolation=none scripts/check-redux.mjs` | PASS | 테스트 3/3. 테마 전환, 터미널 기록과 clear, 검색·필터 초기화 |
| `node scripts/check-contrast.mjs` | PASS | 기존 검사에 정의된 색상 조합 12개, 모두 4.5:1 이상 |
| `git diff --check` | PASS | 변경분 공백 오류 없음 |

초기 콘텐츠 검증에서는 보고서 폴더를 Tailwind의 소스 검색에서 제외한 뒤에도 당시 검증에 사용한 JS와 CSS의 파일 해시가 동일했다. SVG를 추가한 최신 빌드와 브라우저 결과는 아래에 별도로 기록했다.

`package.json`의 자동 테스트용 npm 스크립트는 별도로 정의되어 있지 않아 기존 Node 테스트를 직접 실행했다. 별도 일회성 Python/Node 검사로 locale JSON의 중복 키와 합성 시 겹치는 키를 확인했다. 한국어·영어 UI 번역과 콘텐츠 데이터에는 일본어 쉼표·마침표 혼입이 없었다. 기존 기술명과 외부 API가 반환하는 공개 저장소 제목·설명은 고유명과 원문을 표시한다.

## 브라우저 확인

로컬 프로덕션 미리보기에서 headless Chrome으로 검증했다. 1380×950, 820×1000, 390×844 크기는 데스크톱·태블릿·모바일 레이아웃을 확인하기 위한 뷰포트다.

| 상태 | 확인 범위 |
| --- | --- |
| PASS | Home, About, Skills, Projects, Contact와 4개 상세. 내비게이션, 상세 이동, 뒤로 가기, 상세 새로고침, 없는 ID 안내 |
| PASS | 3개 언어 × 3개 너비 × 6개 경로(Home, About, Skills, Projects, NodeBird 상세, Contact)에서 가로 넘침·카드 크기 측정. 데스크톱 Skills 전체 높이, 행별 카드 높이, Future Projects 태그 하단 여백 일치 |
| PASS | 3개 언어 `Hello World!`, 언어 저장 및 새로고침, 양방향 테마 전환과 새로고침 유지. 라이트·다크 배경을 비교했고 라이트 모드에서 Skills·Projects·Contact의 3개 너비를 추가 확인했다. 모바일 메뉴 닫힘·Escape 포커스, About 바로가기 포커스 확인 |
| PASS | 검색어 대소문자·공백 처리, 기술 키워드와 카테고리 조합, 빈 결과, 초기화, Skills 필터 및 NodeBird 연결 |
| PASS | 터미널 도움말, 소개, 프로젝트·기술 목록, 가상 파일과 경로, GitHub 출력, 명령 회상, clear |
| PASS | GitHub 공개 API 실제 프로필/저장소 요청 각각 HTTP 200과 프로필 이미지 출력. 별도 테스트 응답으로 성공, fork 제외, 캐시, 404·429·500 오류 UI 확인 |
| PASS | Contact의 링크 및 `mailto:`, GitHub·이메일 복사의 실제 클립보드 값, 권한 거부 시 안내. 외부 새 탭 링크의 설정과 상세의 공개 URL을 확인 |
| PASS | 스크롤 등장 전 투명도 0, 뷰포트 진입 후 1 확인. 모션 감소 환경에서는 Skills 카드가 이동 없이 표시됐다. 검증 세션의 브라우저 미처리 예외 0건, 로컬 자원 응답 실패 0건 |
| SOURCE REVIEW ONLY | HashRouter, Vite 배포 기본 경로와 GitHub Actions 설정. 실제 메일 발송과 외부 계정 로그인은 별도 검증 대상 |
| NOT TESTED | 실제 휴대기기, Safari·Firefox, 화면 읽기 프로그램, 전체 접근성 감사, 최종 GitHub Actions 실행과 공개 배포본의 신규 변경 |
| NOT TESTED | 외부 프로젝트인 miniOS, Linux Kernel Analysis, NodeBird 자체의 코드·기능 시험. miniOS 상세의 기존 기록은 과거 실습 기록이며, 이번 검증 결과에 합산하지 않았다. |

## 오류와 경고

### 대표 이미지 추가 후 재검증

- PASS · `npm.cmd run lint`, `npm.cmd run build`, `node scripts/check-content.mjs`, `node scripts/step18-check.mjs`, `node scripts/check-render.mjs`. 초기 렌더링 검사에서 Vite가 Windows 실행 제한에 걸려 승인된 로컬 환경에서 재실행했다. 최종 빌드의 JS는 603.42 kB, gzip 193.40 kB이며 500 kB 청크 경고가 남았다.
- PASS · Chrome에서 1440px 및 390px 너비, KO·EN·JA, 라이트·다크 테마를 확인했다. NodeBird 카드·상세와 HexaVerse 카드의 이미지, 16:9 비율, 현지화된 대체 텍스트와 캡션을 확인했다. 같은 행의 카드 높이와 Future Projects 태그 하단 정렬을 확인했고 가로 넘침이 없었다.
- PASS · 미리보기에서 두 `/portfolio-exe/images/` 경로가 HTTP 200과 `image/svg+xml`로 응답했다. 로컬 자원 404와 브라우저 미처리 예외는 없었다. 로컬 실행 화면은 검증용으로 캡처했다.

| 우선순위 | 관찰 | 처리 |
| --- | --- | --- |
| P0 | 기본 제한 환경에서 Vite 빌드의 Windows 하위 프로세스 실행이 `EPERM`으로 실패 | 승인된 로컬 실행으로 재실행하여 성공. 빌드 스크립트와 의존성 변경 없이 확인 |
| P0 | 초기 `vite preview`에서 빌드 JS의 `/portfolio-exe/` 요청에 404가 반환되어 첫 렌더링 실패 | `vite.config.js`에서 preview에도 배포 기본 경로를 적용. 개발은 루트, preview는 배포 경로에서 확인 |
| P1 | 기존 Skills 카드 크기 불일치, 오래된 프로젝트·번역·테스트 구성 | 콘텐츠 교체, 하단 정렬, 정적·렌더링 검사와 브라우저 검사로 재검증 |
| P2 | 빌드에서 압축 전 최소화 JS 청크 500 kB 초과 경고 | 이번 범위에 기록. 최종 빌드는 정상 완료 |

## 제출 파일과 보안 확인

| App 소스 ZIP에 포함할 파일 | 근거 |
| --- | --- |
| `src/`, `public/`, `index.html` | 앱 진입, 정적 리소스와 데이터. `public/images/projects/nodebird-chat.svg`와 `public/images/future/hexaverse-concept.svg`를 포함한다. |
| `package.json`, `package-lock.json` | 의존성과 실행 명령 |
| `vite.config.js`, `eslint.config.js` | 실행·빌드와 정적 검사 설정. Tailwind 연동은 Vite 설정에 포함 |
| `README.md`, `scripts/check-content.mjs`, `scripts/step18-check.mjs`, `scripts/check-render.mjs`, `scripts/check-redux.mjs`, `scripts/check-contrast.mjs` | 설명과 안내된 검증 명령 재현 |

`node_modules/`, `.git/`, `.vscode/`, 로그·캐시·임시 파일, 비밀값을 가진 `.env`, `docs/`, `report-preparation/`는 기본 앱 소스 제출에서 제외한다. `dist/`와 `.github/workflows/deploy.yml`은 교수님 양식에 빌드 결과 또는 배포 재현을 요구하는 항목이 있는지 확인한 뒤 포함 여부를 결정한다. 보고서의 Markdown 9개는 별도 전달 자료다.

소스, README, 스크립트, 개발 기록, 보고서 자료의 텍스트를 대상으로 토큰·API 키·비밀번호 대입·개인 키·로컬 절대 경로 패턴을 점검했다. 해당 패턴은 발견되지 않았으며 이메일 형태는 기존 공개 연락처 설정에서만 확인했다. 복무 정보는 기존 공개 직무·업무 범위 안에서 유지했다.

교수님의 원본 PPT/양식, 영상 요구, 제출 압축 형식 및 `dist/` 포함 기준을 확인해야 한다. 소스 ZIP은 원본 요구사항을 확인할 때까지 검토용으로 사용한다.
