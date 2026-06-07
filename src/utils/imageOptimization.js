/**
 * Image Optimization Utilities
 * Provides functions for lazy loading, responsive images, and performance optimization
 */

/**
 * Generate optimized image source set for responsive images
 * @param {string} imagePath - Base image path
 * @param {object} options - Configuration options
 * @returns {object} Object with src and srcSet properties
 */
export const getResponsiveImageSrc = (imagePath, options = {}) => {
  const {
    formats = ['webp', 'jpg'],
    sizes = [640, 1024, 1280],
    baseUrl = '',
  } = options

  if (!imagePath) return null

  // Remove query params if they exist
  const cleanPath = imagePath.split('?')[0]

  return {
    src: `${baseUrl}${cleanPath}`,
    srcSet: sizes
      .map((size) => `${baseUrl}${cleanPath}?w=${size}&h=${Math.round(size * 0.6)} ${size}w`)
      .join(', '),
    sizes: '(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 70vw',
  }
}

/**
 * Create an optimized image URL with transformation parameters
 * @param {string} imagePath - Original image path
 * @param {object} options - Transformation options
 * @returns {string} Optimized image URL
 */
export const optimizeImageUrl = (imagePath, options = {}) => {
  const {
    width,
    height,
    quality = 80,
    format = 'auto',
  } = options

  if (!imagePath) return ''

  const params = new URLSearchParams()
  if (width) params.append('w', width)
  if (height) params.append('h', height)
  if (quality) params.append('q', quality)
  if (format && format !== 'auto') params.append('f', format)

  const separator = imagePath.includes('?') ? '&' : '?'
  return `${imagePath}${separator}${params.toString()}`
}

/**
 * Setup Intersection Observer for lazy loading images
 * @param {function} callback - Callback when element enters viewport
 * @param {object} options - IntersectionObserver options
 * @returns {IntersectionObserver} Observer instance
 */
export const createLazyLoadObserver = (callback, options = {}) => {
  const {
    rootMargin = '50px',
    threshold = 0.01,
  } = options

  return new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          callback(entry)
        }
      })
    },
    {
      rootMargin,
      threshold,
    }
  )
}

/**
 * Preload image to improve perceived performance
 * @param {string} imagePath - Image URL to preload
 * @returns {Promise} Resolves when image is loaded
 */
export const preloadImage = (imagePath) => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = imagePath
  })
}

/**
 * Cache busting helper for image updates
 * @param {string} imagePath - Original image path
 * @param {string} version - Version identifier
 * @returns {string} Image URL with cache bust parameter
 */
export const addCacheBust = (imagePath, version = null) => {
  const v = version || new Date().getTime()
  const separator = imagePath.includes('?') ? '&' : '?'
  return `${imagePath}${separator}v=${v}`
}

export default {
  getResponsiveImageSrc,
  optimizeImageUrl,
  createLazyLoadObserver,
  preloadImage,
  addCacheBust,
}
