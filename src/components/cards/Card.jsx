import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { hoverLift } from '@/animations/presets'

/**
 * Card — Base card component.
 *
 * Surface background, subtle border, design system radius.
 * All specialized cards (Stats, Feature, etc.) compose this.
 *
 * @prop {'default'|'elevated'|'outlined'|'ghost'} variant
 * @prop {boolean} hoverable — Enable hover lift effect
 * @prop {boolean} padded — Apply internal padding (default: true)
 */

const variants = {
  default:
    'bg-surface border border-border',
  elevated:
    'bg-surface border border-border shadow-md',
  outlined:
    'bg-transparent border border-border',
  ghost:
    'bg-transparent border border-transparent',
}

const Card = forwardRef(function Card(
  {
    variant = 'default',
    hoverable = false,
    padded = true,
    children,
    className,
    ...props
  },
  ref
) {
  const Component = hoverable ? motion.div : 'div'
  const motionProps = hoverable
    ? {
        initial: 'rest',
        whileHover: 'hover',
        variants: hoverLift,
      }
    : {}

  return (
    <Component
      ref={ref}
      className={cn(
        'rounded-[var(--radius-xl)]',
        'transition-colors duration-300',
        padded && 'p-6 lg:p-8',
        hoverable && 'cursor-pointer',
        variants[variant],
        className
      )}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  )
})

export default Card
