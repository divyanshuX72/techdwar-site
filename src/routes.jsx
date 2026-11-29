import { lazy } from 'react'

/**
 * TechDwar Technologies — Centralized Route Configuration
 *
 * Single source of truth for all public routes.
 * Consumed by App.jsx (routing), Breadcrumb (labels), and future sitemap generation.
 *
 * Every route uses React.lazy() for automatic code-splitting.
 */

const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const Services = lazy(() => import('@/pages/Services'))
const Products = lazy(() => import('@/pages/Products'))
const Careers = lazy(() => import('@/pages/Careers'))
const Blog = lazy(() => import('@/pages/Blog'))
const Contact = lazy(() => import('@/pages/Contact'))
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'))
const TermsAndConditions = lazy(() => import('@/pages/TermsAndConditions'))
const NotFound = lazy(() => import('@/pages/NotFound'))

/**
 * Route configuration array.
 *
 * @property {string} path — URL path
 * @property {React.LazyExoticComponent} component — Lazy-loaded page component
 * @property {string} title — Page title for SEO and breadcrumbs
 * @property {string} description — Meta description
 * @property {boolean} noIndex — Exclude from search engines (legal/utility pages)
 * @property {boolean} showInNav — Whether to include in main navigation
 */
export const routes = [
  {
    path: '/',
    component: Home,
    title: 'Home',
    description: 'Enterprise software development, cloud solutions, and digital transformation for businesses that demand precision and scale.',
    showInNav: true,
  },
  {
    path: '/about',
    component: About,
    title: 'About',
    description: 'Meet the founders of TechDwar Technologies and learn how the software company began in Vasai East in April 2026.',
    showInNav: true,
  },
  {
    path: '/services',
    component: Services,
    title: 'Services',
    description: 'Web applications, mobile development, enterprise software, cloud solutions, and business automation.',
    showInNav: true,
  },
  {
    path: '/products',
    component: Products,
    title: 'Products',
    description: 'Live software products from TechDwar: DentalOne for dental clinics, MailStorm for email campaigns, and PayNest Pro for HR and payroll teams.',
    showInNav: true,
  },
  { path: '/products/dentalone', redirectTo: '/products#dentalone', noIndex: true },
  { path: '/products/mailstorm', redirectTo: '/products#mailstorm', noIndex: true },
  { path: '/products/paynest-pro', redirectTo: '/products#paynest-pro', noIndex: true },
  { path: '/products/nyaysaathi', redirectTo: '/products', noIndex: true },
  { path: '/products/nyay-saathi', redirectTo: '/products', noIndex: true },
  { path: '/nyaysaathi', redirectTo: '/products', noIndex: true },
  { path: '/nyay-saathi', redirectTo: '/products', noIndex: true },
  {
    path: '/careers',
    component: Careers,
    title: 'Careers',
    description: 'Interested in working with TechDwar Technologies? Get in touch with our team.',
    showInNav: true,
  },
  {
    path: '/blog',
    component: Blog,
    title: 'Blog',
    description: 'Engineering insights, product thinking, and technology perspectives from the TechDwar team.',
    showInNav: false,
  },
  {
    path: '/contact',
    component: Contact,
    title: 'Contact',
    description: 'Get in touch with TechDwar Technologies. Let us discuss how we can help your business.',
    showInNav: true,
  },
  {
    path: '/privacy-policy',
    component: PrivacyPolicy,
    title: 'Privacy Policy',
    description: 'TechDwar Technologies privacy policy. How we collect, use, and protect your data.',
    noIndex: true,
  },
  {
    path: '/terms-and-conditions',
    component: TermsAndConditions,
    title: 'Terms & Conditions',
    description: 'TechDwar Technologies terms of service and conditions of use.',
    noIndex: true,
  },
  {
    path: '*',
    component: NotFound,
    title: 'Page Not Found',
    description: 'The page you are looking for does not exist.',
    noIndex: true,
  },
]

/**
 * Get route config by path.
 */
export function getRouteByPath(path) {
  return routes.find((r) => r.path === path) || null
}

/**
 * Get breadcrumb label for a given path segment.
 */
export function getBreadcrumbLabel(segment) {
  const route = routes.find((r) => r.path === `/${segment}`)
  return route?.title || segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ')
}
