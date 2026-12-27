import { describe, expect, it } from 'vitest'
import { findProjectIndex } from '../../app/utils/projects'

const items = [
  { id: 'trustr', name: 'TrustR' },
  { id: 'rotten-movies', name: 'Rotten Movies' },
  { id: 'lintra', name: 'Lintra' },
]

describe('findProjectIndex', () => {
  it('reads a 1-based number', () => {
    expect(findProjectIndex('2', items)).toBe(1)
  })

  it('rejects numbers outside the list', () => {
    expect(findProjectIndex('0', items)).toBe(-1)
    expect(findProjectIndex('4', items)).toBe(-1)
  })

  it('matches an id or a name regardless of case', () => {
    expect(findProjectIndex('LINTRA', items)).toBe(2)
    expect(findProjectIndex('rotten movies', items)).toBe(1)
    expect(findProjectIndex('rotten-movies', items)).toBe(1)
  })

  it('falls back to an id prefix', () => {
    expect(findProjectIndex('rot', items)).toBe(1)
  })

  it('returns -1 for empty or unknown input', () => {
    expect(findProjectIndex('  ', items)).toBe(-1)
    expect(findProjectIndex('nope', items)).toBe(-1)
  })
})
