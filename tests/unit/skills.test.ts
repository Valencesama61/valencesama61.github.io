import { describe, expect, it } from 'vitest'
import { experiences } from '../../app/data/experience'
import { projects } from '../../app/data/projects'
import { skillGroups } from '../../app/data/skills'
import { groupByUse } from '../../app/utils/skills'

describe('groupByUse', () => {
  it('lists the places where a skill was used and keeps the others apart', () => {
    const sources = [{ name: 'Job', skills: ['A', 'B'] }, { name: 'Project', skills: ['A'] }]
    expect(groupByUse(['A', 'B', 'C'], sources)).toEqual({
      used: [{ name: 'A', usedIn: ['Job', 'Project'] }, { name: 'B', usedIn: ['Job'] }],
      others: ['C'],
    })
  })
})

describe('skill names', () => {
  // A different spelling ("Nest.js" and "NestJS") would silently hide where the skill was used.
  it('match between the skills and the job stacks', () => {
    const known = skillGroups.flatMap(group => group.items)
    for (const { stack = [] } of experiences) for (const name of stack) expect(known).toContain(name)
  })

  it('are written the same way in the project tags', () => {
    const plain = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '')
    const known = new Map(skillGroups.flatMap(group => group.items).map(name => [plain(name), name]))
    for (const { tags } of projects) for (const tag of tags) expect(known.get(plain(tag)) ?? tag).toBe(tag)
  })
})
