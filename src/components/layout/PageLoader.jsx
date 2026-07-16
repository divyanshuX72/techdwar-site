import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

/**
 * PageLoader — Full-page loading state for React Suspense fallback.
 *
 * Minimal branded loader with pulsing animation.
 * Designed to avoid layout shift — takes up the same space
 * as the page content will occupy.
 */
export default function PageLoader({ className }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center',
        'min-h-[70vh]',
        className
      )}
      role="status"
      aria-label="Loading page"
    >
      {/* Pulsing dots */}
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-2 h-2 rounded-full bg-accent"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <span className="sr-only">Loading…</span>
    </div>
  )
}
