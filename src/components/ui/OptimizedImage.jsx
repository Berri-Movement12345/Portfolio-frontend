import { useEffect, useRef, useState } from 'react'

/**
 * OptimizedImage Component
 * Provides lazy loading with IntersectionObserver, responsive images, and error handling
 */
export default function OptimizedImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  quality = 80,
  placeholderSrc = null,
  onLoadComplete = null,
}) {
  const imgRef = useRef(null)
  const [imageSrc, setImageSrc] = useState(placeholderSrc || src)
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)

  // Generate optimized Cloudinary URL if using Cloudinary
  const getOptimizedImageUrl = (imageUrl, width = null) => {
    if (!imageUrl) return ''
    
    // Check if it's a Cloudinary URL
    if (imageUrl.includes('cloudinary')) {
      const parts = imageUrl.split('/upload/')
      if (parts.length === 2) {
        const params = width 
          ? `w_${width},q_${quality},f_auto,c_fill`
          : `q_${quality},f_auto`
        return `${parts[0]}/upload/${params}/${parts[1]}`
      }
    }
    return imageUrl
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && imgRef.current) {
            // Load the actual image
            const actualSrc = getOptimizedImageUrl(src)
            if (actualSrc) {
              imgRef.current.src = actualSrc
              imgRef.current.onload = () => {
                setImageSrc(actualSrc)
                setIsLoaded(true)
                if (onLoadComplete) onLoadComplete()
              }
              imgRef.current.onerror = () => {
                setHasError(true)
                setIsLoaded(false)
              }
            }
            // Stop observing this element
            observer.unobserve(entry.target)
          }
        })
      },
      {
        rootMargin: '50px', // Start loading 50px before element enters viewport
        threshold: 0.01,
      }
    )

    if (imgRef.current) {
      observer.observe(imgRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [src, quality, onLoadComplete])

  return (
    <img
      ref={imgRef}
      src={imageSrc}
      alt={alt}
      className={`${className} ${isLoaded ? 'transition-opacity duration-300 opacity-100' : 'opacity-75'}`}
      loading={loading}
      onError={() => {
        setHasError(true)
      }}
      data-loaded={isLoaded}
      data-error={hasError}
    />
  )
}
