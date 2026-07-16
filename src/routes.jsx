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
    description: 'The team, culture, and values behind TechDwar Technologies. Building enterprise software since 2018.',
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
    description: 'Enterprise-grade software products built to solve complex business challenges at scale.',
    showInNav: true,
  },
  {
    path: '/careers',
    component: Careers,
    title: 'Careers',
    description: 'Join TechDwar Technologies. We are hiring engineers, designers, and strategists who build what matters.',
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
