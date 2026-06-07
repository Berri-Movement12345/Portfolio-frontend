/**
 * Performance Monitoring Utilities
 * Tracks API response times, image load times, and page performance metrics
 */

class PerformanceMonitor {
  constructor() {
    this.metrics = {
      apiRequests: [],
      imageLoads: [],
      pageMetrics: [],
    }
    this.enabled = process.env.NODE_ENV === 'development' || window.__ENABLE_PERF_MONITORING
  }

  /**
   * Record API request timing
   * @param {string} endpoint - API endpoint
   * @param {number} duration - Request duration in ms
   * @param {number} status - HTTP status code
   */
  recordApiRequest(endpoint, duration, status = 200) {
    if (!this.enabled) return

    const record = {
      endpoint,
      duration,
      status,
      timestamp: Date.now(),
    }

    this.metrics.apiRequests.push(record)

    // Log slow requests
    if (duration > 1000) {
      console.warn(`[Perf] Slow API request: ${endpoint} took ${duration.toFixed(0)}ms`)
    } else if (duration > 500) {
      console.log(`[Perf] API request: ${endpoint} took ${duration.toFixed(0)}ms`)
    }

    return record
  }

  /**
   * Record image load timing
   * @param {string} imageSrc - Image source URL
   * @param {number} duration - Load duration in ms
   * @param {number} size - Image size in bytes
   */
  recordImageLoad(imageSrc, duration, size = null) {
    if (!this.enabled) return

    const record = {
      imageSrc: imageSrc.substring(0, 100), // Truncate for logging
      duration,
      size,
      timestamp: Date.now(),
    }

    this.metrics.imageLoads.push(record)

    if (duration > 2000) {
      console.warn(`[Perf] Slow image load: ${duration.toFixed(0)}ms`)
    }

    return record
  }

  /**
   * Get average API response time
   * @param {string} endpoint - Optional endpoint filter
   */
  getAverageApiTime(endpoint = null) {
    const filtered = endpoint
      ? this.metrics.apiRequests.filter((r) => r.endpoint === endpoint)
      : this.metrics.apiRequests

    if (filtered.length === 0) return 0

    const total = filtered.reduce((sum, r) => sum + r.duration, 0)
    return total / filtered.length
  }

  /**
   * Get average image load time
   */
  getAverageImageLoadTime() {
    if (this.metrics.imageLoads.length === 0) return 0
    const total = this.metrics.imageLoads.reduce((sum, r) => sum + r.duration, 0)
    return total / this.metrics.imageLoads.length
  }

  /**
   * Get performance summary
   */
  getSummary() {
    return {
      totalApiRequests: this.metrics.apiRequests.length,
      averageApiTime: this.getAverageApiTime().toFixed(2),
      slowestApiRequest: this.metrics.apiRequests.length > 0
        ? Math.max(...this.metrics.apiRequests.map((r) => r.duration)).toFixed(0)
        : 0,
      totalImageLoads: this.metrics.imageLoads.length,
      averageImageLoadTime: this.getAverageImageLoadTime().toFixed(2),
      slowestImageLoad: this.metrics.imageLoads.length > 0
        ? Math.max(...this.metrics.imageLoads.map((r) => r.duration)).toFixed(0)
        : 0,
    }
  }

  /**
   * Log performance report to console
   */
  logReport() {
    if (!this.enabled) return

    const summary = this.getSummary()
    console.group('📊 Performance Report')
    console.table(summary)
    console.groupEnd()
  }

  /**
   * Clear metrics
   */
  clear() {
    this.metrics = {
      apiRequests: [],
      imageLoads: [],
      pageMetrics: [],
    }
  }
}

// Export singleton instance
export const performanceMonitor = new PerformanceMonitor()

// Global access for debugging
if (typeof window !== 'undefined') {
  window.__perfMonitor = performanceMonitor
}

export default performanceMonitor
