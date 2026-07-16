import { useLenisInstance } from '@/animations/lenis'

/**
 * Convenience hook for accessing the Lenis smooth scroll instance.
 *
 * @returns {Lenis|null}
 *
 * @example
 * const lenis = useLenis()
 * const scrollToTop = () => lenis?.scrollTo(0)
 */
export function useLenis() {
  return useLenisInstance()
}
