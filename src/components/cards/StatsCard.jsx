import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import Card from './Card'
import { counterVariants } from '@/animations/presets'
import { useInView } from '@/hooks/useInView'

/**
 * StatsCard — Animated counter with label.
 *
 * Uses a manual counter implementation instead of react-countup's
 * component (which has ESM interop issues with Vite 8 + React 19).
 *
 * @prop {number} value — Target number for the counter
 * @prop {string} suffix — Text after the number (e.g., "+", "%", "K")
 * @prop {string} prefix — Text before the number (e.g., "$")
 * @prop {string} label — Description below the number
 * @prop {React.ReactNode} icon — Optional icon above the number
 * @prop {number} duration — Counter animation duration in seconds
 * @prop {number} decimals — Number of decimal places
 */
export default function StatsCard({
  value,
  suffix = '',
  prefix = '',
  label,
  icon,
  duration = 2.5,
  decimals = 0,
  className,
  ...props
}) {
  const [viewRef, isInView] = useInView({ threshold: 0.3 })
  const countRef = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!isInView || hasAnimated.current || !countRef.current) return
    hasAnimated.current = true

    const start = 0
    const end = value
    const durationMs = duration * 1000
    const startTime = performance.now()

    const animate = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / durationMs, 1)
      // Ease-out quad
      const eased = 1 - (1 - progress) * (1 - progress)
      const current = start + (end - start) * eased

      if (countRef.current) {
        countRef.current.textContent =
          prefix +
          current.toLocaleString('en-US', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }) +
          suffix
      }

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, value, duration, decimals, prefix, suffix])

  return (
    <Card variant="ghost" padded={false} className={cn('text-center', className)} {...props}>
      <motion.div
        ref={viewRef}
        variants={counterVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {icon && (
          <div className="flex justify-center mb-4 text-accent">
            {icon}
          </div>
        )}

        <div className="text-h2 font-heading font-bold text-heading mb-2">
          <span ref={countRef}>
            {prefix}0{suffix}
          </span>
        </div>

        {label && (
          <p className="text-body-sm text-[var(--muted)] font-medium">
            {label}
          </p>
        )}
      </motion.div>
    </Card>
  )
}

