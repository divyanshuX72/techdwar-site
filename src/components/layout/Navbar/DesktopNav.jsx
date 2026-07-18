import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'
import NavLink from './NavLink'
import Button from '@/components/ui/Button'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { NAV_LINKS, NAV_CTA } from '@/constants/navigation'
import { SITE } from '@/constants/site'

/**
 * DesktopNav — Desktop navigation bar content.
 * Layout: Logo (left) → Links (center) → Actions (right)
 */
export default function DesktopNav({ className, ...props }) {
  return (
    <div
      className={cn(
        'hidden lg:flex items-center justify-between w-full',
        className
      )}
      {...props}
    >
      {/* Logo */}
      <Link
        to="/"
        className="flex items-center gap-3 shrink-0"
        aria-label={`${SITE.shortName} Home`}
      >
        <div className="flex items-center justify-center w-8 h-8 bg-white rounded-sm shrink-0">
          <span className="text-[#0A0D14] font-bold text-lg leading-none mt-0.5">T</span>
          <span className="text-[var(--accent)] font-bold text-lg leading-none -ml-0.5 mt-0.5">D</span>
        </div>
        <span className="text-xl font-heading font-bold text-heading tracking-tight">
          TechDwar
        </span>
      </Link>

      {/* Center links */}
      <nav className="flex items-center gap-8" aria-label="Main navigation">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.href}
            href={link.href}
            label={link.label}
          />
        ))}
      </nav>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Button
          variant="solid"
          size="sm"
          arrow
          as="a"
          href={NAV_CTA.href}
          className="text-[0.75rem] px-5 py-2.5"
        >
          {NAV_CTA.label}
        </Button>
      </div>
    </div>
  )
}
