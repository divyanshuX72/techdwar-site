import { cn } from '@/utils/cn'

/**
 * Badge — Small label chip for status, categories, or metadata.
 *
 * @prop {'default'|'outline'|'accent'|'success'|'warning'|'error'} variant
 * @prop {'sm'|'md'} size
 */

const variants = {
  default:
    'bg-[var(--bg-secondary)] text-body border border-transparent',
  outline:
    'bg-transparent text-body border border-border',
  accent:
    'bg-accent/10 text-accent border border-accent/20',
  success:
    'bg-success/10 text-success border border-success/20',
  warning:
    'bg-warning/10 text-warning border border-warning/20',
  error:
    'bg-error/10 text-error border border-error/20',
}

const sizes = {
  sm: 'px-2 py-0.5 text-[0.6875rem]',
  md: 'px-3 py-1 text-[0.75rem]',
}

export default function Badge({
  variant = 'default',
  size = 'md',
  children,
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium',
        'rounded-full leading-none',
        'select-none whitespace-nowrap',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
