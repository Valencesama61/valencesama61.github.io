import { statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { projects } from '../../app/data/projects'
import { findNeighbours, findProjectIndex } from '../../app/utils/projects'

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

describe('findNeighbours', () => {
  it('wraps around the list', () => {
    expect(findNeighbours('trustr', items)).toEqual({ previous: items[2], next: items[1] })
    expect(findNeighbours('lintra', items)).toEqual({ previous: items[1], next: items[0] })
  })

  it('returns nothing for a single item or an unknown id', () => {
    expect(findNeighbours('trustr', items.slice(0, 1))).toEqual({})
    expect(findNeighbours('nope', items)).toEqual({})
  })
})

describe('images', () => {
  const MAX_BYTES = 150_000

  it.each(['/img/profile.webp', ...projects.map(p => p.image.src)])('%s exists and stays light', (src) => {
    expect(statSync(new URL(`../../public${src}`, import.meta.url)).size).toBeLessThan(MAX_BYTES)
  })
})
