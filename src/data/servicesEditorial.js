/**
 * TechDwar Technologies — Services Page Editorial Data
 *
 * Content and layout configuration for the five priority service panels
 * and two additional capabilities on the Services page.
 */

/**
 * The five priority services rendered as bordered, image-led editorial panels.
 * Slugs preserve the shared catalogue identifiers so Home links, anchors,
 * and enquiry pre-selections stay aligned.
 */
export const priorityServices = [
  {
    id: 'enterprise-software',
    slug: 'enterprise-software',
    anchorId: 'enterprise-software',
    name: 'Custom Software Development',
    headline: 'Your workflow. One smart system.',
    headlineLines: ['Your workflow.', 'One smart system.'],
    copy: 'Bring your team, tasks and approvals together.',
    capabilities: [
      'Internal operations portals',
      'Role-based approvals',
      'Reporting dashboards',
    ],
    action: { label: 'Discuss custom software', service: 'enterprise-software' },
    image: {
      src: '/images/editorial/home-offerings.webp',
      width: 1280,
      height: 720,
      alt: 'A laptop and smartphone displaying an operations workspace on a dark desk with muted brass details.',
    },
    layout: 'image-right',
    signature: true,
  },
  {
    id: 'web-applications',
    slug: 'web-applications',
    anchorId: 'web-applications',
    name: 'Website Development',
    headline: 'Make your first impression count.',
    headlineLines: ['Make your first', 'impression count.'],
    copy: 'A website that helps visitors discover, connect and enquire.',
    capabilities: [
      'Business websites',
      'Service catalogues',
      'Enquiry and booking flows',
    ],
    action: { label: 'Discuss a website', service: 'web-applications' },
    image: {
      src: '/images/editorial/service-website.webp',
      width: 1200,
      height: 800,
      alt: 'Architecture studio website concept with a sunlit courtyard and the headline Quiet Architecture.',
      caption: 'Website concept · Architecture studio',
    },
    layout: 'image-left',
  },
  {
    id: 'mobile-development',
    slug: 'mobile-development',
    anchorId: 'mobile-development',
    name: 'Mobile App Development',
    headline: 'Your work, ready to move.',
    headlineLines: ['Your work,', 'ready to move.'],
    copy: 'Keep updates, photos and job status close at hand.',
    capabilities: [
      'Field reporting',
      'Customer apps',
      'Mobile forms and status updates',
    ],
    action: { label: 'Discuss a mobile app', service: 'mobile-development' },
    image: {
      src: '/images/editorial/service-mobile.webp',
      width: 1200,
      height: 800,
      alt: 'A technician views a pump inspection checklist and job status on a smartphone.',
    },
    layout: 'image-right',
  },
  {
    id: 'business-automation',
    slug: 'business-automation',
    anchorId: 'business-automation',
    name: 'Business Automation',
    headline: 'Less busywork. More momentum.',
    headlineLines: ['Less busywork.', 'More momentum.'],
    copy: 'Connect your tools and move work forward automatically.',
    capabilities: [
      'Approval routing',
      'System integrations',
      'Scheduled reports',
    ],
    action: { label: 'Discuss automation', service: 'business-automation' },
    image: {
      src: '/images/editorial/automation-approval.webp',
      width: 1200,
      height: 800,
      alt: 'An approved purchase request on a tablet and its matching approval notification on a phone.',
    },
    layout: 'image-left',
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    anchorId: 'digital-marketing',
    name: 'Digital Marketing',
    headline: 'Turn attention into action.',
    headlineLines: ['Turn attention', 'into action.'],
    copy: 'Connect campaigns to focused pages and track enquiries.',
    capabilities: [
      'Campaign landing pages',
      'Conversion tracking',
      'Campaign reporting',
    ],
    action: { label: 'Discuss digital marketing', service: 'digital-marketing' },
    image: {
      src: '/images/editorial/service-marketing.webp',
      width: 1200,
      height: 800,
      alt: 'A laptop displays three social ads beside the orange running shoe featured in the campaign.',
    },
    layout: 'image-right',
  },
]

/**
 * Additional capabilities — remaining active catalogue services
 * presented in a compact secondary section.
 */
export const additionalCapabilities = [
  {
    id: 'cloud-solutions',
    name: 'Cloud Solutions',
    summary: 'Reliable cloud infrastructure, migration and hosting.',
    service: 'cloud-solutions',
  },
  {
    id: 'digital-transformation',
    name: 'Digital Transformation',
    summary: 'Bring disconnected tools and manual workflows together.',
    service: 'digital-transformation',
  },
]
