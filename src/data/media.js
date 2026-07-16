/**
 * TechDwar Technologies — Media Registry
 *
 * Centralised media path management.
 * All images, icons, and assets are referenced through this module
 * to enable easy migration to a CDN or CMS in the future.
 */

const MEDIA_BASE = '/images'

/**
 * Media directory structure.
 * All paths are relative to /public/images/.
 */
export const mediaPaths = {
  team: `${MEDIA_BASE}/team`,
  products: `${MEDIA_BASE}/products`,
  services: `${MEDIA_BASE}/services`,
  blog: `${MEDIA_BASE}/blog`,
  caseStudies: `${MEDIA_BASE}/case-studies`,
  logos: `${MEDIA_BASE}/logos`,
  icons: `${MEDIA_BASE}/icons`,
  og: `${MEDIA_BASE}/og`,
  general: `${MEDIA_BASE}/general`,
}

/**
 * Fallback/placeholder images.
 */
export const placeholders = {
  avatar: `${MEDIA_BASE}/placeholders/avatar.svg`,
  cover: `${MEDIA_BASE}/placeholders/cover.svg`,
  product: `${MEDIA_BASE}/placeholders/product.svg`,
  logo: `${MEDIA_BASE}/placeholders/logo.svg`,
}

/**
 * Client/partner logos for LogoCloud section.
 */
export const clientLogos = [
  { name: 'Client 1', src: `${MEDIA_BASE}/logos/client-1.svg`, alt: 'Client 1 logo' },
  { name: 'Client 2', src: `${MEDIA_BASE}/logos/client-2.svg`, alt: 'Client 2 logo' },
  { name: 'Client 3', src: `${MEDIA_BASE}/logos/client-3.svg`, alt: 'Client 3 logo' },
  { name: 'Client 4', src: `${MEDIA_BASE}/logos/client-4.svg`, alt: 'Client 4 logo' },
  { name: 'Client 5', src: `${MEDIA_BASE}/logos/client-5.svg`, alt: 'Client 5 logo' },
  { name: 'Client 6', src: `${MEDIA_BASE}/logos/client-6.svg`, alt: 'Client 6 logo' },
]

/**
 * Get the full path for a media asset.
 *
 * @param {'team'|'products'|'services'|'blog'|'caseStudies'|'logos'|'icons'|'og'|'general'} category
 * @param {string} filename
 * @returns {string}
 */
export function getMediaPath(category, filename) {
  const base = mediaPaths[category]
  if (!base) {
    console.warn(`[Media] Unknown category: ${category}`)
    return `${MEDIA_BASE}/${filename}`
  }
  return `${base}/${filename}`
}

/**
 * Get placeholder image for a given type.
 *
 * @param {'avatar'|'cover'|'product'|'logo'} type
 * @returns {string}
 */
export function getPlaceholder(type) {
  return placeholders[type] || placeholders.cover
}
