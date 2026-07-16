/**
 * TechDwar Technologies — Team Data
 *
 * Structured team member profiles.
 * Photo paths reference /public/images/team/ directory.
 */

export const departments = ['Leadership', 'Engineering', 'Design', 'Operations']

export const team = [
  {
    id: 'founder-ceo',
    name: 'Rahul Sharma',
    role: 'Founder & CEO',
    department: 'Leadership',
    photo: '/images/team/rahul-sharma.jpg',
    bio: 'Rahul founded TechDwar in 2018 with a clear belief: enterprise-quality software should be accessible to businesses of every size. Before TechDwar, he spent seven years building distributed systems at scale.',
    linkedin: 'https://linkedin.com/in/',
    github: 'https://github.com/',
    skills: ['Product Strategy', 'System Architecture', 'Business Development'],
    displayOrder: 1,
  },
  {
    id: 'cto',
    name: 'Priya Mehta',
    role: 'Chief Technology Officer',
    department: 'Leadership',
    photo: '/images/team/priya-mehta.jpg',
    bio: 'Priya leads our engineering organisation and sets the technical direction for all products and client projects. She brings deep expertise in cloud-native architecture and developer experience.',
    linkedin: 'https://linkedin.com/in/',
    github: 'https://github.com/',
    skills: ['Cloud Architecture', 'Engineering Management', 'DevOps'],
    displayOrder: 2,
  },
  {
    id: 'head-design',
    name: 'Ankit Verma',
    role: 'Head of Design',
    department: 'Design',
    photo: '/images/team/ankit-verma.jpg',
    bio: 'Ankit leads design across all products and client engagements. His work focuses on creating interfaces that feel intuitive from the first interaction — no user manual required.',
    linkedin: 'https://linkedin.com/in/',
    github: null,
    skills: ['Product Design', 'Design Systems', 'User Research'],
    displayOrder: 3,
  },
  {
    id: 'head-engineering',
    name: 'Deepak Kumar',
    role: 'Head of Engineering',
    department: 'Engineering',
    photo: '/images/team/deepak-kumar.jpg',
    bio: 'Deepak oversees delivery across all engineering teams. He is responsible for code quality, architecture decisions, and ensuring every project ships on time with zero technical debt left behind.',
    linkedin: 'https://linkedin.com/in/',
    github: 'https://github.com/',
    skills: ['Full-Stack Development', 'System Design', 'Team Leadership'],
    displayOrder: 4,
  },
  {
    id: 'head-operations',
    name: 'Neha Singh',
    role: 'Head of Operations',
    department: 'Operations',
    photo: '/images/team/neha-singh.jpg',
    bio: 'Neha keeps the organisation running smoothly — from project management and client relationships to hiring and internal processes. She ensures our delivery matches our promises.',
    linkedin: 'https://linkedin.com/in/',
    github: null,
    skills: ['Project Management', 'Client Relations', 'Process Optimisation'],
    displayOrder: 5,
  },
  {
    id: 'senior-engineer-1',
    name: 'Vikram Patel',
    role: 'Senior Software Engineer',
    department: 'Engineering',
    photo: '/images/team/vikram-patel.jpg',
    bio: 'Vikram specialises in backend systems and API design. He has built the data layer for multiple enterprise clients and leads our Node.js and PostgreSQL practice.',
    linkedin: 'https://linkedin.com/in/',
    github: 'https://github.com/',
    skills: ['Node.js', 'PostgreSQL', 'API Design'],
    displayOrder: 6,
  },
  {
    id: 'senior-engineer-2',
    name: 'Kavita Joshi',
    role: 'Senior Frontend Engineer',
    department: 'Engineering',
    photo: '/images/team/kavita-joshi.jpg',
    bio: 'Kavita builds the interfaces our users interact with every day. She focuses on performance, accessibility, and creating component systems that scale across products.',
    linkedin: 'https://linkedin.com/in/',
    github: 'https://github.com/',
    skills: ['React', 'TypeScript', 'Design Systems'],
    displayOrder: 7,
  },
  {
    id: 'senior-designer',
    name: 'Arjun Nair',
    role: 'Senior Product Designer',
    department: 'Design',
    photo: '/images/team/arjun-nair.jpg',
    bio: 'Arjun translates complex business requirements into clear, usable interfaces. His design process starts with research and ends with validated, production-ready designs.',
    linkedin: 'https://linkedin.com/in/',
    github: null,
    skills: ['UX Design', 'Prototyping', 'User Testing'],
    displayOrder: 8,
  },
]

/**
 * Get team members by department.
 */
export function getTeamByDepartment(department) {
  return team
    .filter((m) => m.department === department)
    .sort((a, b) => a.displayOrder - b.displayOrder)
}

/**
 * Get leadership team only.
 */
export function getLeadership() {
  return getTeamByDepartment('Leadership')
}
