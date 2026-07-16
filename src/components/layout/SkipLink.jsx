import { cn } from '@/utils/cn'

/**
 * SkipLink — "Skip to main content" for keyboard navigation.
 * Visually hidden until focused (Tab key).
 * Required for WCAG AA accessibility compliance.
 */
export default function SkipLink({ className }) {
  return (
    <a
      href="#main-content"
      className={cn(
        'fixed top-0 left-0 z-[var(--z-max)]',
        'px-6 py-3 text-[0.875rem] font-medium',
        'bg-accent text-white',
        'rounded-br-[var(--radius-md)]',
        'transform -translate-y-full',
        'focus:translate-y-0',
        'transition-transform duration-200',
        'outline-none',
        className
      )}
    >
      Skip to main content
    </a>
  )
}
