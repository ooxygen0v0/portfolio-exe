# Portfolio.exe

컴퓨터공학 학습 과정과 개발 경험을 소개하는 **React 기반 다국어 개발자 포트폴리오**입니다. 2026학년도 2학기 고급웹프로그래밍 기말 프로젝트로 제작했으며, 웹 페이지에 접근하는 방식과 함께 모의 Linux 터미널로 콘텐츠를 탐색할 수 있습니다.

## 주요 기능

- **5개 페이지:** Home, About, Skills, Projects, Contact
- **프로젝트 탐색:** 카테고리 필터, 텍스트 검색, 상세 페이지
- **기술 스택 탐색:** 분야별 필터
- **인터랙티브 터미널:** `help`, `ls`, `cd`, `cat`, `whoami` 등 미리 정의한 명령어 실행 (실제 운영체제 명령은 실행하지 않습니다)
- **다국어:** 한국어, 영어, 일본어
- **테마:** 다크 / 라이트 모드 및 사용자 설정 저장
- **애니메이션:** 스크롤 등장 및 페이지 전환
- **GitHub 연동:** GitHub 공개 프로필과 공개 저장소 조회 (GitHub REST API)
- **반응형 UI:** 모바일 / 태블릿 / 데스크톱 대응

## 기술 스택

- React, Vite
- JavaScript (JSX)
- Tailwind CSS v4
- React Router
- Redux Toolkit / React Redux
- Motion for React
- i18next / react-i18next
- GitHub REST API

## 프로젝트 소개

| 프로젝트 | 요약 |
| --- | --- |
| miniOS | C 기반 운영체제 수업 실습. 스케줄링·동기화 및 메모리 프레임 관리와 VM 로딩 |
| Portfolio.exe | React 기반 3개 언어 포트폴리오 구현 및 GitHub Pages 배포 |
| Linux Kernel Analysis | Linux 커널의 프로세스, 스케줄링, 동기화, 메모리 관리 소스 분석과 시스템 실험 |
| NodeBird | Node.js 교재 기반 SNS, SQLite 전환, REST API, 테스트, 실시간 채팅 실습 |

Campus Scheduler는 `src/data/projects.js`의 `archivedProjects`에 보관합니다. Projects 하단에는 HexaVerse, Python Data Analysis Project, IT Internship in Japan을 향후 계획으로 표시합니다.

> 위 항목들은 포트폴리오에서 **소개하는 프로젝트**입니다. 소스코드가 모두 이 저장소에 포함되는 것은 아닙니다.

## 로컬 실행

로컬 검증 환경은 Node.js 24와 npm 11입니다.

```bash
npm ci
npm run dev
```

터미널에 표시되는 로컬 URL(일반적으로 `http://localhost:5173`)로 접속합니다.

검사 및 빌드:

```bash
npm run lint
npm run build
npm run preview
```

Windows PowerShell에서 npm 실행 정책 문제가 있는 경우 `npm` 대신 `npm.cmd`를 사용해도 됩니다.

## 설정

- `src/config/github.js`: 표시할 공개 GitHub 사용자 이름
- `src/config/contact.js`: 연락처 이메일 (비워 두면 이메일 카드 숨김)
- `src/data/projects.js`: 프로젝트 콘텐츠와 언어별 설명
- `src/data/skills.js`: 기술 스택 콘텐츠와 언어별 설명
- `src/data/profile.js`: 소개, 학습·활동·자격증 콘텐츠
- `src/data/futureProjects.js`: 향후 프로젝트, 학습 및 진로 계획

콘텐츠 검사:

```bash
node scripts/check-content.mjs
node scripts/step18-check.mjs
node scripts/check-render.mjs
node --test --test-isolation=none scripts/check-redux.mjs
node scripts/check-contrast.mjs
```

**주의:** 이 저장소는 브라우저에서 실행하는 프런트엔드 프로젝트입니다. `src`에 작성한 값은 사용자에게 노출될 수 있으므로 비밀번호, 비밀 토큰, 개인 API 키를 저장하지 마세요. GitHub 공개 API 조회에 별도 개인 토큰을 넣지 않습니다.

## 구조와 배포

- `src/pages/` 및 `src/components/`에 페이지와 재사용 UI를 둡니다.
- `src/store/`는 테마, 터미널 기록, 프로젝트 필터 상태를 관리합니다.
- `src/locales/`와 `src/data/`에서 세 언어의 UI 문구와 포트폴리오 콘텐츠를 관리합니다.
- `src/hooks/useGithub.js`와 `src/utils/githubApi.js`가 공개 API 조회를 담당합니다.
- `.github/workflows/deploy.yml`은 `main`에 변경이 반영되면 빌드 산출물인 `dist/`를 GitHub Pages에 배포합니다. 로컬 프로덕션 미리보기와 배포는 `/portfolio-exe/` 경로와 해시 라우팅을 사용합니다.

[GitHub 저장소](https://github.com/ooxygen0v0/portfolio-exe) · [GitHub Pages](https://ooxygen0v0.github.io/portfolio-exe/)

## 개발 현황

주요 기능을 구현하고 최종 제출을 위한 다국어 콘텐츠, 대표 프로젝트 4개와 카드 정렬을 반영했습니다. 위 검증 명령으로 같은 상태를 로컬에서 확인할 수 있습니다.
