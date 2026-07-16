/**
 * TechDwar Technologies — Case Studies
 *
 * Client project showcases with structured data.
 */

export const caseStudies = [
  {
    id: 'clinic-chain-digitisation',
    slug: 'clinic-chain-digitisation',
    client: 'A Regional Dental Clinic Chain',
    industry: 'Healthcare',
    challenge:
      'A chain of 12 dental clinics was managing patient records on paper, scheduling appointments via phone, and reconciling billing across locations using spreadsheets. This resulted in double bookings, lost patient histories, and month-end billing taking over a week.',
    solution:
      'We implemented a customised version of DentalOne across all 12 locations with centralised patient records, unified scheduling, and automated billing. The system was rolled out in three phases over 16 weeks, with parallel operation during the transition.',
    technology: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Redis'],
    timeline: '16 weeks',
    results: [
      'Patient record retrieval time reduced from 15 minutes to 5 seconds',
      'No-show rate decreased by 38% with automated reminders',
      'Month-end billing reconciliation reduced from 5 days to 4 hours',
      'Zero data loss during migration of 45,000+ patient records',
    ],
    gallery: [],
    metrics: [
      { label: 'Locations', value: 12 },
      { label: 'Records Migrated', value: 45000, suffix: '+' },
      { label: 'Time Saved Monthly', value: 120, suffix: ' hrs' },
      { label: 'Uptime', value: 99.9, suffix: '%' },
    ],
    testimonial: {
      quote: 'TechDwar did not just build us software. They understood our workflow, trained our staff, and stayed with us until every location was running smoothly.',
      authorName: 'Dr. Arun Gupta',
      authorRole: 'Managing Director',
      company: 'Regional Dental Clinic Chain',
    },
    seo: {
      title: 'Dental Clinic Digitisation — TechDwar Case Study',
      description: 'How TechDwar digitised a 12-location dental clinic chain, reducing billing reconciliation from 5 days to 4 hours.',
    },
  },
  {
    id: 'logistics-automation',
    slug: 'logistics-automation',
    client: 'A Mid-Size Logistics Company',
    industry: 'Logistics & Supply Chain',
    challenge:
      'A logistics company with 200+ daily shipments was tracking orders through email, phone calls, and a legacy desktop application. Dispatchers had no real-time visibility, and customers called for status updates because there was no self-service tracking.',
    solution:
      'We built a real-time order management system with GPS-integrated fleet tracking, automated status updates, and a customer portal. The system integrates with the client\'s existing accounting software via REST APIs.',
    technology: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Google Maps API', 'AWS'],
    timeline: '12 weeks',
    results: [
      'Customer support calls reduced by 65% with self-service tracking',
      'Dispatch efficiency improved by 40% with route optimisation',
      'Real-time visibility across 200+ daily shipments',
      'Integration with legacy accounting system preserved existing workflows',
    ],
    gallery: [],
    metrics: [
      { label: 'Daily Shipments', value: 200, suffix: '+' },
      { label: 'Support Calls Reduced', value: 65, suffix: '%' },
      { label: 'Dispatch Efficiency', value: 40, suffix: '% faster' },
      { label: 'Delivery Time', value: 12, suffix: ' weeks' },
    ],
    testimonial: {
      quote: 'Our dispatchers now have a real-time view of every shipment. Our customers can track their own orders. The impact on our operations has been transformational.',
      authorName: 'Suresh Rao',
      authorRole: 'Operations Head',
      company: 'Mid-Size Logistics Company',
    },
    seo: {
      title: 'Logistics Automation — TechDwar Case Study',
      description: 'How TechDwar built a real-time logistics management system that reduced support calls by 65% and improved dispatch efficiency by 40%.',
    },
  },
  {
    id: 'education-platform',
    slug: 'education-platform',
    client: 'An Education Technology Startup',
    industry: 'Education',
    challenge:
      'An EdTech company needed to scale their platform from 500 to 50,000 concurrent learners. The existing monolithic application could not handle the load, and the codebase had become unmaintainable after two years of rapid feature development.',
    solution:
      'We re-architected the platform into a microservices architecture with independent scaling for video streaming, assessment, and user management. We migrated the database to a sharded PostgreSQL setup and implemented CDN-based content delivery.',
    technology: ['React', 'Node.js', 'PostgreSQL', 'Kubernetes', 'AWS CloudFront', 'Docker'],
    timeline: '20 weeks',
    results: [
      'Platform scaled from 500 to 50,000 concurrent users',
      'Video streaming latency reduced by 70% with CDN integration',
      'Deployment time reduced from 4 hours to 12 minutes',
      'Zero downtime during complete architecture migration',
    ],
    gallery: [],
    metrics: [
      { label: 'Concurrent Users', value: 50000, suffix: '' },
      { label: 'Latency Reduction', value: 70, suffix: '%' },
      { label: 'Deploy Time', value: 12, suffix: ' min' },
      { label: 'Downtime', value: 0, suffix: '' },
    ],
    testimonial: {
      quote: 'TechDwar took our struggling platform and turned it into infrastructure we can confidently grow on. The migration was seamless — our users did not notice a thing.',
      authorName: 'Meera Krishnan',
      authorRole: 'CTO',
      company: 'EdTech Startup',
    },
    seo: {
      title: 'EdTech Platform Scaling — TechDwar Case Study',
      description: 'How TechDwar re-architected an education platform to scale from 500 to 50,000 concurrent users with zero downtime.',
    },
  },
]

/**
 * Get a case study by slug.
 */
export function getCaseStudyBySlug(slug) {
  return caseStudies.find((c) => c.slug === slug) || null
}
