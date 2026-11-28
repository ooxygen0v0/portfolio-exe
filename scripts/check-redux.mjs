import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createPortfolioStore } from '../src/store/store.js'
import { selectTheme, toggleTheme } from '../src/store/slices/themeSlice.js'
import { commandExecuted, selectTerminal } from '../src/store/slices/terminalSlice.js'
import { resetFilters, selectProjectFilters, setCategory, setSearch } from '../src/store/slices/projectSlice.js'

test('theme initializes from the supplied mode and toggles in both directions', () => {
  const store = createPortfolioStore('dark')
  assert.equal(selectTheme(store.getState()), 'dark')
  store.dispatch(toggleTheme())
  assert.equal(selectTheme(store.getState()), 'light')
  store.dispatch(toggleTheme())
  assert.equal(selectTheme(store.getState()), 'dark')
})

test('terminal records the command prompt and clears only displayed history', () => {
  const store = createPortfolioStore()
  store.dispatch(commandExecuted({ command: 'cd projects', directory: 'projects', clear: false }))
  store.dispatch(commandExecuted({ command: 'pwd', directory: 'projects', clear: false }))
  assert.deepEqual(selectTerminal(store.getState()).history, [
    { id: 0, command: 'cd projects', directory: 'home' },
    { id: 1, command: 'pwd', directory: 'projects' },
  ])

  store.dispatch(commandExecuted({ command: 'clear', directory: 'projects', clear: true }))
  assert.deepEqual(selectTerminal(store.getState()), {
    directory: 'projects',
    history: [],
    commands: ['cd projects', 'pwd', 'clear'],
  })
  store.dispatch(commandExecuted({ command: 'cd ..', directory: 'home', clear: false }))
  assert.deepEqual(selectTerminal(store.getState()).history, [
    { id: 3, command: 'cd ..', directory: 'projects' },
  ])
  assert.equal(selectTerminal(store.getState()).directory, 'home')
  assert.deepEqual(selectTerminal(createPortfolioStore().getState()), {
    directory: 'home',
    history: [],
    commands: [],
  })
})

test('project search and category update independently and reset together', () => {
  const store = createPortfolioStore()
  store.dispatch(setSearch('React'))
  assert.deepEqual(selectProjectFilters(store.getState()), { search: 'React', category: 'all' })
  store.dispatch(setCategory('web'))
  assert.deepEqual(selectProjectFilters(store.getState()), { search: 'React', category: 'web' })
  store.dispatch(resetFilters())
  assert.deepEqual(selectProjectFilters(store.getState()), { search: '', category: 'all' })
})
