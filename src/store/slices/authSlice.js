import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '@/utils/api'

// ─── Async Thunks ─────────────────────────────────────

export const login = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/login', credentials)
    localStorage.setItem('token', data.token)
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed')
  }
})

export const register = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/register', userData)
    localStorage.setItem('token', data.token)
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Registration failed')
  }
})

export const getMe = createAsyncThunk('auth/getMe', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/auth/me')
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

// ─── Slice ────────────────────────────────────────────

const storedToken = localStorage.getItem('token')

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: storedToken,
    // Treat an existing token as authenticated immediately so the UI
    // does NOT flash a login modal for already-logged-in users while
    // getMe() is loading in the background.
    isAuthenticated: !!storedToken,
    loading: false,
    loadingMe: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      localStorage.removeItem('token')
    },
    clearError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // ── Login ──────────────────────────────────────
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, { payload }) => {
        state.loading = false
        state.user = payload.user
        state.token = payload.token
        state.isAuthenticated = true
        state.error = null
      })
      .addCase(login.rejected, (state, { payload }) => {
        state.loading = false
        state.error = payload
      })

      // ── Register ────────────────────────────────────
      .addCase(register.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state, { payload }) => {
        state.loading = false
        state.user = payload.user
        state.token = payload.token
        state.isAuthenticated = true
        state.error = null
      })
      .addCase(register.rejected, (state, { payload }) => {
        state.loading = false
        state.error = payload
      })

      // ── Get Current User ────────────────────────────
      .addCase(getMe.pending, (state) => {
        state.loadingMe = true
      })
      .addCase(getMe.fulfilled, (state, { payload }) => {
        state.loadingMe = false
        state.user = payload.data
        state.isAuthenticated = true
      })
      .addCase(getMe.rejected, (state) => {
        // Token is invalid or expired — fully clear auth state
        state.loadingMe = false
        state.user = null
        state.token = null
        state.isAuthenticated = false
        localStorage.removeItem('token')
      })
  },
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
