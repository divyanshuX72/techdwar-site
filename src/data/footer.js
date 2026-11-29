import { FOOTER_COLUMNS } from '@/constants/navigation'

export const footer = {
  description: 'Custom software, web and mobile applications.',
  office: 'Vasai East, Maharashtra, India',
  newsletter: {
    headline: 'Engineering updates',
    placeholder: 'Enter your email',
    buttonLabel: 'Subscribe',
  },
  columns: FOOTER_COLUMNS,
  copyright: '© {year} TechDwar Technologies.',
  bottomLinks: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-and-conditions' },
  ],
}
