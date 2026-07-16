import { cn } from '@/utils/cn'

/**
 * Subheading — Eyebrow/overline text above headings.
 * Uppercase, tracked-out, accent-colored.
 */
export default function Subheading({
  children,
  className,
  as: Component = 'span',
  ...props
}) {
  return (
    <Component
      className={cn('text-overline', className)}
      {...props}
    >
      {children}
    </Component>
  )
}
