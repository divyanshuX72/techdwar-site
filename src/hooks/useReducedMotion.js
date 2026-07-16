import { useState, useEffect } from 'react'

/**
 * Detects if the user has requested reduced motion in their OS/browser settings.
 *
 * @returns {boolean} true if reduced motion is preferred
 */
export function useReducedMotion() {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setMatches(mediaQuery.matches)

    const handler = (e) => setMatches(e.matches)
    mediaQuery.addEventListener('change', handler)

    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  return matches
}
