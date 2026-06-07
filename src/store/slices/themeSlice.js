import { createSlice } from '@reduxjs/toolkit'

// Site uses dark theme only — no light mode toggle
if (typeof document !== 'undefined') {
  document.body.classList.remove('light-mode')
  try {
    localStorage.setItem('theme', 'dark')
  } catch {
    /* ignore */
  }
}

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: 'dark' },
  reducers: {},
})

export default themeSlice.reducer
