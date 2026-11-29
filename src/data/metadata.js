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
      'Meet the founders of TechDwar Technologies, a micro enterprise in Vasai East building custom software, websites, mobile apps and business automation.',
    keywords: ['TechDwar Technologies', 'custom software development', 'business automation', 'Vasai East'],
    ogImage: `${BASE_URL}/brand/techdwar-bright.png`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About TechDwar Technologies',
      description: 'Meet the founders and explore the April 2026 registration milestones of TechDwar Technologies.',
      url: `${BASE_URL}/about`,
    },
  },

  services: {
    title: 'Services',
    description:
      'Custom software development, website development, mobile apps, business automation, digital marketing, cloud solutions and digital transformation.',
    keywords: ['custom software development', 'website development', 'mobile app development', 'business automation', 'digital marketing'],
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
      'Live software products from TechDwar: DentalOne for dental clinics, MailStorm for email campaigns, and PayNest Pro for HR and payroll teams.',
    keywords: ['DentalOne', 'MailStorm', 'PayNest Pro', 'software products'],
    ogImage: `${BASE_URL}/og/products.jpg`,
    structuredData: null,
  },

  careers: {
    title: 'Careers',
    description:
      'Interested in working with TechDwar Technologies? Get in touch with our team.',
    keywords: ['TechDwar careers', 'software development', 'Vasai'],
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
