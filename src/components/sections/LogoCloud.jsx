import { cn } from '@/utils/cn'

/**
 * LogoCloud — Grid of client/partner logos.
 * Grayscale by default, color on hover.
 *
 * @prop {Array<{name: string, src: string, href?: string}>} logos — Logo data
 * @prop {number} columns — Grid columns on desktop (default: 5)
 */
export default function LogoCloud({
  logos = [],
  columns = 5,
  className,
  ...props
}) {
  const gridCols = {
    3: 'grid-cols-2 sm:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
    6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
  }

  return (
    <div
      className={cn(
        'grid gap-8 items-center justify-items-center',
        gridCols[columns] || gridCols[5],
        className
      )}
      {...props}
    >
      {logos.map((logo, index) => {
        const content = (
          <img
            src={logo.src}
            alt={logo.name}
            loading="lazy"
            className={cn(
              'h-8 lg:h-10 w-auto max-w-[140px] object-contain',
              'grayscale opacity-40',
              'hover:grayscale-0 hover:opacity-100',
              'transition-all duration-300'
            )}
          />
        )

        if (logo.href) {
          return (
            <a
              key={index}
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={logo.name}
              className="p-4"
            >
              {content}
            </a>
          )
        }

        return (
          <div key={index} className="p-4" aria-label={logo.name}>
            {content}
          </div>
        )
      })}
    </div>
  )
}
