# 01 프로젝트 개요

Portfolio.exe는 2026학년도 2학기 고급웹프로그래밍 기말 과제로 개발한 React 웹 포트폴리오다. 컴퓨터공학 학습 과정과 프로젝트의 목표, 구현 과정, 검증 경험을 한곳에 기록한다. 수업 평가자는 구현 근거를 찾을 수 있고, 이후 인턴십·취업 과정에서는 방문자가 프로젝트와 연락처를 빠르게 찾을 수 있다.

- GitHub 저장소 [ooxygen0v0/portfolio-exe](https://github.com/ooxygen0v0/portfolio-exe)
- GitHub Pages 배포 경로 [Portfolio.exe](https://ooxygen0v0.github.io/portfolio-exe/)
- 로컬 검증 환경은 Windows PowerShell, Node.js `24.20.0`, npm `11.19.0`이다.
- 최종 작업 기준 브랜치는 `feature/final-content`이며 시작 커밋은 `061d6f567ea3abf9213b023f821e86480ffb96be`이다. 릴리스 해시와 배포 증빙은 [최종 검증](07_final_verification.md)에 기록한다.

## 주요 기능

Home의 모의 터미널과 공통 내비게이션으로 콘텐츠를 탐색한다. About은 자기소개, 경력, 자격증을 제공한다. Skills에서는 기술 카테고리를 고르고 대표 프로젝트로 이동한다. Projects에서는 검색과 필터로 Portfolio.exe, miniOS, Linux Kernel Analysis, NodeBird를 찾고 상세 페이지에 접근한다. Projects에는 공개 GitHub 데이터와 향후 계획이 함께 표시된다. 세 언어와 라이트·다크 테마를 지원하며 설정을 브라우저에 저장한다. Contact에서는 공개 연락처의 이동·복사 기능을 제공한다.

## 설치 버전

| 역할 | 패키지 | 선언 범위 | 잠금 및 설치 버전 |
| --- | --- | --- | --- |
| 화면 렌더링 | React / React DOM | ^19.3.1 / ^19.3.1 | 19.3.1 / 19.3.1 |
| 라우팅 | React Router | ^7.18.5 | 7.18.5 |
| 상태 관리 | Redux Toolkit / React Redux | ^2.15.0 / ^9.3.1 | 2.15.0 / 9.3.1 |
| 국제화 | i18next / react-i18next | ^27.1.1 / ^18.0.1 | 27.1.1 / 18.0.1 |
| 모션 | Motion | ^14.12.0 | 14.12.0 |
| 화면 스타일 | Tailwind CSS / @tailwindcss/vite | ^4.3.5 / ^4.3.5 | 4.3.5 / 4.3.5 |
| 번들링 | Vite / @vitejs/plugin-react | ^8.3.6 / ^6.1.2 | 8.3.7 / 6.3.0 |
| 정적 검사 | ESLint | ^10.14.0 | 10.14.0 |

JavaScript·JSX, 브라우저 Fetch API, GitHub REST API도 사용한다. 패키지 선언과 잠금 버전은 `package.json`과 `package-lock.json`에서 확인했고, 설치 버전은 `npm ls --depth=0` 결과와 대조했다.

## 실행과 배포

```sh
npm ci
npm run dev
npm run build
npm run preview
```

개발 서버가 안내하는 주소로 접속한다. 프로덕션 미리보기의 프로젝트 경로는 `/portfolio-exe/`이며 세부 경로는 해시 뒤에 들어간다. GitHub Actions는 `main` push 또는 수동 실행에서 Node LTS를 설치하고 `npm ci`, `npm run build`를 실행한 뒤 `dist/`를 GitHub Pages 산출물로 배포한다. 설정 근거는 [Vite 설정](../vite.config.js)과 [배포 워크플로](../.github/workflows/deploy.yml)다.

최종 로컬 실행 결과와 배포 확인 범위는 [07 최종 검증](07_final_verification.md)에 기록했다. NodeBird와 운영체제 실습 내용은 사용자가 제공한 포트폴리오 자료이며, 이 저장소의 구현 분석은 Portfolio.exe 소스에 근거한다.
