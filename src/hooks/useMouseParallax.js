import { useState, useCallback, useRef } from 'react'
import { useReducedMotion } from './useReducedMotion'

/**
 * Mouse parallax hook — tracks cursor position within a container
 * and returns transform values at configurable depth speeds.
 *
 * @param {Object} options
 * @param {number} options.strength - Maximum pixel offset (default: 20)
 * @param {number} options.ease - CSS transition duration in ms (default: 600)
 * @returns {{ x: number, y: number, containerProps: Object }}
 *
 * @example
 * const { x, y, containerProps } = useMouseParallax({ strength: 15 })
 * return (
 *   <div {...containerProps}>
 *     <div style={{ transform: `translate(${x * 0.5}px, ${y * 0.5}px)` }}>Layer 1</div>
 *     <div style={{ transform: `translate(${x}px, ${y}px)` }}>Layer 2</div>
 *   </div>
 * )
 */
export function useMouseParallax({ strength = 20, ease = 600 } = {}) {
  const prefersReducedMotion = useReducedMotion()
  const containerRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback(
    (e) => {
      if (prefersReducedMotion) return

      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      // Normalize to -1..1 range
      const normalX = (e.clientX - centerX) / (rect.width / 2)
      const normalY = (e.clientY - centerY) / (rect.height / 2)

      setPosition({
        x: normalX * strength,
        y: normalY * strength,
      })
    },
    [strength, prefersReducedMotion]
  )

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 })
  }, [])

  const containerProps = {
    ref: containerRef,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
  }

  const style = (depth = 1) => ({
    transform: prefersReducedMotion
      ? 'none'
      : `translate(${position.x * depth}px, ${position.y * depth}px)`,
    transition: `transform ${ease}ms cubic-bezier(0.16, 1, 0.3, 1)`,
    willChange: 'transform',
  })

  return {
    x: prefersReducedMotion ? 0 : position.x,
    y: prefersReducedMotion ? 0 : position.y,
    containerProps,
    style,
  }
}
