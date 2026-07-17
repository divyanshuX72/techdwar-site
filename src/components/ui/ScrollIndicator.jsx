import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * ScrollIndicator — Animated chevron with pulsing line.
 * Fades out after initial scroll. Respects reduced motion.
 */
export default function ScrollIndicator({ className }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      className={cn(
        'flex flex-col items-center gap-2',
        className
      )}
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.8, duration: 0.8 }}
      aria-hidden="true"
    >
      <span className="text-caption text-[var(--muted)] tracking-[0.15em]">
        Scroll
      </span>
      <div className="relative flex flex-col items-center">
        <div className="w-px h-8 bg-[var(--border-color)]" />
        <div className={cn(!prefersReducedMotion && 'scroll-indicator-pulse')}>
          <ChevronDown className="w-4 h-4 text-[var(--muted)]" strokeWidth={1.5} />
        </div>
      </div>
    </motion.div>
  )
}
