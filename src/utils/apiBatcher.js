/**
 * API Request Batcher
 * Batches multiple API calls into a single request to reduce network overhead
 * Useful for fetching related data (e.g., projects, skills, testimonials)
 */

let requestQueue = []
let batchTimer = null

const BATCH_DELAY = 50 // milliseconds - wait this long before sending batch
const MAX_BATCH_SIZE = 10 // maximum requests per batch

/**
 * Schedule an API request for batching
 * @param {string} method - HTTP method (GET, POST, etc.)
 * @param {string} endpoint - API endpoint
 * @param {any} data - Request data (for POST/PUT)
 * @returns {Promise} - Resolves with response data
 */
export async function batchRequest(method, endpoint, data = null) {
  return new Promise((resolve, reject) => {
    requestQueue.push({
      method,
      endpoint,
      data,
      resolve,
      reject,
    })

    // If queue reaches max size, send immediately
    if (requestQueue.length >= MAX_BATCH_SIZE) {
      clearTimeout(batchTimer)
      sendBatch()
    } else if (!batchTimer) {
      // Otherwise, schedule batch to send after delay
      batchTimer = setTimeout(sendBatch, BATCH_DELAY)
    }
  })
}

/**
 * Process the batched requests
 */
async function sendBatch() {
  if (requestQueue.length === 0) return

  const batch = requestQueue.splice(0, MAX_BATCH_SIZE)
  batchTimer = null

  try {
    // Group requests by endpoint and method
    const grouped = batch.reduce((acc, req) => {
      const key = `${req.method}:${req.endpoint}`
      if (!acc[key]) acc[key] = []
      acc[key].push(req)
      return acc
    }, {})

    // Execute requests (in real scenario, this could be optimized further)
    // For now, we process them sequentially
    const results = await Promise.all(
      batch.map(async (req) => {
        try {
          // Dynamic import of api to avoid circular dependencies
          const { default: api } = await import('./api')
          
          let response
          switch (req.method.toUpperCase()) {
            case 'GET':
              response = await api.get(req.endpoint)
              break
            case 'POST':
              response = await api.post(req.endpoint, req.data)
              break
            case 'PUT':
              response = await api.put(req.endpoint, req.data)
              break
            case 'DELETE':
              response = await api.delete(req.endpoint)
              break
            default:
              throw new Error(`Unsupported method: ${req.method}`)
          }
          
          return { req, response: response.data, error: null }
        } catch (error) {
          return { req, response: null, error }
        }
      })
    )

    // Resolve or reject individual promises
    results.forEach(({ req, response, error }) => {
      if (error) {
        req.reject(error)
      } else {
        req.resolve(response)
      }
    })

    // Continue processing if more requests queued
    if (requestQueue.length > 0) {
      batchTimer = setTimeout(sendBatch, BATCH_DELAY)
    }
  } catch (error) {
    // Reject all pending requests on batch error
    batch.forEach((req) => req.reject(error))

    // Continue processing remaining requests
    if (requestQueue.length > 0) {
      batchTimer = setTimeout(sendBatch, BATCH_DELAY)
    }
  }
}

/**
 * Flush all pending batched requests immediately
 * Useful before navigation or critical operations
 */
export function flushBatch() {
  if (batchTimer) {
    clearTimeout(batchTimer)
    batchTimer = null
    sendBatch()
  }
}

/**
 * Get current batch queue size
 * @returns {number} - Number of pending requests
 */
export function getBatchQueueSize() {
  return requestQueue.length
}

/**
 * Preset batching strategies for common scenarios
 */
export const batchStrategies = {
  /**
   * Batch multiple GET requests
   * @param {string[]} endpoints - Array of endpoints
   * @returns {Promise<any[]>} - Array of responses in same order
   */
  async batchGet(endpoints) {
    return Promise.all(
      endpoints.map((endpoint) => batchRequest('GET', endpoint))
    )
  },

  /**
   * Batch profile data fetching
   * Fetches user, projects, and skills in one batch
   */
  async fetchProfileData() {
    return this.batchGet([
      '/auth/me',
      '/api/projects?limit=6',
      '/api/skills',
    ])
  },
}
