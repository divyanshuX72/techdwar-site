import { forwardRef } from 'react'
import { cn } from '@/utils/cn'

/**
 * SectionContainer — Wraps page sections with consistent
 * max-width, padding, and responsive spacing.
 *
 * @prop {'section'|'div'|'article'|'aside'|'main'} as — HTML element
 * @prop {boolean} padded — Apply vertical section padding (default: true)
 * @prop {boolean} narrow — Use content-max instead of container-max
 * @prop {'primary'|'secondary'} background — Background color
 */

const backgrounds = {
  primary: 'bg-bg-primary',
  secondary: 'bg-bg-secondary',
}

const SectionContainer = forwardRef(function SectionContainer(
  {
    as: Component = 'section',
    padded = true,
    narrow = false,
    background,
    children,
    className,
    innerClassName,
    ...props
  },
  ref
) {
  return (
    <Component
      ref={ref}
      className={cn(
        'relative w-full',
        padded && 'section-padding',
        background && backgrounds[background],
        className
      )}
      {...props}
    >
      <div
        className={cn(
          narrow ? 'content-max' : 'container-max',
          innerClassName
        )}
      >
        {children}
      </div>
    </Component>
  )
})

export default SectionContainer
