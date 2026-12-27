// Labels live in the i18n files under skills.groups.<id>.
export type SkillGroupId = 'frontend' | 'backend' | 'data' | 'tools'

export interface SkillGroup {
  id: SkillGroupId
  items: readonly string[]
}

export const skillGroups: readonly SkillGroup[] = [
  { id: 'backend', items: ['NestJS', 'Symfony', 'Spring Boot', 'Laravel', 'Node.js', 'PHP', 'REST APIs', 'OpenAPI', 'JWT / OAuth 2.0'] },
  { id: 'data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'BullMQ'] },
  { id: 'frontend', items: ['Vue.js', 'React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Tailwind'] },
  { id: 'tools', items: ['Docker', 'GitHub Actions', 'Git / GitHub', 'Jest', 'PHPUnit', 'Postman', 'Figma'] },
]
