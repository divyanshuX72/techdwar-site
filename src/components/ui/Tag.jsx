import { cn } from '@/utils/cn'

/**
 * Tag — Rounded pill for categories, technologies, or filters.
 *
 * @prop {'default'|'active'} variant
 * @prop {Function} onClick — If provided, renders as a button
 */

const variants = {
  default:
    'bg-[var(--bg-secondary)] text-body border border-border hover:border-[var(--muted)]',
  active:
    'bg-primary text-[var(--bg-primary)] border border-transparent',
}

export default function Tag({
  variant = 'default',
  children,
  className,
  onClick,
  ...props
}) {
  const Component = onClick ? 'button' : 'span'

  return (
    <Component
      onClick={onClick}
      className={cn(
        'inline-flex items-center',
        'px-3.5 py-1.5 text-[0.8125rem] font-medium',
        'rounded-full leading-none',
        'transition-colors duration-200',
        'select-none whitespace-nowrap',
        onClick && 'cursor-pointer',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
