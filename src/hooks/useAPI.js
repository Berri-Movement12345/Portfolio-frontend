import { useState, useEffect, useCallback, useRef } from 'react'
import api from '@/utils/api'

/**
 * Custom hook for API data fetching with caching and error handling
 * @param {string} endpoint - API endpoint to fetch from
 * @param {object} options - Configuration options
 * @returns {object} - { data, loading, error, refetch }
 */
export function useAPI(endpoint, options = {}) {
  const {
    initialData = null,
    skip = false,
    cache = true,
    cacheTime = 5 * 60 * 1000, // 5 minutes default
    onSuccess,
    onError,
  } = options

  const [data, setData] = useState(initialData)
  const [loading, setLoading] = useState(!skip)
  const [error, setError] = useState(null)
  const mountedRef = useRef(true)
  const cacheRef = useRef(new Map())

  const fetchData = useCallback(async () => {
    if (skip) return

    // Check cache first
    if (cache && cacheRef.current.has(endpoint)) {
      const cached = cacheRef.current.get(endpoint)
      const now = Date.now()
      
      if (now - cached.timestamp < cacheTime) {
        console.log(`[useAPI] Using cached data for: ${endpoint}`)
        setData(cached.data)
        setLoading(false)
        return
      }
    }

    setLoading(true)
    setError(null)

    try {
      console.log(`[useAPI] Fetching: ${endpoint}`)
      const response = await api.get(endpoint)
      
      if (!mountedRef.current) return

      // Handle multiple response formats
      let responseData = response.data?.data 
        || response.data?.projects 
        || response.data?.services
        || response.data?.testimonials
        || response.data

      // Ensure data is always an array if expected
      if (!Array.isArray(responseData) && typeof responseData === 'object') {
        // If it's an object with no clear data field, try to extract array values
        const arrays = Object.values(responseData).filter(Array.isArray)
        responseData = arrays.length > 0 ? arrays[0] : responseData
      }

      setData(responseData)
      setError(null)

      // Cache the response
      if (cache) {
        cacheRef.current.set(endpoint, {
          data: responseData,
          timestamp: Date.now(),
        })
      }

      if (onSuccess) onSuccess(responseData)
    } catch (err) {
      if (!mountedRef.current) return

      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch data'
      console.error(`[useAPI] Error fetching ${endpoint}:`, errorMessage)
      
      setError(errorMessage)
      if (onError) onError(err)
    } finally {
      if (mountedRef.current) {
        setLoading(false)
      }
    }
  }, [endpoint, skip, cache, cacheTime, onSuccess, onError])

  useEffect(() => {
    mountedRef.current = true
    fetchData()

    return () => {
      mountedRef.current = false
    }
  }, [fetchData])

  const refetch = useCallback(() => {
    // Clear cache for this endpoint
    if (cache) {
      cacheRef.current.delete(endpoint)
    }
    fetchData()
  }, [fetchData, cache, endpoint])

  return { data, loading, error, refetch }
}

/**
 * Hook for fetching multiple API endpoints in parallel
 * @param {array} endpoints - Array of endpoint strings
 * @returns {object} - { data, loading, error, refetch }
 */
export function useMultipleAPI(endpoints = []) {
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const mountedRef = useRef(true)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      console.log(`[useMultipleAPI] Fetching ${endpoints.length} endpoints`)
      
      const promises = endpoints.map(endpoint => 
        api.get(endpoint).catch(err => ({ error: err, endpoint }))
      )

      const results = await Promise.all(promises)

      if (!mountedRef.current) return

      const dataMap = {}
      const errors = []

      results.forEach((result, index) => {
        const endpoint = endpoints[index]
        
        if (result.error) {
          errors.push({ endpoint, error: result.error.message })
        } else {
          dataMap[endpoint] = result.data?.data || result.data?.projects || result.data
        }
      })

      setData(dataMap)
      
      if (errors.length > 0) {
        console.error('[useMultipleAPI] Some requests failed:', errors)
        setError(errors)
      }
    } catch (err) {
      if (!mountedRef.current) return
      
      console.error('[useMultipleAPI] Error:', err)
      setError(err.message)
    } finally {
      if (mountedRef.current) {
        setLoading(false)
      }
    }
  }, [endpoints])

  useEffect(() => {
    mountedRef.current = true
    
    if (endpoints.length > 0) {
      fetchData()
    }

    return () => {
      mountedRef.current = false
    }
  }, [fetchData, endpoints.length])

  const refetch = useCallback(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refetch }
}

/**
 * Hook for lazy loading data (fetch on demand)
 * @param {string} endpoint - API endpoint
 * @returns {object} - { data, loading, error, fetch }
 */
export function useLazyAPI(endpoint) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      console.log(`[useLazyAPI] Fetching: ${endpoint}`)
      const response = await api.get(endpoint)
      
      if (!mountedRef.current) return

      const responseData = response.data?.data || response.data?.projects || response.data
      setData(responseData)
    } catch (err) {
      if (!mountedRef.current) return

      const errorMessage = err.response?.data?.message || err.message
      console.error(`[useLazyAPI] Error:`, errorMessage)
      setError(errorMessage)
    } finally {
      if (mountedRef.current) {
        setLoading(false)
      }
    }
  }, [endpoint])

  return { data, loading, error, fetch }
}

export default useAPI
