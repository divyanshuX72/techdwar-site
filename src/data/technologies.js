/**
 * TechDwar Technologies — Technology Stack
 *
 * Technologies organized by category.
 * Icon names reference Lucide or custom icons — pages resolve icons at render time.
 */

export const technologyCategories = [
  'Frontend',
  'Backend',
  'Database',
  'Cloud',
  'DevOps',
  'Mobile',
  'AI & ML',
]

export const technologies = [
  // ─── Frontend ──────────────────────────────────────────────
  { name: 'React', category: 'Frontend', icon: 'react', description: 'Our primary UI library for building complex, interactive interfaces.' },
  { name: 'Next.js', category: 'Frontend', icon: 'nextjs', description: 'Full-stack React framework for server-rendered and statically generated applications.' },
  { name: 'TypeScript', category: 'Frontend', icon: 'typescript', description: 'Type safety across our entire frontend and backend codebase.' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'tailwind', description: 'Utility-first CSS framework for rapid, consistent UI development.' },
  { name: 'Framer Motion', category: 'Frontend', icon: 'framer', description: 'Production-ready animation library for React interfaces.' },

  // ─── Backend ───────────────────────────────────────────────
  { name: 'Node.js', category: 'Backend', icon: 'nodejs', description: 'High-performance JavaScript runtime for server-side applications.' },
  { name: 'Express', category: 'Backend', icon: 'express', description: 'Minimal, flexible web framework for REST API development.' },
  { name: 'Python', category: 'Backend', icon: 'python', description: 'Used for automation, data processing, and machine learning workloads.' },
  { name: 'Java', category: 'Backend', icon: 'java', description: 'Enterprise-grade backend for high-throughput, mission-critical systems.' },
  { name: 'GraphQL', category: 'Backend', icon: 'graphql', description: 'Query language for flexible, efficient data fetching in complex applications.' },
  { name: 'Laravel', category: 'Backend', icon: 'laravel', description: 'PHP framework for structured, maintainable backend systems and APIs.' },

  // ─── Database ──────────────────────────────────────────────
  { name: 'PostgreSQL', category: 'Database', icon: 'postgresql', description: 'Our default relational database for transactional workloads.' },
  { name: 'MongoDB', category: 'Database', icon: 'mongodb', description: 'Document database for flexible schemas and rapid prototyping.' },
  { name: 'MySQL', category: 'Database', icon: 'mysql', description: 'Proven relational database for web applications and content management systems.' },
  { name: 'Redis', category: 'Database', icon: 'redis', description: 'In-memory data store for caching, sessions, and real-time features.' },

  // ─── Cloud ─────────────────────────────────────────────────
  { name: 'AWS', category: 'Cloud', icon: 'aws', description: 'Our primary cloud provider for compute, storage, and managed services.' },
  { name: 'Google Cloud', category: 'Cloud', icon: 'gcp', description: 'Used for AI/ML workloads, BigQuery, and specific client requirements.' },
  { name: 'Azure', category: 'Cloud', icon: 'azure', description: 'Enterprise cloud platform for clients in the Microsoft ecosystem.' },

  // ─── DevOps ────────────────────────────────────────────────
  { name: 'Docker', category: 'DevOps', icon: 'docker', description: 'Container platform for consistent development and deployment environments.' },
  { name: 'Kubernetes', category: 'DevOps', icon: 'kubernetes', description: 'Container orchestration for auto-scaling, self-healing deployments.' },
  { name: 'Terraform', category: 'DevOps', icon: 'terraform', description: 'Infrastructure-as-code for reproducible, version-controlled environments.' },
  { name: 'GitHub Actions', category: 'DevOps', icon: 'github', description: 'CI/CD pipelines integrated with our version control workflow.' },

  // ─── Mobile ────────────────────────────────────────────────
  { name: 'React Native', category: 'Mobile', icon: 'react', description: 'Cross-platform mobile development with shared business logic.' },
  { name: 'Flutter', category: 'Mobile', icon: 'flutter', description: 'Cross-platform UI toolkit for natively compiled mobile applications.' },
  { name: 'Swift', category: 'Mobile', icon: 'swift', description: 'Native iOS development for performance-critical applications.' },
  { name: 'Kotlin', category: 'Mobile', icon: 'kotlin', description: 'Modern Android development with full platform API access.' },

  // ─── AI & ML ───────────────────────────────────────────────
  { name: 'TensorFlow', category: 'AI & ML', icon: 'tensorflow', description: 'Machine learning framework for model training and inference.' },
  { name: 'OpenAI', category: 'AI & ML', icon: 'openai', description: 'Large language model integration for intelligent features.' },
  { name: 'LangChain', category: 'AI & ML', icon: 'langchain', description: 'Framework for building LLM-powered application workflows.' },
]

/**
 * Get technologies by category.
 */
export function getTechByCategory(category) {
  return technologies.filter((t) => t.category === category)
}
