import { motion, useReducedMotion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { pageTransition } from '@/animations/presets'
import { SEO_DEFAULTS } from '@/constants/site'
import { cn } from '@/utils/cn'

/**
 * PageWrapper — Page-level wrapper providing:
 * - Framer Motion page transitions
 * - Full SEO metadata (OpenGraph, Twitter Cards, Canonical)
 * - JSON-LD Structured Data
 * - Consistent page structure
 *
 * @prop {string} title — Page title
 * @prop {string} description — Meta description
 * @prop {string} image — OpenGraph/Twitter image URL
 * @prop {boolean} noIndex — Prevent search engine indexing
 * @prop {Object} structuredData — JSON-LD schema object
 */
export default function PageWrapper({
  title,
  description = SEO_DEFAULTS.description,
  image = '/og-image.jpg', // Assuming a default OG image exists in public/
  noIndex = false,
  structuredData,
  children,
  className,
  ...props
}) {
  const location = useLocation()
  const reduced = useReducedMotion()
  const canonicalUrl = `${SEO_DEFAULTS.url || 'https://techdwar.com'}${location.pathname}`
  const pageTitle = title ? SEO_DEFAULTS.titleTemplate.replace('%s', title) : SEO_DEFAULTS.defaultTitle

  return (
    <>
      <Helmet>
        {/* Basic Metadata */}
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalUrl} />

        {/* Indexing */}
        {noIndex && <meta name="robots" content="noindex, nofollow" />}

        {/* Open Graph */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={image} />
        <meta property="og:type" content={SEO_DEFAULTS.openGraph.type} />
        <meta property="og:site_name" content={SEO_DEFAULTS.openGraph.siteName} />
        <meta property="og:locale" content={SEO_DEFAULTS.openGraph.locale} />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />

        {/* Structured Data (JSON-LD) */}
        {structuredData && (
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        )}
      </Helmet>

      <motion.main
        initial={reduced ? false : 'initial'}
        animate="animate"
        exit={reduced ? undefined : 'exit'}
        variants={pageTransition}
        className={cn('min-h-screen flex flex-col', className)}
        {...props}
      >
        {children}
      </motion.main>
    </>
  )
}
