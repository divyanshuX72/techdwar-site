import { useRef, useState, useEffect } from 'react'

/**
 * Intersection Observer hook for scroll-triggered animations.
 *
 * @param {Object} options
 * @param {number} options.threshold - Visibility threshold (0–1), default 0.1
 * @param {string} options.rootMargin - Root margin, default '0px 0px -80px 0px'
 * @param {boolean} options.triggerOnce - Only trigger once (default: true)
 * @returns {[React.RefObject, boolean]} [ref, isInView]
 *
 * @example
 * const [ref, isInView] = useInView({ threshold: 0.2 })
 * return <div ref={ref} className={isInView ? 'visible' : ''}>...</div>
 */
export function useInView({
  threshold = 0.1,
  rootMargin = '0px 0px -80px 0px',
  triggerOnce = true,
} = {}) {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (triggerOnce) {
            observer.unobserve(element)
          }
        } else if (!triggerOnce) {
          setIsInView(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, rootMargin, triggerOnce])

  return [ref, isInView]
}
