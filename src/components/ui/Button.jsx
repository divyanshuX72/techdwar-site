import ActionLabel from '@/components/ui/ActionLabel'
import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { Loader2, ArrowRight } from 'lucide-react'
import { cn } from '@/utils/cn'
import { useMagnetic } from '@/animations/magnetic'

/**
 * Button — Primary interactive element.
 *
 * @prop {'primary'|'secondary'|'outline'|'ghost'|'accent'} variant
 * @prop {'sm'|'md'|'lg'} size
 * @prop {boolean} loading
 * @prop {boolean} magnetic — Enable magnetic hover effect
 * @prop {boolean} arrow — Show animated arrow on hover
 * @prop {React.ReactNode} icon — Icon element (left side)
 * @prop {string} className
 */

const variants = {
  primary:
    'bg-accent text-[#0A0D14] shadow-md shadow-accent/20 hover:bg-[var(--accent-hover)] hover:shadow-lg hover:shadow-accent/40 hover:-translate-y-0.5 transition-all duration-300',
  secondary:
    'bg-transparent text-heading border border-[var(--border-color)] hover:border-accent hover:text-accent shadow-sm hover:shadow-md hover:shadow-accent/10 hover:-translate-y-0.5 transition-all duration-300',
  outline:
    'bg-transparent text-heading border border-[var(--border-color)] hover:bg-[var(--bg-secondary)]',
  ghost:
    'bg-transparent text-body hover:text-heading hover:bg-[var(--bg-secondary)]',
  accent:
    'bg-accent text-[#0A0D14] shadow-md shadow-accent/20 hover:bg-[var(--accent-hover)] hover:-translate-y-0.5 transition-all duration-300',
  solid:
    'bg-accent text-[#0A0D14] font-heading font-semibold tracking-widest uppercase !rounded-[2px] hover:bg-[var(--accent-hover)] transition-colors duration-200',
}

const sizes = {
  sm: 'px-4 py-2 text-[0.8125rem] gap-1.5 rounded-[var(--radius-md)]',
  md: 'px-6 py-3 text-[0.875rem] gap-2 rounded-[var(--radius-md)]',
  lg: 'px-8 py-4 text-[0.9375rem] gap-2.5 rounded-[var(--radius-lg)]',
}

const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    magnetic = false,
    arrow = false,
    icon,
    children,
    className,
    disabled,
    ...props
  },
  externalRef
) {
  const magneticEffect = useMagnetic({ strength: 0.2 })
  const ref = magnetic ? magneticEffect.ref : externalRef
  const sweep = arrow && !loading && !icon && typeof children === 'string'

  const magneticHandlers = magnetic
    ? {
      onMouseMove: magneticEffect.onMouseMove,
      onMouseLeave: magneticEffect.onMouseLeave,
    }
    : {}

  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.98 }}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium',
        'font-[var(--font-body)]',
        'transition-all duration-300 ease-[var(--ease-out-quart)]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        'disabled:opacity-50 disabled:pointer-events-none',
        'cursor-pointer select-none',
        'group',
        variants[variant],
        sizes[size],
        className
      )}
      {...magneticHandlers}
      {...props}
    >
      {loading && (
        <Loader2 className="h-4 w-4 animate-spin" />
      )}

      {!loading && icon && (
        <span className="shrink-0">{icon}</span>
      )}

      {sweep ? (
        <ActionLabel sweep={['primary', 'solid', 'accent'].includes(variant) ? 'solid' : 'outline'}>{children}</ActionLabel>
      ) : (
        <span>{typeof children === 'string' ? <ActionLabel>{children}</ActionLabel> : children}</span>
      )}

      {arrow && !loading && !sweep && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </motion.button>
  )
})

export default Button
