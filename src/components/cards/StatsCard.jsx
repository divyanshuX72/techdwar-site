import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { cn } from '@/utils/cn'
import Card from './Card'
import { counterVariants } from '@/animations/presets'
import { useInView } from '@/hooks/useInView'

/**
 * StatsCard — Animated counter with label.
 *
 * @prop {number} value — Target number for the counter
 * @prop {string} suffix — Text after the number (e.g., "+", "%", "K")
 * @prop {string} prefix — Text before the number (e.g., "$")
 * @prop {string} label — Description below the number
 * @prop {React.ReactNode} icon — Optional icon above the number
 * @prop {number} duration — Counter animation duration in seconds
 */
export default function StatsCard({
  value,
  suffix = '',
  prefix = '',
  label,
  icon,
  duration = 2.5,
  className,
  ...props
}) {
  const [ref, isInView] = useInView({ threshold: 0.3 })

  return (
    <Card variant="ghost" padded={false} className={cn('text-center', className)} {...props}>
      <motion.div
        ref={ref}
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
          {prefix}
          {isInView ? (
            <CountUp
              end={value}
              duration={duration}
              separator=","
              useEasing
            />
          ) : (
            '0'
          )}
          {suffix}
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
