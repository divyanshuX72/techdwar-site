import { useState, useEffect } from 'react'
import { throttle } from '@/utils/helpers'

/**
 * Detects scroll direction and whether the page has been scrolled.
 * Used by the Navbar to hide on scroll-down and show on scroll-up.
 *
 * @param {number} threshold - Minimum scroll delta before direction changes (default: 10)
 * @returns {{ scrollDirection: 'up'|'down', isScrolled: boolean, scrollY: number }}
 */
export function useScrollDirection(threshold = 10) {
  const [scrollDirection, setScrollDirection] = useState('up')
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let lastScrollY = window.scrollY
    let ticking = false

    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY

      setScrollY(currentScrollY)
      setIsScrolled(currentScrollY > 80)

      if (Math.abs(currentScrollY - lastScrollY) < threshold) {
        ticking = false
        return
      }

      setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up')
      lastScrollY = currentScrollY > 0 ? currentScrollY : 0
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollDirection)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return { scrollDirection, isScrolled, scrollY }
}
