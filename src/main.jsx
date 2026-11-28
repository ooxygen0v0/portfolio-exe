import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router'
import { Provider } from 'react-redux'
import { connectThemeToDocument, createPortfolioStore } from './store/store'
import App from './App'
import './index.css'
import './i18n'

// index.html에서 첫 렌더링 전에 적용한 테마를 이어받습니다.
const store = createPortfolioStore(document.documentElement.style.colorScheme)
const unsubscribeTheme = connectThemeToDocument(store)
if (import.meta.hot) import.meta.hot.dispose(unsubscribeTheme)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <HashRouter>
        <App />
      </HashRouter>
    </Provider>
  </React.StrictMode>
)
