export const departments = ['Leadership', 'Engineering', 'Design', 'Operations']

export const team = [
  {
    id: 'divyanshu-kanojia', name: 'Divyanshu Kanojia', role: 'Co-Founder & CEO',
    department: 'Leadership', displayOrder: 1,
    portrait: '/images/team/divyanshu-kanojia.jpg',
    tagline: 'Turns “here’s the problem” into a clear plan for what to build.',
    linkedin: 'https://www.linkedin.com/in/divyanshu-kanojia',
  },
  {
    id: 'adarsh-mishra', name: 'Adarsh Mishra', role: 'Co-Founder & CTO',
    department: 'Leadership', displayOrder: 2,
    portrait: '/images/team/adarsh-mishra.jpg',
    tagline: 'Works through the tricky parts behind the screen so every click feels simple.',
    linkedin: 'https://www.linkedin.com/in/adarshmishra171',
  },
]

export function getTeamByDepartment(department) {
  return team.filter(member => member.department === department)
    .sort((a, b) => a.displayOrder - b.displayOrder)
}

export function getLeadership() {
  return getTeamByDepartment('Leadership')
}
