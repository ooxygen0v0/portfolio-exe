# Portfolio.exe Redux Toolkit 도입 결과

Portfolio.exe의 테마, 터미널 세션, 프로젝트 목록의 검색 조건을 Redux Toolkit으로 관리한다. 터미널을 사용하다 다른 페이지를 방문해도 작업을 이어갈 수 있고, 프로젝트 상세를 읽은 뒤 목록으로 돌아오면 이전 검색과 카테고리가 적용된 상태에서 탐색을 계속할 수 있다.

## 1. 도입 전후 아키텍처

| 상태 | 도입 전 | 도입 후 |
| --- | --- | --- |
| 테마 | HTML이 첫 화면의 테마를 적용하고 ThemeProvider가 같은 초기값을 다시 계산 | HTML이 적용한 테마로 Redux를 초기화하고 Store 구독으로 DOM과 저장소를 갱신 |
| 터미널 | Home의 Terminal 내부에 기록과 디렉터리 보관. 라우트 이동 시 초기화 | Store에 실행 기록, 현재 디렉터리, 방향키 탐색용 명령 목록 보관 |
| 프로젝트 목록 | Projects 내부에 검색어와 카테고리 보관. 상세 이동 후 초기화 | Store에 검색어와 카테고리 보관. 데이터와 현재 언어를 이용해 렌더링 시 결과 계산 |

```mermaid
flowchart LR
  subgraph Before["도입 전"]
    HTML1["HTML 초기 테마"] --> DOM1["HTML 테마 클래스"]
    Context["ThemeProvider와 useState"] --> Toggle1["ThemeToggle"]
    Context --> DOM1
    Router1["HashRouter"] --> Terminal1["Terminal 로컬 세션"]
    Router1 --> List1["Projects 로컬 필터"]
  end
  subgraph After["도입 후"]
    HTML2["HTML 초기 테마"] --> Store["Redux Store"]
    Store --> Provider["React Redux Provider"]
    Provider --> Router2["HashRouter"]
    Router2 --> Toggle2["ThemeToggle"]
    Router2 --> Terminal2["Terminal"]
    Router2 --> List2["Projects"]
    Store --> Sync["테마 구독 함수"]
    Sync --> DOM2["HTML 테마 클래스와 localStorage"]
  end
```

## 2. Slice와 상태 수명

| Slice | 상태와 Action | 사용자 동작 |
| --- | --- | --- |
| Theme | `mode`, `toggleTheme` | 다크·라이트를 전환한다. 기존 `portfolio-theme` 키와 시스템 선호 설정을 사용한다. HTML이 React 실행 전에 테마를 적용한다. |
| Terminal | `directory`, `history`, `commands`, `commandExecuted` | 명령을 제출하면 실행 전 경로가 포함된 출력 기록과 실행 후 경로를 한 번에 갱신한다. ↑·↓로 이전 명령을 찾고 가장 최신 위치에서 작성 중이던 입력을 복원한다. `clear`는 화면에 표시된 실행 기록을 지운다. 현재 경로와 방향키 탐색 기록의 수명은 탭에서 앱을 새로 로드할 때까지다. |
| Project | `search`, `category`, `setSearch`, `setCategory`, `resetFilters` | 상세 페이지를 다녀와도 검색 조건을 유지한다. 필터 초기화 버튼으로 검색어와 카테고리를 함께 기본값으로 되돌린다. 브라우저 새로고침 시 기본값부터 시작한다. |

라우트 전환을 넘어 유지할 값은 Store에 둔다. 터미널 입력 문자열은 `useState`로 관리하고 방향키 탐색 위치, 임시 입력, 스크롤 영역은 `useRef`에 둔다. `terminalEngine.js`는 기존의 명령 판정과 출력 생성을 담당한다. 기록을 그릴 때 현재 i18next 언어로 출력을 생성하므로 이전 명령의 출력도 언어 전환에 맞춰 표시된다. GitHub 요청과 응답은 기존 `useGithub`와 API 모듈에서 관리한다.

## 3. Action에서 화면 반영까지

