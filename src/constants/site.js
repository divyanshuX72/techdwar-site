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
  email: 'hello@techdwar.com',
  phone: '+1 (555) 000-0000',
  address: {
    street: '100 Enterprise Boulevard',
    city: 'San Francisco',
    state: 'CA',
    zip: '94105',
    country: 'United States',
  },
  founded: 2018,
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
