import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '@/utils/api'

export const fetchProjects = createAsyncThunk('projects/fetchAll', async (params = {}) => {
  const { data } = await api.get('/projects', { params })
  return data
})

export const fetchProjectBySlug = createAsyncThunk('projects/fetchOne', async (slug) => {
  const { data } = await api.get(`/projects/${slug}`)
  return data
})

const projectSlice = createSlice({
  name: 'projects',
  initialState: {
    items: [],
    current: null,
    loading: false,
    error: null,
    filter: 'all',
  },
  reducers: {
    setFilter(state, { payload }) {
      state.filter = payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => { state.loading = true })
      .addCase(fetchProjects.fulfilled, (state, { payload }) => {
        state.loading = false
        state.items = payload.projects || payload
      })
      .addCase(fetchProjects.rejected, (state, { error }) => {
        state.loading = false
        state.error = error.message
      })
      .addCase(fetchProjectBySlug.fulfilled, (state, { payload }) => {
        state.current = payload
      })
  },
})

export const { setFilter } = projectSlice.actions
export default projectSlice.reducer