1. `configureStore`가 세 Slice의 reducer를 하나의 Store에 결합하고 테마 초기값을 전달받는다. 개발 환경에서는 Redux DevTools 연결과 기본 개발 검사를 사용한다. `main.jsx`의 `Provider`가 `HashRouter` 바깥에서 같은 Store를 전체 화면에 제공하므로 라우트 컴포넌트가 다시 마운트되어도 상태를 읽을 수 있다. [configureStore 공식 문서](https://redux.js.org/toolkit/api/configureStore) · [Provider 공식 문서](https://react-redux.js.org/api/provider)
2. `createSlice`가 reducer 이름을 바탕으로 Action 생성 함수와 타입을 만든다. 예를 들어 `toggleTheme()`은 `theme/toggleTheme` Action을 생성한다. reducer 안의 대입과 배열 추가는 Immer가 처리해 이전 상태를 보존하고 새 상태를 만든다. [createSlice 공식 문서](https://redux.js.org/toolkit/api/createSlice)
3. 테마 버튼의 `useDispatch`가 Action을 보내면 theme reducer가 `mode`를 갱신한다. Store 구독 함수가 HTML의 `dark` 클래스, `color-scheme`, 저장 값을 동기화한다. `useSelector(selectTheme)`의 반환값이 바뀌면 테마 버튼이 새 레이블과 아이콘을 그린다. [React Redux Hooks 공식 문서](https://redux.js.org/react-redux/api/hooks)
4. Terminal과 Projects도 각 Slice를 구독한다. 터미널은 명령 제출 시 엔진이 반환한 경로와 `clear` 여부를 Action에 담고, Projects는 받은 검색 조건과 현재 언어로 카드 목록을 계산한다.

## 4. Redux를 선택한 이유와 비용

기존 Context와 로컬 상태는 코드량이 적고 컴포넌트 근처에서 읽기 쉽다. 라우트 밖으로 로컬 상태를 끌어올리거나 Context를 추가해도 세션을 유지할 수 있다. Redux Toolkit을 사용하면 세 영역의 변경을 이름이 붙은 Action으로 추적하고, React를 띄우기 전에 Store 단위로 검증할 수 있다. 패키지 의존성과 Store, Action, selector 코드가 추가되고 개발자가 상태의 수명과 직렬화 가능성을 관리해야 한다.

## 5. 변경 파일

| 파일 | 변경 사항 |
| --- | --- |
| `package.json`, `package-lock.json` | Redux Toolkit 2.15.0, React Redux 9.3.1 추가 |
| `src/main.jsx`, `src/store/store.js` | Provider, Store 초기화, 테마 구독 연결 |
| `src/store/slices/` | Theme, Terminal, Project reducer, Action, selector 추가 |
| `src/components/ThemeToggle.jsx`, `src/components/Terminal.jsx`, `src/pages/Projects.jsx` | Redux 연결과 방향키 탐색, 필터 초기화 |
| `src/contexts/ThemeContext.js`, `src/contexts/ThemeProvider.jsx`, `src/hooks/useTheme.js` | 참조 제거 후 삭제 |
| `src/locales/{ko,en,ja}-extra.json` | 필터 초기화 레이블 추가 |
| `scripts/check-render.mjs`, `scripts/check-redux.mjs` | 렌더링 검사에 Provider 적용, Slice 상태 변경 검사 추가 |

## 6. 검증 결과

| 검사 | 결과 |
| --- | --- |
| `npm run lint`, `git diff --check` | 통과 |
| `npm run build` | 통과. 500 kB를 넘는 JS 청크에 대한 Vite 경고가 출력됨 |
| `node scripts/check-content.mjs`, `node scripts/step18-check.mjs`, `node scripts/check-contrast.mjs` | 기존 콘텐츠와 3개 언어 키, 정적 경로와 지정 색상 대비 검사 통과 |
| `node scripts/check-render.mjs` | 한국어·영어·일본어로 5개 주요 화면, 프로젝트 상세 3개, 미존재 상세 경로 렌더링 검사 통과 |
| `node --test --test-isolation=none scripts/check-redux.mjs` | 테마 전환, 터미널 기록 및 clear, 프로젝트 필터 및 초기화 테스트 3개 통과 |

헤드리스 Chrome에서 다음 브라우저 상호작용을 검증했다.

| 검사 | 결과 |
| --- | --- |
| 테마 | 다크·라이트 양방향 전환과 새로고침 후 저장 값 복원 확인. React 마운트 전부터 샘플링한 프레임의 테마 값이 모두 저장 값과 일치 |
| 터미널 | 명령 실행, Home 복귀 후 기록과 경로 복원, ↑·↓와 입력 초안 복원, `clear` 이후 경로와 명령 탐색 유지, 새로고침 후 세션 초기화 확인 |
| 프로젝트 | Web 카테고리와 React 검색 적용, 상세 이동 후 검색 조건 유지, 초기화 확인 |
| 다국어와 모바일 | 한국어·영어·일본어 전환에 따른 제목 변경 확인. 390px에서 Home과 Projects의 페이지 가로 넘침 검사 및 터미널의 모바일 프롬프트 확인 |
| GitHub API | 실제 공개 프로필 렌더링 및 공개 저장소 응답 확인 |
| Redux DevTools | 브라우저의 DevTools 연결 지점에 테스트용 어댑터를 연결해 Action과 변경된 State를 확인. 실제 설치된 확장 패널 표시는 미검증 |

실기기에서의 시각 점검은 수행 범위에 포함되지 않았다.

## 7. 평가 기준과 발표 시연

| 평가 기준 | 구현과 연결되는 부분 |
| --- | --- |
| 코드 구현 능력 | Slice별 상태 전이를 정의하고 테스트했다. 명령 실행 시 기록과 디렉터리를 한 번의 dispatch로 갱신한다. |
| 컴포넌트 설계 | 상태 전이, 테마 동기화, 터미널 엔진, 렌더링을 각 역할에 맞는 모듈에서 처리한다. 입력과 DOM 참조는 사용하는 컴포넌트에 둔다. |
| UI/UX 디자인 | 언어와 테마가 바뀌어도 기존 화면 구성으로 탐색할 수 있다. 사용자는 라우트 이동 후에도 터미널과 검색 작업을 이어갈 수 있다. |
| 독창성 및 발전 정도 | 포트폴리오의 터미널 콘셉트를 세션 유지, 경로 탐색, 명령 재호출로 확장했다. |

1. Home에서 `cd projects`와 `pwd`를 실행한 뒤 Projects를 방문하고 돌아온다. 프롬프트의 `~/projects`와 이전 출력을 확인한다. ↑·↓로 명령을 탐색한 뒤 `clear`를 실행해 화면 기록과 세션 경로의 변화를 비교한다.
2. Projects에서 Web 카테고리와 `React`를 적용한다. Portfolio.exe 상세를 읽고 목록으로 돌아가 조건이 유지되는 것을 확인한 뒤 필터를 초기화한다.
3. 개발 서버와 Redux DevTools를 열고 `theme/toggleTheme`, `terminal/commandExecuted`, `project/resetFilters`의 Action과 State 탭을 비교한다. 테마를 전환한 뒤 새로고침하면 테마는 복원되고 터미널은 새 세션으로 시작한다.
