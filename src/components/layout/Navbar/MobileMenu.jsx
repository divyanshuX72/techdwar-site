import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { mobileMenuVariants, mobileMenuItemVariants } from '@/animations/presets'
import NavLink from './NavLink'
import Button from '@/components/ui/Button'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { NAV_LINKS, NAV_CTA } from '@/constants/navigation'
import { SITE } from '@/constants/site'

/**
 * MobileMenu — Full-screen animated mobile navigation.
 *
 * @prop {boolean} isOpen — Whether the menu is open
 * @prop {Function} onClose — Close handler
 */
export default function MobileMenu({ isOpen, onClose }) {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={mobileMenuVariants}
          initial="closed"
          animate="open"
          exit="closed"
          className={cn(
            'fixed inset-0 z-[var(--z-overlay)]',
            'flex flex-col',
            'bg-bg-primary',
            'lg:hidden'
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 h-[72px] shrink-0">
            <Link
              to="/"
              onClick={onClose}
              className="text-xl font-heading font-bold text-heading tracking-tight"
            >
              {SITE.shortName}
            </Link>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={onClose}
                className={cn(
                  'flex items-center justify-center',
                  'w-10 h-10 rounded-full',
                  'text-body hover:text-heading',
                  'hover:bg-[var(--bg-secondary)]',
                  'transition-colors duration-200',
                  'cursor-pointer'
                )}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Navigation links */}
          <nav className="flex-1 flex flex-col justify-center px-8 gap-2">
            {NAV_LINKS.map((link) => (
              <motion.div key={link.href} variants={mobileMenuItemVariants}>
                <NavLink
                  href={link.href}
                  label={link.label}
                  onClick={onClose}
                  className="text-h3 font-heading font-semibold py-3 block after:hidden"
                />
              </motion.div>
            ))}
          </nav>

          {/* Bottom actions */}
          <motion.div
            variants={mobileMenuItemVariants}
            className="px-8 pb-12 flex flex-col gap-4"
          >
            <Button
              variant="solid"
              size="lg"
              arrow
              className="w-full justify-center !rounded-[2px]"
              onClick={onClose}
            >
              {NAV_CTA.label}
            </Button>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
