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
  founded: 2026,
  industry: 'Software Development & Digital Transformation',
  employees: '50–100',
  website: 'https://techdwar.com',

  // ─── Contact ───────────────────────────────────────────────
  contact: {
    general: {
      email: 'info@techdwar.com',
      phone: '+91 84838 07255',
      whatsapp: '+91 93731 54925',
      mapUrl: 'https://maps.app.goo.gl/Ze4JzR4rWZKA8h436',
      mapEmbedUrl: 'https://maps.google.com/maps?cid=14694122993424975105&output=embed',
      rating: '5.0',
    },
    sales: {
      email: 'info@techdwar.com',
      phone: '+91 84838 07255',
    },
    careers: {
      email: 'info@techdwar.com',
    },
    support: {
      email: 'info@techdwar.com',
    },
    press: {
      email: 'info@techdwar.com',
    },
  },

  // ─── Office ────────────────────────────────────────────────
  offices: [
    {
      id: 'hq',
      label: 'Office',
      address: 'Vasai East, Maharashtra, India',
      city: 'Vasai East',
      state: 'Maharashtra',
      country: 'India',
      timezone: 'Asia/Kolkata',
      mapUrl: 'https://maps.app.goo.gl/Ze4JzR4rWZKA8h436',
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
    entityName: 'TechDwar',
    registrationCountry: 'India',
    gst: null, // Add when available
    cin: null, // Add when available
  },

  // ─── Social ────────────────────────────────────────────────
  social: SOCIAL_LINKS,
}
