import { useRef, useCallback } from 'react'
import { lerp } from '@/utils/helpers'

/**
 * Magnetic button effect hook.
 *
 * Tracks cursor proximity and applies a subtle magnetic pull
 * to the element. The element moves toward the cursor when hovering.
 *
 * @param {Object} options
 * @param {number} options.strength - Pull strength (0–1), default 0.3
 * @param {number} options.ease - Interpolation ease factor, default 0.15
 * @returns {{ ref: React.RefObject, onMouseMove: Function, onMouseLeave: Function }}
 *
 * @example
 * const magnetic = useMagnetic({ strength: 0.4 })
 * return <button ref={magnetic.ref} onMouseMove={magnetic.onMouseMove} onMouseLeave={magnetic.onMouseLeave}>CTA</button>
 */
export function useMagnetic({ strength = 0.3, ease = 0.15 } = {}) {
  const ref = useRef(null)
  const position = useRef({ x: 0, y: 0 })
  const rafId = useRef(null)

  const animate = useCallback(() => {
    const el = ref.current
    if (!el) return

    const { x, y } = position.current
    const currentX = parseFloat(el.style.transform?.match(/translateX\(([^)]+)px\)/)?.[1] || 0)
    const currentY = parseFloat(el.style.transform?.match(/translateY\([^,]+,\s*([^)]+)px\)/)?.[1] || 0)

    const nextX = lerp(currentX, x, ease)
    const nextY = lerp(currentY, y, ease)

    el.style.transform = `translate(${nextX}px, ${nextY}px)`

    if (Math.abs(nextX - x) > 0.01 || Math.abs(nextY - y) > 0.01) {
      rafId.current = requestAnimationFrame(animate)
    }
  }, [ease])

  const onMouseMove = useCallback(
    (e) => {
      const el = ref.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      position.current = {
        x: (e.clientX - centerX) * strength,
        y: (e.clientY - centerY) * strength,
      }

      cancelAnimationFrame(rafId.current)
      rafId.current = requestAnimationFrame(animate)
    },
    [strength, animate]
  )

  const onMouseLeave = useCallback(() => {
    position.current = { x: 0, y: 0 }
    cancelAnimationFrame(rafId.current)
    rafId.current = requestAnimationFrame(animate)
  }, [animate])

  return { ref, onMouseMove, onMouseLeave }
}
