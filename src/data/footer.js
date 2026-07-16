/**
 * TechDwar Technologies — Footer Data
 *
 * Content specific to the footer that extends navigation constants.
 */

import { FOOTER_COLUMNS } from '@/constants/navigation'

export const footer = {
  // ─── Newsletter ────────────────────────────────────────────
  newsletter: {
    headline: 'Stay informed.',
    description:
      'Engineering insights, product updates, and company news. No spam. Unsubscribe anytime.',
    placeholder: 'Enter your email',
    buttonLabel: 'Subscribe',
    successMessage: 'Thank you. You\u2019ll hear from us soon.',
  },

  // ─── Link Columns ─────────────────────────────────────────
  columns: FOOTER_COLUMNS,

  // ─── Bottom Bar ────────────────────────────────────────────
  copyright: '\u00A9 {year} TechDwar Technologies. All rights reserved.',
  bottomLinks: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-and-conditions' },
  ],
}
