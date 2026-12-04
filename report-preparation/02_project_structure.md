# 02 프로젝트 구조와 데이터 전달

## 주요 디렉터리

```text
portfolio-exe/
├── .github/workflows/deploy.yml
├── docs/
├── public/
│   └── images/                       # NodeBird 삽화와 HexaVerse 콘셉트
├── scripts/
├── src/
│   ├── assets/
│   ├── components/
│   ├── config/
│   ├── data/
│   │   ├── aboutLayout.js
│   │   ├── futureProjects.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── hooks/useGithub.js
│   ├── locales/
│   ├── pages/
│   ├── store/
│   │   ├── store.js
│   │   └── slices/                     # project, terminal, theme
│   ├── utils/                          # getLocalized, githubApi, terminalEngine
│   ├── App.jsx
│   ├── i18n.js
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

`main.jsx`는 테마를 연결하고 `Provider`와 `HashRouter`로 앱을 감싼다. `App.jsx`는 공통 `Navbar`와 `AnimatedRoutes`를 출력한다. `pages/`에 라우트별 페이지가 있고 `components/`에는 각 페이지가 조합하는 공통 UI와 기능 컴포넌트가 있다. `config/`에는 공개 GitHub 사용자와 연락처 설정이 있다. `scripts/`에는 콘텐츠, 정적 검사, 렌더링, Redux, 색상 대비 검사가 있다. `public/`은 정적 리소스, `docs/`는 기존 개발 기록을 담는다.

## 컴포넌트 관계

```mermaid
flowchart TD
  Main["main.jsx: StrictMode · Provider · HashRouter"] --> App
  App --> Navbar
  Navbar --> LanguageSwitcher
  Navbar --> ThemeToggle
  App --> AnimatedRoutes
  AnimatedRoutes --> Home
  AnimatedRoutes --> About
  AnimatedRoutes --> Skills
  AnimatedRoutes --> Projects
  AnimatedRoutes --> ProjectDetail
  AnimatedRoutes --> Contact
  Home --> Terminal
  About --> SectionJump
  About --> ProfileStory
  Skills --> SkillCard
  Projects --> ProjectCard
  Projects --> GitHubSection
  Projects --> FutureProjects
  ProjectCard --> ProjectIllustration
  FutureProjects --> ProjectIllustration
  ProjectDetail --> ProjectIllustration
  ProjectDetail --> ProjectMedia
  ProjectDetail --> TestResults
  Contact --> CopyButton
```

여러 페이지와 카드 목록에서 `Reveal`을 공유한다. 위 그림의 `ProjectMedia`는 `ProjectDetail.jsx` 안의 함수 컴포넌트다. `TestResults`는 miniOS 상세의 검증 단계에서 렌더링된다.

## 라우팅

| 해시 경로 | 페이지 | 탐색 예 |
| --- | --- | --- |
| `#/` | Home | 공통 메뉴, 브랜드 링크 |
| `#/about` | About | 공통 메뉴, 내부 섹션 이동 |
| `#/skills` | Skills | 공통 메뉴, 카테고리 필터 |
| `#/projects` | Projects | Home·Contact 버튼, 공통 메뉴 |
| `#/projects/:id` | ProjectDetail | ProjectCard, Skills 관련 프로젝트 링크 |
| `#/contact` | Contact | Home 버튼, 공통 메뉴 |

프로젝트 ID는 `minios`, `portfolio-exe`, `linux-kernel-analysis`, `nodebird`다. 상세 컴포넌트는 `useParams()`로 ID를 읽고 대표 목록에서 항목을 찾는다. Campus Scheduler는 보관 목록에 있어 Java 카드의 학습 경험 텍스트로 연결된다.

## 상태와 Props

| 입력 | 전달 경로 | 화면 출력 |
| --- | --- | --- |
| `data/projects.js` | `Projects` → `ProjectCard project={project}` → `getLocalized` | 제목, 유형, 기술, 상세 링크 |
| `data/skills.js` | `Skills`가 필터링 및 `projectId` 조회 → `SkillCard`의 `name`, `description`, `category`, `project`, `usage` | 기술 설명과 프로젝트 링크 또는 학습 경험 |
| `data/profile.js`, `aboutLayout.js` | `About`과 `ProfileStory`가 모듈을 읽고 `SectionJump`에 대상 ID 전달 | 소개, 이동 버튼, 경력, 자격증, 어학 |
| `data/futureProjects.js` | `FutureProjects`가 항목 및 목표 배열 순회 | 계획 3장과 예상 기술·관련 역량 |
| `locales/` | `i18n.js`에 기본 및 extra 번역 등록 → `useTranslation` | UI 번역, 언어 변경 후 다시 렌더링 |
| 검색·테마·터미널 명령 | `dispatch` → 각 slice → `useSelector` 구독 | 검색 결과, 테마 버튼, 터미널 프롬프트·출력 |
| GitHub 사용자 설정 | `GitHubSection` → `useGithub` → `githubApi` | 요청 상태, 공개 프로필과 저장소 |

Skills의 선택 카테고리, 모바일 메뉴 열림, 복사 상태, 터미널 입력 문자열은 해당 컴포넌트에 둔다. 터미널의 명령 기록·가상 경로, 프로젝트 목록 필터, 앱 테마는 Redux store에 둔다. 테마와 언어 설정은 `localStorage`, GitHub 응답은 `sessionStorage`를 사용한다.
