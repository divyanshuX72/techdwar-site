import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { cn } from '@/utils/cn'
import { getBreadcrumbLabel } from '@/routes'

/**
 * Breadcrumb — Semantic breadcrumb navigation.
 *
 * - Auto-generates from current route path
 * - Hidden on homepage
 * - Includes Schema.org BreadcrumbList structured data
 */
export default function Breadcrumb({ className }) {
  const location = useLocation()
  const pathnames = location.pathname.split('/').filter((x) => x)

  // Do not show on homepage
  if (pathnames.length === 0) return null

  // Generate structured data
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${window.location.origin}/`,
      },
      ...pathnames.map((segment, index) => {
        const url = `/${pathnames.slice(0, index + 1).join('/')}`
        return {
          '@type': 'ListItem',
          position: index + 2,
          name: getBreadcrumbLabel(segment),
          item: `${window.location.origin}${url}`,
        }
      }),
    ],
  }

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <nav
        aria-label="Breadcrumb"
        className={cn('flex items-center text-body-sm text-[var(--muted)] py-4', className)}
      >
        <ol className="flex items-center space-x-2">
          <li>
            <Link
              to="/"
              className="flex items-center hover:text-heading transition-colors"
              aria-label="Home"
            >
              <Home className="w-4 h-4" />
            </Link>
          </li>
          
          {pathnames.map((segment, index) => {
            const isLast = index === pathnames.length - 1
            const to = `/${pathnames.slice(0, index + 1).join('/')}`
            const label = getBreadcrumbLabel(segment)

            return (
              <li key={to} className="flex items-center space-x-2">
                <ChevronRight className="w-4 h-4 opacity-50" />
                {isLast ? (
                  <span
                    className="font-medium text-heading"
                    aria-current="page"
                  >
                    {label}
                  </span>
                ) : (
                  <Link
                    to={to}
                    className="hover:text-heading transition-colors"
                  >
                    {label}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
