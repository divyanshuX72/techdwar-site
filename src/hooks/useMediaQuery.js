import { useState, useEffect } from 'react'

/**
 * Responsive breakpoint hook.
 *
 * @param {string} query - CSS media query string (e.g., '(min-width: 1024px)')
 * @returns {boolean} Whether the media query matches
 *
 * @example
 * const isDesktop = useMediaQuery('(min-width: 1024px)')
 * const isMobile = useMediaQuery('(max-width: 767px)')
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia(query)

    const handler = (e) => setMatches(e.matches)

    // Modern API
    mediaQuery.addEventListener('change', handler)

    // Sync initial state
    setMatches(mediaQuery.matches)

    return () => mediaQuery.removeEventListener('change', handler)
  }, [query])

  return matches
}

/* Preset breakpoint hooks */
export const useIsMobile = () => useMediaQuery('(max-width: 767px)')
export const useIsTablet = () => useMediaQuery('(min-width: 768px) and (max-width: 1023px)')
export const useIsDesktop = () => useMediaQuery('(min-width: 1024px)')
