export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const NAV_CTA = {
  label: 'Book a Consultation',
  href: '/contact?intent=consultation',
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
      { label: 'Custom Software', href: '/services#enterprise-software' },
      { label: 'Website Development', href: '/services#web-applications' },
      { label: 'Mobile Apps', href: '/services#mobile-development' },
      { label: 'Business Automation', href: '/services#business-automation' },
      { label: 'Digital Marketing', href: '/services#digital-marketing' },
      { label: 'Cloud Solutions', href: '/services#cloud-solutions' },
      { label: 'Digital Transformation', href: '/services#digital-transformation' },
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
