import { NavLink as RouterNavLink } from 'react-router-dom'
import { cn } from '@/utils/cn'

/**
 * NavLink — Individual navigation link with active state.
 * Uses React Router's NavLink for active detection.
 *
 * @prop {string} href — Route path
 * @prop {string} label — Link text
 * @prop {Function} onClick — Click handler (for mobile menu close)
 */
export default function NavLink({
  href,
  label,
  onClick,
  className,
  ...props
}) {
  return (
    <RouterNavLink
      to={href}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          'relative text-[0.875rem] font-medium',
          'transition-colors duration-200',
          'py-1',
          isActive
            ? 'text-heading'
            : 'text-body hover:text-heading',
          /* Active underline indicator */
          'after:absolute after:-bottom-1 after:left-0',
          'after:h-[1px] after:bg-heading',
          'after:transition-all after:duration-300',
          isActive
            ? 'after:w-full'
            : 'after:w-0 hover:after:w-full',
          className
        )
      }
      {...props}
    >
      {label}
    </RouterNavLink>
  )
}
