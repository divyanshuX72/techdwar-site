import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLenis } from '@/hooks/useLenis'

const hashAliases = {
  'custom-software': 'enterprise-software',
  enterprise: 'enterprise-software',
  web: 'web-applications',
  mobile: 'mobile-development',
  automation: 'business-automation',
  cloud: 'cloud-solutions',
  transformation: 'digital-transformation',
}

/**
 * ScrollRestoration — Resets scroll position on route change.
 *
 * Syncs with Lenis (smooth scroll) when available,
 * falls back to native scroll for initial load.
 * Supports legacy and canonical service anchor IDs.
 */
export default function ScrollRestoration() {
  const { pathname, hash, key, state } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    if (pathname === '/contact' && state?.keepContactScroll) return
    if (hash && !(pathname === '/products' && /^#?nyay[-_]?saathi$/i.test(hash))) {
      let id
      try {
        id = decodeURIComponent(hash.slice(1))
      } catch {
        return
      }
      function resolveTarget() {
        return document.getElementById(id) || (hashAliases[id] ? document.getElementById(hashAliases[id]) : null)
      }
      function scrollToTarget() {
        const target = resolveTarget()
        if (!target) return false
        const align = () => {
          if (lenis) {
            lenis.resize()
            lenis.scrollTo(target, { immediate: true, force: true })
          } else {
            target.scrollIntoView({ block: 'start', behavior: 'instant' })
          }
        }
        align()
        requestAnimationFrame(align)
        return true
      }
      if (scrollToTarget()) return
      // The destination can belong to a lazy-loaded page.
      const content = document.getElementById('main-content')
      if (!content) return
      const observer = new MutationObserver(() => {
        if (scrollToTarget()) observer.disconnect()
      })
      observer.observe(content, { childList: true, subtree: true })
      return () => observer.disconnect()
    }

    const timeout = setTimeout(() => {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    }, 50)

    return () => clearTimeout(timeout)
  }, [pathname, hash, key, state, lenis])

  return null
}
