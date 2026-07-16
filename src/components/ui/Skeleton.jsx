import { cn } from '@/utils/cn'

/**
 * Skeleton — Animated loading placeholder.
 *
 * @prop {'text'|'circle'|'rectangle'|'card'} variant
 * @prop {string} width — Optional explicit width
 * @prop {string} height — Optional explicit height
 */
export default function Skeleton({
  variant = 'text',
  width,
  height,
  className,
  ...props
}) {
  const baseClasses = 'animate-pulse bg-[var(--surface-secondary)]'

  const variants = {
    text: 'h-4 w-3/4 rounded-[var(--radius-sm)]',
    circle: 'rounded-full',
    rectangle: 'rounded-[var(--radius-md)]',
    card: 'h-48 w-full rounded-[var(--radius-xl)]',
  }

  return (
    <div
      className={cn(baseClasses, variants[variant], className)}
      style={{ width, height }}
      aria-hidden="true"
      {...props}
    />
  )
}
