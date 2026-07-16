/**
 * TechDwar Technologies — Page SEO Metadata Registry
 *
 * Centralised SEO metadata for every public route.
 * Consumed by PageWrapper to set title, description, OG, and structured data.
 */

import { company } from './company'

const BASE_URL = company.website

export const PAGE_META = {
  home: {
    title: 'Home',
    description:
      'Enterprise software development, cloud solutions, and digital transformation. TechDwar Technologies builds software that powers business.',
    keywords: ['software development', 'enterprise software', 'digital transformation', 'TechDwar'],
    ogImage: `${BASE_URL}/og/home.jpg`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: company.name,
      url: BASE_URL,
      logo: `${BASE_URL}/logo.svg`,
      description: company.description,
      foundingDate: String(company.founded),
      address: {
        '@type': 'PostalAddress',
        addressLocality: company.offices[0].city,
        addressRegion: company.offices[0].state,
        postalCode: company.offices[0].zip,
        addressCountry: company.offices[0].country,
      },
      contactPoint: {
        '@type': 'ContactPoint',
        email: company.contact.general.email,
        telephone: company.contact.general.phone,
        contactType: 'customer service',
      },
      sameAs: company.social.map((s) => s.href),
    },
  },

  about: {
    title: 'About',
    description:
      'The team, culture, and values behind TechDwar Technologies. Building enterprise software with craft and commitment since 2018.',
    keywords: ['about TechDwar', 'software company India', 'engineering team', 'company culture'],
    ogImage: `${BASE_URL}/og/about.jpg`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About TechDwar Technologies',
      description: 'Learn about our team, mission, values, and journey.',
      url: `${BASE_URL}/about`,
    },
  },

  services: {
    title: 'Services',
    description:
      'Web applications, mobile development, enterprise software, cloud solutions, business automation, and digital transformation.',
    keywords: ['software services', 'web development', 'mobile development', 'cloud solutions', 'enterprise software'],
    ogImage: `${BASE_URL}/og/services.jpg`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      provider: {
        '@type': 'Organization',
        name: company.name,
      },
      serviceType: 'Software Development',
      description: 'Custom software development and digital transformation services.',
    },
  },

  products: {
    title: 'Products',
    description:
      'Enterprise-grade software products: DentalOne for dental clinics, PayNest Pro for payroll, and NyaySaathi for legal case management.',
    keywords: ['DentalOne', 'PayNest Pro', 'NyaySaathi', 'software products', 'SaaS'],
    ogImage: `${BASE_URL}/og/products.jpg`,
    structuredData: null,
  },

  careers: {
    title: 'Careers',
    description:
      'Join TechDwar Technologies. We are hiring engineers, designers, and strategists who build what matters.',
    keywords: ['TechDwar careers', 'software jobs India', 'engineering jobs', 'tech careers Jhansi'],
    ogImage: `${BASE_URL}/og/careers.jpg`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Careers at TechDwar Technologies',
      description: 'Open positions and culture at TechDwar.',
      url: `${BASE_URL}/careers`,
    },
  },

  blog: {
    title: 'Blog',
    description:
      'Engineering insights, product thinking, and technology perspectives from the TechDwar team.',
    keywords: ['tech blog', 'engineering blog', 'software development blog', 'TechDwar blog'],
    ogImage: `${BASE_URL}/og/blog.jpg`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'TechDwar Blog',
      description: 'Engineering insights and technology perspectives.',
      url: `${BASE_URL}/blog`,
    },
  },

  contact: {
    title: 'Contact',
    description:
      'Get in touch with TechDwar Technologies. Discuss your project, request a consultation, or ask us anything.',
    keywords: ['contact TechDwar', 'hire software developers', 'software consultation'],
    ogImage: `${BASE_URL}/og/contact.jpg`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact TechDwar Technologies',
      url: `${BASE_URL}/contact`,
    },
  },

  'privacy-policy': {
    title: 'Privacy Policy',
    description:
      'TechDwar Technologies privacy policy. How we collect, use, and protect your data.',
    keywords: [],
    ogImage: null,
    noIndex: true,
    structuredData: null,
  },

  'terms-and-conditions': {
    title: 'Terms & Conditions',
    description:
      'TechDwar Technologies terms of service and conditions of use.',
    keywords: [],
    ogImage: null,
    noIndex: true,
    structuredData: null,
  },

  'not-found': {
    title: 'Page Not Found',
    description: 'The page you are looking for does not exist.',
    keywords: [],
    ogImage: null,
    noIndex: true,
    structuredData: null,
  },
}

/**
 * Get metadata for a given page key.
 */
export function getPageMeta(pageKey) {
  return PAGE_META[pageKey] || PAGE_META['not-found']
}
