import axios from 'axios'
import toast from 'react-hot-toast'
import { performanceMonitor } from './performanceMonitor'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// Track pending requests to prevent duplicates
const pendingRequests = new Map()

// Request interceptor — attach JWT token and prevent duplicate requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    
    // Start performance timer
    config.requestStartTime = Date.now()
    
    // Create a unique key for this request
    const requestKey = `${config.method}:${config.url}:${JSON.stringify(config.data)}`
    
    // Check if this exact request is already pending (only for mutations/non-GET)
    if (config.method !== 'get' && pendingRequests.has(requestKey)) {
      console.log('[API] Duplicate request blocked:', requestKey)
      // Cancel this duplicate request
      const cancelToken = axios.CancelToken.source()
      cancelToken.cancel('Duplicate request')
      config.cancelToken = cancelToken.token
    } else {
      // Mark this request as pending
      pendingRequests.set(requestKey, true)
      
      // Store the key in config so we can remove it later
      config.requestKey = requestKey
    }
    
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor — handle global errors and clean up pending requests
api.interceptors.response.use(
  (response) => {
    // Record performance metrics
    if (response.config.requestStartTime) {
      const duration = Date.now() - response.config.requestStartTime
      const endpoint = response.config.url
      performanceMonitor.recordApiRequest(endpoint, duration, response.status)
    }

    // Remove from pending requests
    if (response.config.requestKey) {
      pendingRequests.delete(response.config.requestKey)
    }
    return response
  },
  (error) => {
    // Record performance metrics for errors too
    if (error.config?.requestStartTime) {
      const duration = Date.now() - error.config.requestStartTime
      const endpoint = error.config.url
      const status = error.response?.status || 0
      performanceMonitor.recordApiRequest(endpoint, duration, status)
    }

    // Remove from pending requests
    if (error.config?.requestKey) {
      pendingRequests.delete(error.config.requestKey)
    }
    
    // Don't show errors for cancelled requests
    if (axios.isCancel(error)) {
      return Promise.reject(error)
    }
    
    const status = error.response?.status
    const message = error.response?.data?.message

    if (status === 401) {
      localStorage.removeItem('token')
      const isAuthPage = window.location.pathname.startsWith('/auth') || window.location.pathname.startsWith('/admin/login')
      if (!isAuthPage) {
        window.location.href = '/auth/login'
      }
    } else if (status === 403) {
      toast.error('Access denied.')
    } else if (status === 429) {
      // Rate limit error - show specific message
      toast.error(message || 'Too many requests. Please wait a moment and try again.')
    } else if (status === 500) {
      toast.error('Server error. Please try again.')
    }

    return Promise.reject(error)
  }
)

export default api
