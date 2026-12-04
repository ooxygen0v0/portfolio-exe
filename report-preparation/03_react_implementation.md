# 03 React 구현 분석

발표나 최종보고서에서는 화면에 표시된 결과와 그 결과를 만든 상태·데이터 흐름을 한 쌍으로 제시한다. 아래 코드는 최종 소스에서 발췌했다.

## JSX, 함수형 컴포넌트와 Props

`ProjectIllustration`은 이미지 경로 `src`와 선택한 언어의 대체 텍스트·캡션 객체 `copy`를 Props로 받는다. 두 값이 있는 카드와 상세에서만 그림을 출력하고, Vite의 기본 경로를 붙여 배포 하위 경로에서 SVG를 불러온다. NodeBird 카드·상세와 HexaVerse 카드가 같은 컴포넌트를 사용한다.

`ProjectCard`는 `project` 객체를 Props로 받고 현재 언어의 콘텐츠를 파생한다. JSX에서 제목과 요약을 표현식으로 삽입하고 `Link`의 경로를 ID로 만든다. `Projects`는 검색 결과의 `map`에서 프로젝트별 자식 컴포넌트를 생성하고 안정적인 `project.id`를 React key로 사용한다. 같은 카드 구현이 네 대표 프로젝트에 재사용된다.

[`src/components/ProjectCard.jsx`](../src/components/ProjectCard.jsx#L6) 6–16행 원문

```jsx
function ProjectCard({ project }) {
  const { t, i18n } = useTranslation()
  const content = getLocalized(project, i18n.resolvedLanguage || i18n.language)

  return (
    <article className="group flex h-full min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-cyan-400">
      <h3 className="text-xl font-bold leading-snug text-slate-900 [overflow-wrap:anywhere] dark:text-white sm:text-2xl">{content.cardTitle}</h3>
      <ProjectIllustration src={project.illustrationSrc} copy={content.illustration} />
      <p className="mt-4 flex-1 leading-7 text-slate-600 dark:text-slate-400">
        {content.summary}
      </p>
```

[`src/pages/Projects.jsx`](../src/pages/Projects.jsx#L84) 84–89행 원문

```jsx
        {filteredProjects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.1} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </section>
```

## Hooks와 상태 관리

`createPortfolioStore`가 `theme`, `terminal`, `project` slice를 모으고 문서에서 읽은 초기 테마를 넘겨받는다. `ThemeToggle`과 `Projects`는 `useSelector`로 필요한 상태를 구독하고 이벤트에서 `useDispatch`로 action을 보낸다. 터미널 입력은 `useState`로 관리하고 입력 초안, 명령 기록 위치, 출력 영역 DOM 참조는 `useRef`에 보관한다. `useEffect`는 출력 기록이나 언어가 바뀔 때 스크롤을 아래로 이동시킨다. 참조 값 변경은 입력을 다시 그리는 용도로 사용하지 않는다.

[`src/store/store.js`](../src/store/store.js#L6) 6–12행 원문

```js
export function createPortfolioStore(initialTheme = 'light') {
  return configureStore({
    reducer: { theme, terminal, project },
    preloadedState: { theme: { mode: initialTheme } },
    devTools: import.meta.env?.DEV ?? false,
  })
}
```

[`src/components/Terminal.jsx`](../src/components/Terminal.jsx#L10) 10–19행 원문

```jsx
  const [input, setInput] = useState('')
  const { history, directory, commands } = useSelector(selectTerminal)
  const dispatch = useDispatch()
  const recallIndex = useRef(null)
  const draft = useRef('')
  const historyRef = useRef(null)

  useEffect(() => {
    const element = historyRef.current
    if (element) element.scrollTop = element.scrollHeight
```

## 이벤트, 조건부 렌더링과 리스트

`Skills`의 카테고리 버튼은 `onClick`으로 지역 상태를 바꾼다. 렌더 때 `filter`로 표시 대상을 정한 뒤 `getLocalized`로 설명을 읽고 `find`로 관련 프로젝트를 조회한다. `SkillCard`는 대표 프로젝트가 있으면 링크를, 텍스트 학습 경험이 있으면 문단을 표시한다. 데이터가 추가되면 동일한 Props 계약을 통해 카드가 렌더링된다. `CopyButton`에서는 비동기 복사 결과에 따라 `role="status"`에 성공 또는 실패 문구를 표시한다.

[`src/pages/Skills.jsx`](../src/pages/Skills.jsx#L12) 12–16행 원문

```jsx
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredSkills = skills.filter(
    (skill) => selectedCategory === 'all' || skill.category === selectedCategory
  )
```

[`src/components/SkillCard.jsx`](../src/components/SkillCard.jsx#L38) 38–49행 원문

```jsx
      {(project || usage) && (
        <div className="mt-auto pt-4">
          {project ? (
            <Link to={`/projects/${project.id}`} className="flex min-h-11 items-center gap-2 text-sm font-medium text-sky-700 dark:text-cyan-400">
              <span>{t('ux.related')}{separator}{project.title}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <p className="flex min-h-11 items-center text-sm leading-6 text-slate-600 dark:text-slate-400">
              <span>{t('ux.study')}{separator}{usage}</span>
            </p>
          )}
```

[`src/components/CopyButton.jsx`](../src/components/CopyButton.jsx#L5) 5–13행 원문

```jsx
  async function copy() {
    setStatus('idle')
    try {
      await navigator.clipboard.writeText(value)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }
```

## 라우팅, 외부 API와 코드 분리

`HashRouter` 아래에서 `Routes`가 URL 경로에 해당하는 페이지를 선택한다. `useLocation`으로 페이지 이동을 구분하며 `useParams`로 프로젝트 ID를 얻는다. `GitHubSection`은 커스텀 Hook의 상태를 렌더링하고 `useGithub`는 `useEffect`에서 비동기 요청을 시작하고 종료 시 취소한다. API 응답 변환과 캐시는 `utils/githubApi.js`, 가상 명령 해석은 `utils/terminalEngine.js`, 번역 선택은 `utils/getLocalized.js`에 있다. 화면에서 데이터 계산과 부수 효과를 분리한 예다.

[`src/main.jsx`](../src/main.jsx#L15) 15–24행 원문

```jsx
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <HashRouter>
        <App />
      </HashRouter>
    </Provider>
  </React.StrictMode>
)

```

[`src/App.jsx`](../src/App.jsx#L48) 48–55행 원문

```jsx
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route
            path="/projects/:id"
            element={<ProjectDetail />}
```

기능별 이벤트와 예외 출력은 [04 핵심 기능 분석](04_feature_analysis.md)을 참고한다.
