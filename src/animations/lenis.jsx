import { createContext, useContext, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { useMediaQuery } from '@/hooks/useMediaQuery'

const LenisContext = createContext(null)

export function LenisProvider({ children }) {
  const lenisRef = useRef(null)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>
}

export function useLenisInstance() {
  return useContext(LenisContext)?.current || null
}
