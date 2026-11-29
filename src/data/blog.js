/**
 * TechDwar Technologies — Blog Data
 *
 * Structured blog article entries.
 * Content is stored as structured text (not JSX).
 * Cover images reference the editorial image collection.
 */

export const blogCategories = ['Engineering', 'Product', 'Culture', 'Industry']

export const blog = [
  {
    id: 'starting-a-software-project',
    slug: 'starting-a-software-project',
    title: 'Starting a Software Project: Where to Begin',
    category: 'Product',
    date: '2026-04-06',
    readingTime: '5 min read',
    coverImage: '/images/editorial/delivery-workshop.jpg',
    summary: 'Start with the people, the workflow and the problem you want to solve.',
    content: 'Before choosing features or technology, describe who will use the software and how their work happens today. Identify the steps that cause delays, agree on the most important outcome, and use those details to plan a practical first version.',
    tags: ['Planning', 'Product Strategy', 'Workflow', 'MVP'],
    featured: false,
  },
  {
    id: 'why-we-chose-react-for-enterprise',
    slug: 'why-we-chose-react-for-enterprise',
    title: 'Building Business Applications with React',
    category: 'Engineering',
    author: {
      name: 'Priya Mehta',
      role: 'CTO',
      avatar: '/images/team/priya-mehta.jpg',
    },
    date: '2026-07-15',
    readingTime: '8 min read',
    coverImage: '/images/editorial/engineering-desk.webp',
    summary:
      'After evaluating Angular, Vue, and Svelte for our enterprise projects, we standardised on React. Here is our reasoning — and what we would do differently today.',
    content:
      'React is not the only good frontend framework. But for enterprise applications with complex state, large teams, and long maintenance horizons, it offers the right balance of flexibility, ecosystem maturity, and hiring availability. This article details our evaluation criteria and decision framework.',
    tags: ['React', 'Enterprise', 'Architecture', 'Frontend'],
    featured: true,
    seo: {
      title: 'Why We Chose React for Enterprise Applications — TechDwar Blog',
      description: 'Our evaluation framework for choosing React over Angular, Vue, and Svelte for enterprise software development.',
    },
  },
  {
    id: 'designing-for-trust',
    slug: 'designing-for-trust',
    title: 'Designing for Trust: What Enterprise Users Actually Need',
    category: 'Product',
    author: {
      name: 'Ankit Verma',
      role: 'Head of Design',
      avatar: '/images/team/ankit-verma.jpg',
    },
    date: '2026-06-28',
    readingTime: '6 min read',
    coverImage: '/images/editorial/design-review.webp',
    summary:
      'Enterprise users do not want delight. They want confidence. Here is how we design interfaces that earn trust through clarity, consistency, and predictability.',
    content:
      'Consumer product design celebrates surprise, novelty, and emotional engagement. Enterprise design is different. When your software handles payroll, patient records, or legal cases, users need to trust that every action will produce the expected result. This article explores the design principles that build that trust.',
    tags: ['Design', 'UX', 'Enterprise', 'Trust'],
    featured: true,
    seo: {
      title: 'Designing for Trust: What Enterprise Users Need — TechDwar Blog',
      description: 'How to design enterprise interfaces that earn user trust through clarity, consistency, and predictability.',
    },
  },
  {
    id: 'from-spreadsheets-to-software',
    slug: 'from-spreadsheets-to-software',
    title: 'From Spreadsheets to Software: When to Build Custom Tools',
    category: 'Industry',
    author: {
      name: 'Rahul Sharma',
      role: 'CEO',
      avatar: '/images/team/rahul-sharma.jpg',
    },
    date: '2026-06-10',
    readingTime: '5 min read',
    coverImage: '/images/editorial/finance.webp',
    summary:
      'Every growing business reaches a point where spreadsheets become a liability. Here is how to recognise when that moment has arrived and what to do about it.',
    content:
      'Spreadsheets are the most successful software application ever built. They are also the most dangerous foundation for a growing business. When your team starts building multi-tab spreadsheets with macros, VLOOKUP chains, and manual data entry from three different sources, it is time to consider custom software.',
    tags: ['Business', 'Digital Transformation', 'Strategy'],
    featured: false,
    seo: {
      title: 'From Spreadsheets to Software — TechDwar Blog',
      description: 'How to recognise when spreadsheets are holding your business back and what custom software can do instead.',
    },
  },
  {
    id: 'building-remote-engineering-culture',
    slug: 'building-remote-engineering-culture',
    title: 'Building a Thoughtful Remote Work Culture',
    category: 'Culture',
    author: {
      name: 'Deepak Kumar',
      role: 'Head of Engineering',
      avatar: '/images/team/deepak-kumar.jpg',
    },
    date: '2026-05-22',
    readingTime: '7 min read',
    coverImage: '/images/editorial/contact-discussion.jpg',
    summary:
      'How we built an engineering team that delivers enterprise-quality work from a Tier 2 city — and why location stopped mattering years ago.',
    content:
      'When we started TechDwar in Jhansi, people questioned whether we could attract top talent and deliver enterprise-grade work from a Tier 2 city. Seven years later, we have proven that engineering excellence is about culture, process, and standards — not geography.',
    tags: ['Culture', 'Remote Work', 'Engineering', 'India'],
    featured: false,
    seo: {
      title: 'Building Remote Engineering Culture in India — TechDwar Blog',
      description: 'How TechDwar built an enterprise-quality engineering team from a Tier 2 city in India.',
    },
  },
  {
    id: 'api-design-principles',
    slug: 'api-design-principles',
    title: 'Practical Principles for API Design',
    category: 'Engineering',
    author: {
      name: 'Vikram Patel',
      role: 'Senior Software Engineer',
      avatar: '/images/team/vikram-patel.jpg',
    },
    date: '2026-05-08',
    readingTime: '10 min read',
    coverImage: '/images/editorial/delivery-detail.webp',
    summary:
      'Our API design standards cover naming, versioning, error handling, pagination, and documentation. These are the rules every TechDwar engineer follows.',
    content:
      'A well-designed API is a contract. It tells the consumer exactly what to expect, handles failures gracefully, and remains stable across versions. After building over 100 APIs for enterprise clients, we have codified our approach into a set of principles that every engineer on our team follows.',
    tags: ['API', 'Backend', 'Best Practices', 'Engineering'],
    featured: false,
    seo: {
      title: 'API Design Principles — TechDwar Blog',
      description: 'Enterprise API design standards covering naming, versioning, error handling, pagination, and documentation.',
    },
  },
  {
    id: 'dental-software-market',
    slug: 'dental-software-market',
    title: 'Making Everyday Work Easier for Dental Clinics',
    category: 'Product',
    author: {
      name: 'Rahul Sharma',
      role: 'CEO',
      avatar: '/images/team/rahul-sharma.jpg',
    },
    date: '2026-04-20',
    readingTime: '6 min read',
    coverImage: '/images/editorial/clinical.webp',
    summary:
      'The dental software market in India is fragmented, overpriced, and underserving small clinics. Here is how DentalOne aims to change that.',
    content:
      'Most dental practice management software is designed for large hospital chains and priced accordingly. Solo practitioners and small clinics — which make up 85% of the Indian dental market — are left with paper records or generic tools that do not understand dental workflows.',
    tags: ['DentalOne', 'Product', 'Healthcare', 'India'],
    featured: false,
    seo: {
      title: 'Why We Built DentalOne — TechDwar Blog',
      description: 'Understanding the dental software market in India and how DentalOne addresses the needs of small and medium clinics.',
    },
  },
]

/**
 * Get a blog post by slug.
 */
export function getBlogBySlug(slug) {
  return blog.find((b) => b.slug === slug) || null
}

/**
 * Get featured blog posts.
 */
export function getFeaturedPosts(limit = 3) {
  return blog.filter((b) => b.featured).slice(0, limit)
}

/**
 * Get blog posts by category.
 */
export function getBlogByCategory(category) {
  return blog.filter((b) => b.category === category)
}

export const latestPosts = [...blog].sort((a, b) => b.date.localeCompare(a.date))
