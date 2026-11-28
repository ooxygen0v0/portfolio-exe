import { configureStore } from '@reduxjs/toolkit'
import theme, { selectTheme } from './slices/themeSlice.js'
import terminal from './slices/terminalSlice.js'
import project from './slices/projectSlice.js'

export function createPortfolioStore(initialTheme = 'light') {
  return configureStore({
    reducer: { theme, terminal, project },
    preloadedState: { theme: { mode: initialTheme } },
    devTools: import.meta.env?.DEV ?? false,
  })
}

export function connectThemeToDocument(store) {
  const root = document.documentElement
  let appliedTheme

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
}
