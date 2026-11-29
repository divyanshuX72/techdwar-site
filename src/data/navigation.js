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
  { slug: 'enterprise-software', label: 'Custom Software Development' },
  { slug: 'web-applications', label: 'Website Development' },
  { slug: 'mobile-development', label: 'Mobile App Development' },
  { slug: 'business-automation', label: 'Business Automation' },
  { slug: 'digital-marketing', label: 'Digital Marketing' },
  { slug: 'cloud-solutions', label: 'Cloud Solutions' },
  { slug: 'digital-transformation', label: 'Digital Transformation' },
]

/**
 * Product page sub-navigation (prev/next).
 */
export const productNavigation = [
  { slug: 'dentalone', label: 'DentalOne' },
  { slug: 'mailstorm', label: 'MailStorm' },
  { slug: 'paynest-pro', label: 'PayNest Pro' },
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
