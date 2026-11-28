import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { commandExecuted, selectTerminal } from '../store/slices/terminalSlice'
import { runTerminalCommand } from '../utils/terminalEngine'

function Terminal() {
  const { t, i18n } = useTranslation()
  const language = i18n.resolvedLanguage || i18n.language
  const [input, setInput] = useState('')
  const { history, directory, commands } = useSelector(selectTerminal)
  const dispatch = useDispatch()
  const recallIndex = useRef(null)
  const draft = useRef('')
  const historyRef = useRef(null)

  useEffect(() => {
    const element = historyRef.current
    if (element) element.scrollTop = element.scrollHeight
  }, [history, language])

  function handleSubmit(event) {
    event.preventDefault()
    const command = input.trim()
    if (!command) return

    const response = runTerminalCommand(command, directory, t, language)
    dispatch(commandExecuted({ command, directory: response.directory, clear: response.clear }))
    recallIndex.current = null
    setInput('')
  }

  function handleInputChange(event) {
    recallIndex.current = null
    setInput(event.target.value)
  }

  function handleHistoryKey(event) {
    if (event.nativeEvent.isComposing || event.altKey || event.ctrlKey ||
        event.metaKey || event.shiftKey || commands.length === 0) return
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    if (event.key === 'ArrowDown' && recallIndex.current === null) return

    event.preventDefault()
    if (recallIndex.current === null) draft.current = input

    const current = recallIndex.current ?? commands.length
    const next = event.key === 'ArrowUp'
      ? Math.max(0, current - 1)
      : current + 1
    recallIndex.current = next === commands.length ? null : next
    setInput(recallIndex.current === null ? draft.current : commands[next])
  }

  function getPrompt(path) {
    return path === 'home' ? '~' : '~/projects'
  }

  return (
    <section className="min-w-0 w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-2xl">
      <div className="flex min-w-0 items-center gap-2 border-b border-slate-700 px-3 py-3 sm:px-5 sm:py-4">
        <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-red-400" />
        <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-yellow-400" />
        <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-green-400" />
        <span className="ml-2 min-w-0 truncate font-mono text-[11px] text-slate-400 sm:ml-4 sm:text-xs">
          portfolio — interactive terminal
        </span>
      </div>

      <div ref={historyRef} className="h-72 min-w-0 overflow-y-auto p-3 font-mono text-xs leading-relaxed sm:h-80 sm:p-5 sm:text-sm">
        <p className="break-words text-cyan-400 [overflow-wrap:anywhere]">{t('terminal.welcome')}</p>
        <p className="mt-2 break-words text-slate-400 [overflow-wrap:anywhere]">{t('terminal.hint')}</p>

        <div className="mt-6 space-y-5">
          {history.map((item) => {
            const response = runTerminalCommand(item.command, item.directory, t, language)
            return (
              <div key={item.id}>
                <p className="break-words text-green-400 [overflow-wrap:anywhere]">
                  visitor@portfolio:{getPrompt(item.directory)}$ {item.command}
                </p>
                <div className="mt-2 space-y-1">
                  {response.output.map((line, index) => (
                    <p key={index} className="whitespace-pre-wrap break-words text-slate-300 [overflow-wrap:anywhere]">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex min-w-0 items-center gap-2">
          <label htmlFor="terminal-input" className="shrink-0 whitespace-nowrap text-green-400">
            <span className="sm:hidden">$</span>
            <span className="hidden sm:inline">{`visitor@portfolio:${getPrompt(directory)}$`}</span>
          </label>
          <input
            id="terminal-input"
            type="text"
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleHistoryKey}
            autoComplete="off"
            spellCheck={false}
            aria-label={t('terminal.inputLabel')}
            className="min-w-0 flex-1 border-0 border-b border-transparent bg-transparent px-0 py-1 text-white caret-cyan-400 outline-none placeholder:text-slate-500 focus-visible:border-cyan-400"
            placeholder="help"
          />
        </form>
      </div>
    </section>
  )
}

export default Terminal
