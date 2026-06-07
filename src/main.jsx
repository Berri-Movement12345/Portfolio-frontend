import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import { store } from './store/index.js'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <App />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#0f4c5c',
              color: '#F5F1EA',
              border: '1px solid rgba(201,183,156,0.2)',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.875rem',
            },
            success: {
              iconTheme: { primary: '#C9B79C', secondary: '#0f4c5c' },
            },
          }}
        />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
)
