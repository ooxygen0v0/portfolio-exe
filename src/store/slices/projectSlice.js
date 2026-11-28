import { createSlice } from '@reduxjs/toolkit'

const initialState = { search: '', category: 'all' }

const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    setSearch(state, { payload }) {
      state.search = payload
    },
    setCategory(state, { payload }) {
      state.category = payload
    },
    resetFilters() {
      return initialState
    },
  },
})

export const { setSearch, setCategory, resetFilters } = projectSlice.actions
export const selectProjectFilters = (state) => state.project
export default projectSlice.reducer
