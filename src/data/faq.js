/**
 * TechDwar Technologies — FAQ Data
 *
 * Organised by category for page-level filtering.
 * Priority determines display order within a category (lower = higher).
 */

export const faqCategories = ['General', 'Services', 'Products', 'Careers', 'Technical']

export const faq = [
  // ─── General ───────────────────────────────────────────────
  {
    id: 'what-does-techdwar-do',
    question: 'What does TechDwar Technologies do?',
    answer: 'We build custom software for businesses — web applications, mobile apps, enterprise systems, cloud infrastructure, and automation solutions. We work with companies that need technology built to their exact specifications, not off-the-shelf products.',
    category: 'General',
    priority: 1,
  },
  {
    id: 'where-is-techdwar-located',
    question: 'Where is TechDwar based?',
    answer: 'Our headquarters is in Jhansi, Uttar Pradesh, India. We work with clients across India and internationally, with teams operating in a hybrid work model.',
    category: 'General',
    priority: 2,
  },
  {
    id: 'company-size',
    question: 'How large is the TechDwar team?',
    answer: 'We are a team of over 50 engineers, designers, and operations professionals. We deliberately stay focused rather than scaling for scale — every team member is deeply involved in the work they ship.',
    category: 'General',
    priority: 3,
  },
  {
    id: 'industries-served',
    question: 'What industries do you serve?',
    answer: 'We work across healthcare, education, logistics, financial services, legal, retail, manufacturing, and real estate. Our strength is building domain-specific software that understands the nuances of your industry.',
    category: 'General',
    priority: 4,
  },

  // ─── Services ──────────────────────────────────────────────
  {
    id: 'project-timeline',
    question: 'How long does a typical project take?',
    answer: 'Most projects take 8–20 weeks depending on scope and complexity. We provide a detailed timeline during the proposal phase, broken into milestones with clear deliverables at each stage.',
    category: 'Services',
    priority: 1,
  },
  {
    id: 'project-cost',
    question: 'How much does a project cost?',
    answer: 'Project costs depend on scope, complexity, and timeline. We provide fixed-price proposals after a thorough discovery phase. Typical projects range from ₹5 lakhs to ₹50 lakhs, with enterprise engagements scaling further.',
    category: 'Services',
    priority: 2,
  },
  {
    id: 'engagement-model',
    question: 'What is your engagement model?',
    answer: 'We offer two models: fixed-price projects (best for well-defined scopes) and dedicated teams (best for ongoing development). Both include regular demos, transparent communication, and full code ownership.',
    category: 'Services',
    priority: 3,
  },
  {
    id: 'post-launch-support',
    question: 'Do you provide support after launch?',
    answer: 'Yes. Every project includes a warranty period after launch. Beyond that, we offer monthly maintenance and support plans covering bug fixes, security patches, feature enhancements, and performance monitoring.',
    category: 'Services',
    priority: 4,
  },
  {
    id: 'tech-stack',
    question: 'What technologies do you use?',
    answer: 'Our primary stack includes React, Node.js, TypeScript, PostgreSQL, and AWS. We select technologies based on your specific requirements — not by default. We are also experienced with Python, Java, Flutter, and Google Cloud.',
    category: 'Services',
    priority: 5,
  },

  // ─── Products ──────────────────────────────────────────────
  {
    id: 'dentalone-suitability',
    question: 'Is DentalOne suitable for small clinics?',
    answer: 'Absolutely. DentalOne is designed to scale from solo practitioners to multi-location practices. The Starter tier is specifically designed for small clinics with 1–3 dentists.',
    category: 'Products',
    priority: 1,
  },
  {
    id: 'paynest-compliance',
    question: 'Does PayNest Pro handle Indian payroll compliance?',
    answer: 'Yes. PayNest Pro automatically calculates PF, ESI, TDS, and professional tax based on the latest government rules. Our compliance team monitors regulatory changes and updates calculations promptly.',
    category: 'Products',
    priority: 2,
  },
  {
    id: 'nyaysaathi-availability',
    question: 'When will NyaySaathi be available?',
    answer: 'NyaySaathi is currently in closed beta. You can join our waitlist to receive early access and help shape the product with your feedback.',
    category: 'Products',
    priority: 3,
  },
  {
    id: 'product-customisation',
    question: 'Can your products be customised for our organisation?',
    answer: 'Yes. All our products support configuration and customisation. For enterprise clients, we offer white-labelling, custom integrations, and dedicated deployment options.',
    category: 'Products',
    priority: 4,
  },

  // ─── Careers ───────────────────────────────────────────────
  {
    id: 'work-model',
    question: 'Is the work remote or office-based?',
    answer: 'We operate a hybrid model. Team members work from our Jhansi office three days a week, with the flexibility to work remotely the remaining days. Core hours are 11 AM – 5 PM IST.',
    category: 'Careers',
    priority: 1,
  },
  {
    id: 'hiring-process',
    question: 'What does the hiring process look like?',
    answer: 'Our process has four stages: an introductory call, a take-home assignment (designed to take 2–4 hours), a technical interview with the team, and a culture fit conversation with leadership. The entire process takes 1–2 weeks.',
    category: 'Careers',
    priority: 2,
  },
  {
    id: 'experience-level',
    question: 'Do you hire freshers?',
    answer: 'We occasionally hire exceptional fresh graduates through our internship programme. Most roles require 2+ years of professional experience because our projects demand production-grade engineering from day one.',
    category: 'Careers',
    priority: 3,
  },

  // ─── Technical ─────────────────────────────────────────────
  {
    id: 'data-security',
    question: 'How do you handle data security?',
    answer: 'We follow industry best practices: encryption at rest and in transit, role-based access control, regular security audits, and compliance with relevant data protection regulations. All infrastructure is hosted on SOC 2 compliant platforms.',
    category: 'Technical',
    priority: 1,
  },
  {
    id: 'code-ownership',
    question: 'Who owns the code after a project is delivered?',
    answer: 'You do. We transfer full ownership of all source code, documentation, and infrastructure configurations upon project completion. There is no vendor lock-in.',
    category: 'Technical',
    priority: 2,
  },
  {
    id: 'scalability',
    question: 'Can the software scale as our business grows?',
    answer: 'Yes. We architect every system for growth — using horizontal scaling, database optimisation, caching layers, and cloud auto-scaling. Our designs anticipate 10x growth from day one.',
    category: 'Technical',
    priority: 3,
  },
]

/**
 * Get FAQ items by category.
 */
export function getFaqByCategory(category) {
  return faq
    .filter((f) => f.category === category)
    .sort((a, b) => a.priority - b.priority)
}

/**
 * Get all categories with their FAQ counts.
 */
export function getFaqCategoryCounts() {
  return faqCategories.map((cat) => ({
    category: cat,
    count: faq.filter((f) => f.category === cat).length,
  }))
}
