# 04 핵심 기능 분석

## 1. 프로젝트 검색과 카테고리

방문자가 이름, 소개, 기술로 대표 프로젝트를 좁힐 수 있다. 검색창 `onChange`의 값과 분류 버튼 클릭을 Redux에 기록한다. `Projects`에서 공백과 대소문자를 정리한 검색어를 현재 언어의 텍스트와 기술 목록에 비교한다. 카테고리와 문자열 조건을 모두 충족한 카드만 렌더링하고, 결과 개수와 빈 결과 안내를 갱신한다. 초기화는 두 상태를 함께 복원한다. 제어 입력, action dispatch, 파생 목록의 예다.

[`src/pages/Projects.jsx`](../src/pages/Projects.jsx#L14) 14–28행 원문

```jsx
  const { search, category } = useSelector(selectProjectFilters)
  const dispatch = useDispatch()

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category
    const keyword = search.trim().toLowerCase()
    const content = getLocalized(project, language)
    const searchText = [
      project.title,
      content.cardTitle,
      content.summary,
      content.description,
      ...project.technologies,
    ].join(' ').toLowerCase()
    return matchesCategory && searchText.includes(keyword)
```

[`src/pages/Projects.jsx`](../src/pages/Projects.jsx#L50) 50–50행 원문

```jsx
          onChange={(event) => dispatch(setSearch(event.target.value))}
```

## 2. 프로젝트 상세

`ProjectCard`와 `SkillCard`의 링크가 `/projects/:id`로 이동한다. `ProjectDetail`이 `useParams`로 ID를 읽고 `find` 결과가 있으면 번역 콘텐츠의 `caseStudy`를 `map`으로 출력한다. 결과가 없으면 다국어 안내와 목록 링크를 반환한다. 미디어와 외부 링크는 데이터가 있을 때만 나타난다. NodeBird는 기존 `nodebird` ID를 사용한다.

[`src/pages/ProjectDetail.jsx`](../src/pages/ProjectDetail.jsx#L20) 20–27행 원문

```jsx
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const project = projects.find(item => item.id === id)
  const backLink = <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 font-mono text-sm text-sky-700 dark:text-cyan-400">{t('projects.back')} <span aria-hidden="true">→</span></Link>

  if (!project) return <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20"><h1 className="mb-6 text-3xl font-bold">{t('projects.notFound')}</h1>{backLink}</main>

  const content = getLocalized(project, i18n.resolvedLanguage || i18n.language)
```

[`src/pages/ProjectDetail.jsx`](../src/pages/ProjectDetail.jsx#L42) 42–47행 원문

```jsx
        {content.caseStudy.map((stage, index) => (
          <section key={stage.id} aria-labelledby={`project-${stage.id}`}>
            <Reveal>
              <p aria-hidden="true" className="font-mono text-sm text-sky-700 dark:text-cyan-400">{String(index + 1).padStart(2, '0')}</p>
              <h2 id={`project-${stage.id}`} className="mt-3 text-2xl font-semibold">{stage.title}</h2>
              <p className="mt-5 max-w-[68ch] text-base leading-[1.8] text-slate-700 dark:text-slate-300 sm:text-lg">{stage.body}</p>
```

## 3. 인터랙티브 터미널

방문자가 `help`, `ls projects`, `cd projects`, `cat nodebird.txt` 등을 입력하면 `Terminal`의 폼 이벤트가 기본 제출을 막고 `runTerminalCommand`를 호출한다. 엔진은 문자열을 파싱하고 정적 프로젝트·기술 데이터를 조회한다. `commandExecuted`가 현재 가상 디렉터리와 입력을 기록하고, 화면은 기록을 언어별로 다시 계산한다. `clear`는 표시 기록만 비우므로 위·아래 화살표의 명령 회상에 쓰는 입력 목록은 유지된다.

[`src/components/Terminal.jsx`](../src/components/Terminal.jsx#L22) 22–31행 원문

```jsx
  function handleSubmit(event) {
    event.preventDefault()
    const command = input.trim()
    if (!command) return

    const response = runTerminalCommand(command, directory, t, language)
    dispatch(commandExecuted({ command, directory: response.directory, clear: response.clear }))
    recallIndex.current = null
    setInput('')
  }
```

[`src/utils/terminalEngine.js`](../src/utils/terminalEngine.js#L89) 89–92행 원문

```js
    case 'projects':
      return result(projects.map((project) =>
        `${project.title} - ${getLocalized(project, language).summary}`
      ))
```

[`src/store/slices/terminalSlice.js`](../src/store/slices/terminalSlice.js#L11) 11–21행 원문

```js
    commandExecuted(state, { payload: { command, directory, clear } }) {
      const id = state.commands.length
      state.commands.push(command)

      if (clear) {
        state.history = []
      } else {
        state.history.push({ id, command, directory: state.directory })
      }

      state.directory = directory
```

## 4. 라이트·다크 테마

`ThemeToggle` 버튼이 `toggleTheme` action을 보내면 reducer가 두 모드 사이를 전환한다. `connectThemeToDocument`가 store를 구독해 문서 루트와 `localStorage`를 동기화한다. 새로고침 때 `index.html`이 React 렌더링 전에 저장된 테마 또는 시스템 기본 설정을 적용하고 `main.jsx`가 그 값을 store 초기 상태로 사용한다. 이 흐름은 Redux 상태와 브라우저 문서를 연결한다.

[`src/store/store.js`](../src/store/store.js#L18) 18–34행 원문

```js
  function syncTheme() {
    const theme = selectTheme(store.getState())
    if (theme === appliedTheme) return

    appliedTheme = theme
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme

    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // 저장소를 사용할 수 없어도 화면 테마는 적용됩니다.
    }
  }

  syncTheme()
  return store.subscribe(syncTheme)
```

## 5. 세 언어 지원

`LanguageSwitcher`의 select 변경이 `i18n.changeLanguage`를 호출한다. `useTranslation`을 구독한 컴포넌트는 UI 문구를 다시 받고 `getLocalized`가 데이터 번역을 고른다. i18next는 저장된 지원 언어, 브라우저 언어, 기본 한국어 순으로 초기 언어를 고른다. 변경 시 HTML의 언어 속성과 브라우저 저장값이 함께 바뀐다. `getLocalized`는 `en-US` 같은 값을 기본 코드로 정규화하고 한국어 번역을 fallback으로 사용한다.

[`src/components/LanguageSwitcher.jsx`](../src/components/LanguageSwitcher.jsx#L6) 6–8행 원문

```jsx
  function handleLanguageChange(event) {
    i18n.changeLanguage(event.target.value)
  }
```

[`src/i18n.js`](../src/i18n.js#L61) 61–69행 원문

```js
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language

  try {
    localStorage.setItem('portfolio-language', language)
  } catch {
    // 저장 실패 시에도 언어 전환은 유지
  }
})
```

[`src/utils/getLocalized.js`](../src/utils/getLocalized.js#L3) 3–11행 원문

```js
export function getLocalized(item, language = 'ko') {
  const code = typeof language === 'string'
    ? language.toLowerCase().split('-')[0]
    : 'ko'

  return item?.translations?.[code]
    ?? item?.translations?.ko
    ?? {}
}
```

## 6. GitHub 공개 API

Projects를 열면 `useGithub`가 설정된 공개 계정으로 프로필과 저장소 API를 요청한다. `AbortController`로 언마운트 시 요청을 취소하며 완료·오류를 Hook의 지역 상태로 반환한다. 성공 시 응답에서 화면에 필요한 필드만 사용하고 fork와 비공개 저장소를 제외한다. 통합 응답은 세션 캐시에 15분간 저장한다. `GitHubSection`은 로딩, 오류, 성공에 따라 별도 안내를 렌더링하고 404와 요청 한도를 구분한다.

[`src/hooks/useGithub.js`](../src/hooks/useGithub.js#L17) 17–29행 원문

```js
    const controller = new AbortController()

    fetchGithubData(username, controller.signal)
      .then(({ profile, repositories }) => {
        if (!controller.signal.aborted) {
          setState({ status: 'success', profile, repositories, error: null })
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setState({ status: 'error', profile: null, repositories: [], error: error.message })
        }
      })
```

[`src/utils/githubApi.js`](../src/utils/githubApi.js#L28) 28–37행 원문

```js
  const response = await fetch(url, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  })

  if (response.status === 404) throw new Error('NOT_FOUND')
  if (response.status === 403 || response.status === 429) throw new Error('RATE_LIMIT')
  if (!response.ok) throw new Error('REQUEST_FAILED')

  return response.json()
```

[`src/utils/githubApi.js`](../src/utils/githubApi.js#L40) 40–48행 원문

```js
export async function fetchGithubData(username, signal) {
  const cached = readCache(username)
  if (cached) return cached

  const name = encodeURIComponent(username)
  const profile = await requestJson(`https://api.github.com/users/${name}`, signal)
  const repositories = await requestJson(
    `https://api.github.com/users/${name}/repos?type=owner&sort=updated&direction=desc&per_page=12`,
    signal
```

## 7. 데이터 기반 표시

`FutureProjects`는 계획 데이터와 언어를 입력으로 카드 목록을 만든다. `map`으로 각 항목, 목표, 태그가 이어서 렌더링된다. 배열의 ID는 카드 key에, 기술 문자열은 개별 태그 key에 사용된다. 대표 프로젝트 배열은 목록, 상세 조회, Skills 링크, 터미널이 공유하므로 NodeBird를 한 데이터 원본에 복원한 변경이 여러 화면에 반영된다.

[`src/components/FutureProjects.jsx`](../src/components/FutureProjects.jsx#L16) 16–20행 원문

```jsx
        {futureProjects.map((item, index) => {
          const content = getLocalized(item, language)
          return (
            <Reveal key={item.id} delay={index * 0.08} className="h-full min-w-0">
              <article className="flex h-full min-w-0 flex-col rounded-xl border border-dashed border-slate-300 bg-white p-5 dark:border-slate-600 dark:bg-slate-900 sm:p-6">
```

[`src/components/FutureProjects.jsx`](../src/components/FutureProjects.jsx#L26) 26–29행 원문

```jsx
                  {content.goals.map(goal => <li key={goal}>{goal}</li>)}
                </ul>
                {item.technologies.length > 0 && <ul className="mt-auto flex flex-wrap gap-2 pt-6">{item.technologies.map(tech => <li key={tech} className="rounded-md border border-slate-300 px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400">{tech}</li>)}</ul>}
              </article>
```

## 8. 스크롤 등장과 페이지 전환

`Reveal`은 화면에 들어오는 시점에 콘텐츠를 한 번 표시한다. 너무 많은 움직임을 줄이도록 설정한 사용자는 `useReducedMotion`에 따라 등장 이동 없이 내용을 읽을 수 있다. 라우트 전환은 `AnimatedRoutes`가 경로에 따라 키를 바꾸고 `useEffect`로 스크롤을 위로 돌린다. 공유 래퍼를 사용해 페이지마다 별도 등장 로직을 둘 필요가 없다.

[`src/components/Reveal.jsx`](../src/components/Reveal.jsx#L11) 11–26행 원문

```jsx
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 24 }
      }

      // 화면에 들어오면 원래 위치로 이동
      whileInView={
        reduceMotion
          ? undefined
          : { opacity: 1, y: 0 }
      }

      // 처음 한 번만 실행
      viewport={{
        once: true,
```
