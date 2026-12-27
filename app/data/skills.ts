// Labels live in the i18n files under skills.groups.<id>.
export type SkillGroupId = 'frontend' | 'backend' | 'data' | 'tools'

export interface SkillGroup {
  id: SkillGroupId
  items: readonly string[]
}

export const skillGroups: readonly SkillGroup[] = [
  { id: 'frontend', items: ['Vue.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Tailwind'] },
  { id: 'backend', items: ['NestJS', 'Node.js', 'Laravel', 'Symfony', 'Spring Boot', 'PHP', 'REST APIs', 'OpenAPI', 'JWT / OAuth 2.0'] },
  { id: 'data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'BullMQ'] },
  { id: 'tools', items: ['Docker', 'GitHub Actions', 'Git / GitHub', 'Jest', 'PHPUnit', 'Postman', 'Figma'] },
]

// The cloud shows a selection only: the full list stays in the cards next to it.
export const sphereWords: readonly string[] = [
  'Vue.js', 'Next.js', 'TypeScript', 'Tailwind', 'NestJS', 'Node.js', 'Laravel', 'Symfony', 'Spring Boot',
  'PHP', 'REST APIs', 'JWT / OAuth 2.0', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'GitHub Actions', 'Git / GitHub',
]
