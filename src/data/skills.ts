export interface SkillGroup {
  title: string
  note: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    note: 'Where I spend most of my time.',
    items: ['Linux', 'TypeScript', 'React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    title: 'Backend and data',
    note: 'What my interfaces talk to.',
    items: ['Python', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'REST APIs'],
  },
  {
    title: 'Workflow',
    note: 'How the work gets shipped.',
    items: ['Git', 'GitHub','Docker', 'CI/CD','Cloud hosting'],
  },
]
