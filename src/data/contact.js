/**
 * TechDwar Technologies — Contact Page Data
 *
 * Contact methods, form configuration, and office details.
 */

import { company } from './company'

export const contact = {
  // ─── Page Content ──────────────────────────────────────────
  headline: 'Let\u2019s discuss your project.',
  description:
    'Whether you have a detailed specification or just an idea, we are happy to listen. Reach out and we will respond within 24 hours.',

  // ─── Contact Methods ───────────────────────────────────────
  methods: [
    {
      label: 'General Inquiries',
      email: company.contact.general.email,
      phone: company.contact.general.phone,
      icon: 'Mail',
    },
    {
      label: 'Sales & Partnerships',
      email: company.contact.sales.email,
      phone: company.contact.sales.phone,
      icon: 'Briefcase',
    },
    {
      label: 'Careers',
      email: company.contact.careers.email,
      phone: null,
      icon: 'Users',
    },
    {
      label: 'Technical Support',
      email: company.contact.support.email,
      phone: null,
      icon: 'Headphones',
    },
  ],

  // ─── Office ────────────────────────────────────────────────
  office: company.offices[0],
  businessHours: company.businessHours,

  // ─── Form Configuration ────────────────────────────────────
  form: {
    subjects: [
      'General Inquiry',
      'Project Discussion',
      'Partnership Opportunity',
      'Product Demo Request',
      'Technical Support',
      'Career Inquiry',
      'Other',
    ],
    departments: [
      { value: 'general', label: 'General' },
      { value: 'sales', label: 'Sales' },
      { value: 'support', label: 'Support' },
      { value: 'careers', label: 'Careers' },
    ],
  },
}
