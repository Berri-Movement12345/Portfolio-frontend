import { useEffect } from 'react'

/**
 * Attaches IntersectionObserver to all .reveal elements
 * and adds the .visible class when they enter the viewport.
 * Uses MutationObserver to dynamically observe elements added to the DOM after mount.
 */
export function useReveal(threshold = 0.15) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // Stop observing once it has revealed
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold }
    )

    // Helper to observe all currently non-visible elements
    const observeElements = () => {
      const elements = document.querySelectorAll('.reveal:not(.visible)')
      elements.forEach((el) => {
        observer.observe(el)
      })
    }

    // Initial check on mount
    observeElements()

    // Observe future DOM additions (for async fetched data, route changes, etc.)
    const mutationObserver = new MutationObserver((mutations) => {
      let shouldCheck = false
      for (const mutation of mutations) {
        if (mutation.addedNodes.length > 0) {
          shouldCheck = true
          break
        }
      }
      if (shouldCheck) {
        observeElements()
      }
    })

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [threshold])
}

