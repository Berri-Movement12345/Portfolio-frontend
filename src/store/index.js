import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import themeReducer from './slices/themeSlice'
import projectReducer from './slices/projectSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    projects: projectReducer,
  },
  middleware: (getDefault) => getDefault({ serializableCheck: false }),
})
