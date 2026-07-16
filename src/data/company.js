/**
 * TechDwar Technologies — Company Data
 *
 * Enterprise company schema. Single source of truth for all
 * company-level information consumed across pages and sections.
 */

import { SOCIAL_LINKS } from '@/constants/social'

export const company = {
  // ─── Identity ───────────────────────────────────────────────
  name: 'TechDwar Technologies',
  shortName: 'TechDwar',
  tagline: 'Engineering Digital Excellence',
  description:
    'Enterprise software development, cloud solutions, and digital transformation for businesses that demand precision and scale.',

  // ─── Brand Statement ───────────────────────────────────────
  mission:
    'To engineer software that solves real business problems with precision, reliability, and lasting impact.',
  vision:
    'To be the technology partner of choice for enterprises building their digital future — trusted for craft, clarity, and commitment.',

  // ─── Company Details ───────────────────────────────────────
  founded: 2018,
  industry: 'Software Development & Digital Transformation',
  employees: '50–100',
  website: 'https://techdwar.com',

  // ─── Contact ───────────────────────────────────────────────
  contact: {
    general: {
      email: 'hello@techdwar.com',
      phone: '+91 98765 43210',
    },
    sales: {
      email: 'sales@techdwar.com',
      phone: '+91 98765 43211',
    },
    careers: {
      email: 'careers@techdwar.com',
    },
    support: {
      email: 'support@techdwar.com',
    },
    press: {
      email: 'press@techdwar.com',
    },
  },

  // ─── Office ────────────────────────────────────────────────
  offices: [
    {
      id: 'hq',
      label: 'Headquarters',
      address: 'Jhansi, Uttar Pradesh, India',
      street: 'Civil Lines',
      city: 'Jhansi',
      state: 'Uttar Pradesh',
      zip: '284001',
      country: 'India',
      timezone: 'Asia/Kolkata',
      isPrimary: true,
    },
  ],

  // ─── Business Hours ────────────────────────────────────────
  businessHours: {
    days: 'Monday – Friday',
    hours: '10:00 AM – 7:00 PM IST',
    timezone: 'Asia/Kolkata (IST)',
    note: 'We respond to inquiries within 24 hours.',
  },

  // ─── Legal ─────────────────────────────────────────────────
  legal: {
    entityName: 'TechDwar Technologies Private Limited',
    registrationType: 'Private Limited Company',
    registrationCountry: 'India',
    gst: null, // Add when available
    cin: null, // Add when available
  },

  // ─── Social ────────────────────────────────────────────────
  social: SOCIAL_LINKS,
}
