import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

/**
 * FooterColumn — Column with heading + list of links.
 *
 * @prop {string} title — Column heading
 * @prop {Array<{label: string, href: string}>} links — Column links
 */
export default function FooterColumn({
  title,
  links = [],
  className,
  ...props
}) {
  return (
    <div className={cn('flex flex-col', className)} {...props}>
      <h4 className="text-caption text-heading mb-5">
        {title}
      </h4>

      <ul className="flex flex-col gap-3">
        {links.map((link, index) => (
          <li key={index}>
            <Link
              to={link.href}
              className={cn(
                'text-[0.875rem] text-body',
                'hover:text-heading',
                'transition-colors duration-200'
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
