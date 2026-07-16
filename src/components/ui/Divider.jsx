import { cn } from '@/utils/cn'

/**
 * Divider — Horizontal rule with optional centered label.
 *
 * @prop {string} label — Optional text in the center of the divider
 * @prop {'sm'|'md'|'lg'} spacing — Vertical spacing around the divider
 */

const spacings = {
  sm: 'my-6',
  md: 'my-10',
  lg: 'my-16',
}

export default function Divider({
  label,
  spacing = 'md',
  className,
  ...props
}) {
  if (label) {
    return (
      <div
        className={cn(
          'flex items-center gap-4',
          spacings[spacing],
          className
        )}
        role="separator"
        {...props}
      >
        <div className="flex-1 h-px bg-border" />
        <span className="text-caption text-[var(--muted)] shrink-0">
          {label}
        </span>
        <div className="flex-1 h-px bg-border" />
      </div>
    )
  }

  return (
    <hr
      className={cn(
        'border-none h-px bg-border',
        spacings[spacing],
        className
      )}
      {...props}
    />
  )
}
