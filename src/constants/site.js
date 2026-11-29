/**
 * TechDwar Technologies — Site metadata & company information.
 */

export const SITE = {
  name: 'TechDwar Technologies',
  shortName: 'TechDwar',
  tagline: 'Engineering Digital Excellence',
  description:
    'Enterprise software development, cloud solutions, and digital transformation for businesses that demand precision and scale.',
  url: 'https://techdwar.com',
  email: 'info@techdwar.com',
  phone: '+91 84838 07255',
  address: {
    city: 'Vasai East',
    state: 'Maharashtra',
    country: 'India',
  },
  founded: 2026,
}

export const SEO_DEFAULTS = {
  titleTemplate: '%s — TechDwar Technologies',
  defaultTitle: 'TechDwar Technologies — Engineering Digital Excellence',
  description: SITE.description,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE.name,
  },
}
