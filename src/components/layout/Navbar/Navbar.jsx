import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { navbarVariants } from '@/animations/presets'
import { useScrollDirection } from '@/hooks/useScrollDirection'
import DesktopNav from './DesktopNav'
import MobileMenu from './MobileMenu'
import { SITE } from '@/constants/site'

/**
 * Navbar — Main site navigation.
 *
 * Behavior:
 * - Transparent at top of page
 * - Solid with glass blur after scrolling past 80px
 * - Hides on scroll-down, shows on scroll-up
 * - Smooth transitions for all state changes
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { scrollDirection, isScrolled } = useScrollDirection(10)

  const showNavbar = scrollDirection === 'up' || !isScrolled

  return (
    <>
      <motion.header
        variants={navbarVariants}
        animate={showNavbar ? 'visible' : 'hidden'}
        className={cn(
          'fixed top-0 left-0 right-0',
          'z-[var(--z-navbar)]',
          'transition-[background-color,border-color,backdrop-filter] duration-300',
          isScrolled
            ? [
                'bg-[var(--navbar-bg-solid)]',
                'backdrop-blur-xl',
                'border-b border-[var(--navbar-border-solid)]',
                'shadow-xs',
              ]
            : [
                'bg-[var(--navbar-bg)]',
                'border-b border-[var(--navbar-border)]',
              ]
        )}
      >
        <div className="container-max">
          <div className="flex items-center justify-between h-[72px] lg:h-[80px]">
            {/* Desktop */}
            <DesktopNav />

            {/* Mobile header */}
            <div className="flex items-center justify-between w-full lg:hidden">
              <Link
                to="/"
                className="text-xl font-heading font-bold text-heading tracking-tight"
                aria-label={`${SITE.shortName} Home`}
              >
                {SITE.shortName}
              </Link>

              <button
                onClick={() => setMobileMenuOpen(true)}
                className={cn(
                  'flex items-center justify-center',
                  'w-10 h-10 rounded-full',
                  'text-body hover:text-heading',
                  'hover:bg-[var(--bg-secondary)]',
                  'transition-colors duration-200',
                  'cursor-pointer'
                )}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  )
}
