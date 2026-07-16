/**
 * TechDwar Technologies — Navigation data.
 */

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]

export const NAV_CTA = {
  label: 'Book Consultation',
  href: '/contact?type=consultation',
}

export const FOOTER_LINKS = {
  company: {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Team', href: '/about#team' },
      { label: 'Culture', href: '/about#culture' },
      { label: 'Press', href: '/press' },
    ],
  },
  services: {
    title: 'Services',
    links: [
      { label: 'Web Applications', href: '/services#web' },
      { label: 'Mobile Applications', href: '/services#mobile' },
      { label: 'Enterprise Software', href: '/services#enterprise' },
      { label: 'Cloud Solutions', href: '/services#cloud' },
      { label: 'Business Automation', href: '/services#automation' },
      { label: 'Digital Transformation', href: '/services#transformation' },
    ],
  },
  products: {
    title: 'Products',
    links: [
      { label: 'All Products', href: '/products' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Industries', href: '/industries' },
    ],
  },
  resources: {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Documentation', href: '/docs' },
      { label: 'Support', href: '/support' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
  },
}

export const FOOTER_COLUMNS = [
  FOOTER_LINKS.company,
  FOOTER_LINKS.services,
  FOOTER_LINKS.products,
  FOOTER_LINKS.resources,
  FOOTER_LINKS.legal,
]
