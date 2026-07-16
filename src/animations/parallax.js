import { useScroll, useTransform, useSpring } from 'framer-motion'
import { useRef } from 'react'

/**
 * Parallax scroll hook using Framer Motion.
 *
 * @param {Object} options
 * @param {number} options.speed - Parallax speed factor (default: 0.5). 
 *   Positive = moves slower than scroll, negative = moves faster.
 * @param {Array} options.offset - Scroll offset range (default: ['start end', 'end start'])
 * @returns {{ ref: React.RefObject, y: MotionValue }}
 *
 * @example
 * const { ref, y } = useParallax({ speed: 0.3 })
 * return <motion.div ref={ref} style={{ y }}>...</motion.div>
 */
export function useParallax({ speed = 0.5, offset } = {}) {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset || ['start end', 'end start'],
  })

  const range = 100 * speed
  const yRaw = useTransform(scrollYProgress, [0, 1], [range, -range])
  const y = useSpring(yRaw, { stiffness: 100, damping: 30, mass: 0.5 })

  return { ref, y }
}
