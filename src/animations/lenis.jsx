import { createContext, useContext, useEffect, useRef } from 'react'
import Lenis from 'lenis'

const LenisContext = createContext(null)

/**
 * LenisProvider — Smooth scroll wrapper.
 *
 * Initializes Lenis, syncs with GSAP ScrollTrigger (if loaded),
 * and provides the Lenis instance via context.
 */
export function LenisProvider({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    })

    lenisRef.current = lenis

    // Sync with GSAP ScrollTrigger if available
    const syncScrollTrigger = async () => {
      try {
        const { ScrollTrigger } = await import('gsap/ScrollTrigger')
        const { gsap } = await import('gsap')

        gsap.registerPlugin(ScrollTrigger)

        lenis.on('scroll', ScrollTrigger.update)

        gsap.ticker.add((time) => {
          lenis.raf(time * 1000)
        })

        gsap.ticker.lagSmoothing(0)
      } catch {
        // GSAP not loaded — use native RAF loop
        function raf(time) {
          lenis.raf(time)
          requestAnimationFrame(raf)
        }
        requestAnimationFrame(raf)
      }
    }

    syncScrollTrigger()

    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  return (
    <LenisContext.Provider value={lenisRef}>
      {children}
    </LenisContext.Provider>
  )
}

/**
 * Access the Lenis instance.
 * @returns {Lenis|null}
 */
export function useLenisInstance() {
  const lenisRef = useContext(LenisContext)
  return lenisRef?.current || null
}
