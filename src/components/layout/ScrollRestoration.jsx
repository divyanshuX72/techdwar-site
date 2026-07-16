import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLenis } from '@/hooks/useLenis'

/**
 * ScrollRestoration — Resets scroll position on route change.
 *
 * Syncs with Lenis (smooth scroll) when available,
 * falls back to native scroll for initial load.
 *
 * Place inside <BrowserRouter> in App.jsx.
 */
export default function ScrollRestoration() {
  const { pathname } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timeout = setTimeout(() => {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    }, 50)

    return () => clearTimeout(timeout)
  }, [pathname, lenis])

  return null
}
