import { cn } from '@/utils/cn'

/**
 * Heading — Renders semantic heading elements (h1–h6)
 * with the design system's Space Grotesk typography.
 *
 * @prop {1|2|3|4|5|6} level — Semantic heading level (default: 2)
 * @prop {'display'|'h1'|'h2'|'h3'|'h4'|'h5'} size — Visual size override (defaults to level)
 * @prop {boolean} animate — Wrap in Framer Motion (future use)
 */

const sizeClasses = {
  display: 'text-display',
  h1: 'text-h1',
  h2: 'text-h2',
  h3: 'text-h3',
  h4: 'text-h4',
  h5: 'text-h5',
}

export default function Heading({
  level = 2,
  size,
  children,
  className,
  ...props
}) {
  const Tag = `h${level}`
  const sizeKey = size || `h${level}`
  const sizeClass = sizeClasses[sizeKey] || sizeClasses.h2

  return (
    <Tag
      className={cn(
        'font-heading text-heading',
        sizeClass,
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
