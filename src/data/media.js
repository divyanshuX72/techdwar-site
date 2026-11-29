/**
 * TechDwar Technologies — Media Registry
 *
 * Centralised media path management.
 * All images, icons, and assets are referenced through this module
 * to enable easy migration to a CDN or CMS in the future.
 */

const MEDIA_BASE = '/images'

export const homepagePhoto = {
  monogram: {
    src: '/brand/td-monogram-1280.jpg',
    srcSet: '/brand/td-monogram-640.jpg 640w, /brand/td-monogram-1280.jpg 1280w',
    width: 1280,
    height: 960,
    alt: 'TechDwar’s TD monogram in ivory and brushed brass.',
  },
  // Pexels: ThisIsEngineering 3861958, picjumbo.com 196646, Kevin Ku 577585.
  engineering: { src: '/images/editorial/engineering-desk.webp', alt: 'An engineer reviews code at a dual-monitor workstation.' },
  process: { src: '/images/editorial/design-review.webp', alt: 'A blue pen and phone beside hand-drawn interface wireframes.' },
  detail: { src: '/images/editorial/delivery-detail.webp', alt: 'Lines of code seen through a pair of glasses in front of a monitor.' },
}

// Editorial photographs of the work each product supports, sourced from Pexels.
// Photo IDs: Cedric Fauntleroy 4270093 and 4269204, Lukas 590016, Pixabay 159711.
export const productPhotography = {
  dentalone: {
    src: '/images/editorial/clinical.webp',
    width: 960,
    height: 640,
    alt: 'Clinic photograph of a dental clinician reviewing a radiograph on a tablet with a patient.',
  },
  mailstorm: {
    src: '/images/editorial/mailstorm-campaign.webp',
    width: 1200,
    height: 800,
    alt: 'Illustration of a designer preparing a botanical email newsletter with a scheduling calendar open on a laptop.',
  },
  'paynest-pro': {
    src: '/images/editorial/finance.webp',
    width: 960,
    height: 636,
    alt: 'Editorial desk photograph showing printed payroll charts and summary sheets beside a laptop.',
  },
}

export const consultationPhoto = {
  src: '/images/editorial/consultation.webp',
  alt: 'A dentist discusses a dental image with a patient.',
}

export const contactPhoto = {
  src: '/images/editorial/contact-discussion.jpg',
  width: 1280,
  height: 714,
  alt: 'Two colleagues seated at a wooden table beside a window, one drawing a connection on a paper workflow sketch with a pencil while the other turns a laptop toward the discussion.',
}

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
export const wavelengthEnterprise = {
  name: 'Wavelength Enterprises',
  src: '/images/editorial/wavelength-logo.png',
}

export const apnaDental = {
  name: 'Apna Dental Clinic',
  src: '/images/editorial/apna-dental-logo.webp',
  website: 'https://apnadental.netlify.app/',
  source: 'https://github.com/divyanshuX72/apna-dental-care',
}

export const eagleCoy = {
  name: 'Eagle Coy Adventures',
  src: '/images/editorial/eagle-coy-logo.svg',
  website: 'https://eaglecoyadventures.com/',
}

export const clientLogos = [
  wavelengthEnterprise,
  apnaDental,
  eagleCoy,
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
