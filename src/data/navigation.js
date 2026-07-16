/**
 * TechDwar Technologies — Navigation Data (Enhanced)
 *
 * Re-exports structural navigation from constants and adds
 * content-level navigation helpers.
 */

export { NAV_LINKS, NAV_CTA, FOOTER_LINKS, FOOTER_COLUMNS } from '@/constants/navigation'

/**
 * Breadcrumb label overrides for slugs that need custom labels.
 */
export const breadcrumbLabels = {
  'privacy-policy': 'Privacy Policy',
  'terms-and-conditions': 'Terms & Conditions',
  'case-studies': 'Case Studies',
}

/**
 * Service page sub-navigation (prev/next).
 */
export const serviceNavigation = [
  { slug: 'web-applications', label: 'Web Applications' },
  { slug: 'mobile-development', label: 'Mobile Development' },
  { slug: 'enterprise-software', label: 'Enterprise Software' },
  { slug: 'cloud-solutions', label: 'Cloud Solutions' },
  { slug: 'business-automation', label: 'Business Automation' },
  { slug: 'digital-transformation', label: 'Digital Transformation' },
]

/**
 * Product page sub-navigation (prev/next).
 */
export const productNavigation = [
  { slug: 'dentalone', label: 'DentalOne' },
  { slug: 'paynest-pro', label: 'PayNest Pro' },
  { slug: 'nyaysaathi', label: 'NyaySaathi' },
]

/**
 * Get prev/next navigation for a given slug within a list.
 */
export function getPrevNext(navList, currentSlug) {
  const index = navList.findIndex((item) => item.slug === currentSlug)
  if (index === -1) return { prev: null, next: null }
  return {
    prev: index > 0 ? navList[index - 1] : null,
    next: index < navList.length - 1 ? navList[index + 1] : null,
  }
}
