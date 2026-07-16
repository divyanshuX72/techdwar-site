import { cn } from '@/utils/cn'

/**
 * Paragraph — Body text with size variants.
 *
 * @prop {'sm'|'md'|'lg'} size
 * @prop {'default'|'muted'} color
 */

const sizes = {
  sm: 'text-body-sm',
  md: 'text-body',
  lg: 'text-body-lg',
}

const colors = {
  default: 'text-body',
  muted: 'text-[var(--muted)]',
}

export default function Paragraph({
  size = 'md',
  color = 'default',
  children,
  className,
  as: Component = 'p',
  ...props
}) {
  return (
    <Component
      className={cn(
        'font-body',
        sizes[size],
        colors[color],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
