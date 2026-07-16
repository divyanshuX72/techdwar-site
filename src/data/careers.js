/**
 * TechDwar Technologies — Careers Data
 *
 * Open positions, culture information, and hiring data.
 */

export const culture = {
  headline: 'Build what matters.',
  description:
    'We are a team of engineers, designers, and strategists who believe great software is built by people who care deeply about their craft. We value clarity over complexity, impact over activity, and ownership over delegation.',
  workStyle: {
    type: 'Hybrid',
    description: 'Our team works from our Jhansi office three days a week, with flexibility to work remotely the rest of the time.',
  },
  perks: [
    { title: 'Health Insurance', description: 'Comprehensive medical coverage for you and your family.' },
    { title: 'Learning Budget', description: 'Annual budget for courses, conferences, and certifications.' },
    { title: 'Flexible Hours', description: 'Work when you are most productive. Core hours are 11 AM – 5 PM.' },
    { title: 'Equipment', description: 'MacBook Pro, monitor, and ergonomic setup provided on day one.' },
    { title: 'Paid Time Off', description: 'Generous leave policy with no cap on sick days.' },
    { title: 'Team Retreats', description: 'Annual offsite to recharge and connect as a team.' },
  ],
}

export const positions = [
  {
    id: 'senior-frontend-engineer',
    slug: 'senior-frontend-engineer',
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    location: 'Jhansi, India (Hybrid)',
    type: 'Full-time',
    experience: '4–7 years',
    description:
      'We are looking for a senior frontend engineer to lead the development of our product interfaces and client-facing web applications. You will own the component architecture, performance, and accessibility of everything our users interact with.',
    responsibilities: [
      'Build and maintain complex React applications with TypeScript',
      'Design and evolve our component library and design system',
      'Optimise application performance across devices and network conditions',
      'Mentor junior engineers through code review and pair programming',
      'Collaborate with design and product to translate requirements into clean interfaces',
      'Write comprehensive tests and documentation',
    ],
    requirements: [
      '4+ years of professional frontend development experience',
      'Deep expertise in React, TypeScript, and modern CSS',
      'Experience building and maintaining design systems',
      'Strong understanding of web accessibility (WCAG AA)',
      'Familiarity with state management, REST APIs, and GraphQL',
      'Portfolio demonstrating attention to craft and detail',
    ],
    niceToHave: [
      'Experience with Next.js or Vite',
      'Contributions to open-source projects',
      'Experience with animation libraries (Framer Motion, GSAP)',
    ],
    benefits: culture.perks.map((p) => p.title),
    seo: {
      title: 'Senior Frontend Engineer — TechDwar Careers',
      description: 'Join TechDwar as a Senior Frontend Engineer. Build enterprise-grade React applications with a team that values craft.',
    },
  },
  {
    id: 'backend-engineer',
    slug: 'backend-engineer',
    title: 'Backend Engineer',
    department: 'Engineering',
    location: 'Jhansi, India (Hybrid)',
    type: 'Full-time',
    experience: '2–5 years',
    description:
      'We are hiring a backend engineer to design, build, and maintain the APIs and services that power our products and client platforms. You will work with Node.js, PostgreSQL, and cloud infrastructure.',
    responsibilities: [
      'Design and implement RESTful and GraphQL APIs',
      'Build scalable backend services with Node.js and TypeScript',
      'Design database schemas and write efficient queries',
      'Implement authentication, authorisation, and security best practices',
      'Set up CI/CD pipelines and deployment automation',
      'Monitor application health and respond to incidents',
    ],
    requirements: [
      '2+ years of professional backend development experience',
      'Proficiency in Node.js with TypeScript',
      'Experience with PostgreSQL or MySQL',
      'Understanding of REST API design principles',
      'Familiarity with Docker and cloud services (AWS or GCP)',
      'Strong debugging and problem-solving skills',
    ],
    niceToHave: [
      'Experience with GraphQL',
      'Knowledge of message queues (Redis, RabbitMQ)',
      'Experience with Kubernetes or serverless architectures',
    ],
    benefits: culture.perks.map((p) => p.title),
    seo: {
      title: 'Backend Engineer — TechDwar Careers',
      description: 'Join TechDwar as a Backend Engineer. Build APIs and services with Node.js, PostgreSQL, and cloud infrastructure.',
    },
  },
  {
    id: 'product-designer',
    slug: 'product-designer',
    title: 'Product Designer',
    department: 'Design',
    location: 'Jhansi, India (Hybrid)',
    type: 'Full-time',
    experience: '3–6 years',
    description:
      'We are looking for a product designer who can own the end-to-end design process — from user research and wireframes to polished, developer-ready designs. You will work on both our internal products and client engagements.',
    responsibilities: [
      'Conduct user research, interviews, and usability testing',
      'Create wireframes, prototypes, and high-fidelity designs in Figma',
      'Contribute to and evolve the TechDwar design system',
      'Collaborate closely with engineers to ensure design integrity in production',
      'Present design decisions to stakeholders with clear rationale',
      'Document design patterns and guidelines',
    ],
    requirements: [
      '3+ years of professional product design experience',
      'Expert-level proficiency in Figma',
      'Portfolio demonstrating end-to-end product design work',
      'Strong understanding of responsive web and mobile design',
      'Experience with design systems and component-based thinking',
      'Excellent communication and presentation skills',
    ],
    niceToHave: [
      'Experience with motion design and micro-interactions',
      'Basic frontend development knowledge (HTML, CSS, React)',
      'Experience designing for enterprise or B2B products',
    ],
    benefits: culture.perks.map((p) => p.title),
    seo: {
      title: 'Product Designer — TechDwar Careers',
      description: 'Join TechDwar as a Product Designer. Own the design process from research to production-ready interfaces.',
    },
  },
]

/**
 * Get a position by slug.
 */
export function getPositionBySlug(slug) {
  return positions.find((p) => p.slug === slug) || null
}

/**
 * Get positions grouped by department.
 */
export function getPositionsByDepartment() {
  return positions.reduce((acc, pos) => {
    if (!acc[pos.department]) acc[pos.department] = []
    acc[pos.department].push(pos)
    return acc
  }, {})
}
