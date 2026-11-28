import { createSlice } from '@reduxjs/toolkit'

const terminalSlice = createSlice({
  name: 'terminal',
  initialState: {
    directory: 'home',
    history: [],
    commands: [],
  },
  reducers: {
    commandExecuted(state, { payload: { command, directory, clear } }) {
      const id = state.commands.length
      state.commands.push(command)

      if (clear) {
        state.history = []
      } else {
        state.history.push({ id, command, directory: state.directory })
      }

      state.directory = directory
    },
  },
})

export const { commandExecuted } = terminalSlice.actions
export const selectTerminal = (state) => state.terminal
export default terminalSlice.reducer
