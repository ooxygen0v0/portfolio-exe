import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { selectTheme, toggleTheme } from '../store/slices/themeSlice'

function ThemeToggle() {
  const theme = useSelector(selectTheme)
  const dispatch = useDispatch()
  const { t } = useTranslation()

  const isDark = theme === 'dark'

  const label = isDark
    ? t('theme.light')
    : t('theme.dark')

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleTheme())}
      aria-label={label}
      className="
        min-h-11 rounded-lg border border-slate-300
        bg-white px-4 py-2 text-sm
        font-medium text-slate-800
        transition-colors hover:bg-slate-100
        dark:border-slate-700 dark:bg-slate-900
        dark:text-white dark:hover:bg-slate-800
      "
    >
      {isDark ? '☀️' : '🌙'} {label}
    </button>
  )
}

export default ThemeToggle
