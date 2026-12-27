import { describe, expect, it } from 'vitest'
import { skillGroups, sphereWords } from '../../app/data/skills'

describe('sphereWords', () => {
  it('only holds skills that are listed in a group', () => {
    const listed = new Set(skillGroups.flatMap(group => group.items))
    for (const word of sphereWords) expect(listed.has(word), word).toBe(true)
  })

  it('has no duplicate, since words are used as list keys', () => {
    expect(new Set(sphereWords).size).toBe(sphereWords.length)
  })
})
