import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import * as LucideIcons from 'lucide-react'
import { cn } from '@/utils/cn'
import FooterColumn from './FooterColumn'
import Newsletter from './Newsletter'
import Divider from '@/components/ui/Divider'
import { FOOTER_COLUMNS } from '@/constants/navigation'
import { SOCIAL_LINKS } from '@/constants/social'
import { SITE } from '@/constants/site'
import { useLenis } from '@/hooks/useLenis'

/**
 * Footer — Premium enterprise footer.
 *
 * Layout:
 * - Top: Logo + tagline + newsletter
 * - Middle: 5-column link grid
 * - Bottom: Copyright + social icons + back-to-top
 */
export default function Footer() {
  const lenis = useLenis()

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-bg-secondary border-t border-border">
      <div className="container-max">
        {/* Top section: Logo + Newsletter */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 pt-20 pb-16">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-block text-2xl font-heading font-bold text-heading tracking-tight mb-4"
            >
              {SITE.shortName}
            </Link>
            <p className="text-body text-body leading-relaxed">
              {SITE.description}
            </p>
          </div>

          <Newsletter />
        </div>

        <Divider spacing="sm" />

        {/* Middle section: Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 py-12">
          {FOOTER_COLUMNS.map((column) => (
            <FooterColumn
              key={column.title}
              title={column.title}
              links={column.links}
            />
          ))}
        </div>

        <Divider spacing="sm" />

        {/* Bottom section: Copyright + Social + Back to top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8">
          {/* Copyright */}
          <p className="text-body-sm text-[var(--muted)] text-center md:text-left">
            &copy; {currentYear} {SITE.name}. All rights reserved.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-1">
            {SOCIAL_LINKS.map((social) => {
              const Icon = LucideIcons[social.icon]
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'flex items-center justify-center',
                    'w-9 h-9 rounded-full',
                    'text-[var(--muted)] hover:text-heading',
                    'hover:bg-[var(--surface)]',
                    'transition-colors duration-200'
                  )}
                  aria-label={social.label}
                >
                  {Icon && <Icon className="h-4 w-4" strokeWidth={1.5} />}
                </a>
              )
            })}
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className={cn(
              'flex items-center gap-2',
              'text-body-sm text-[var(--muted)]',
              'hover:text-heading',
              'transition-colors duration-200',
              'cursor-pointer'
            )}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </footer>
  )
}
