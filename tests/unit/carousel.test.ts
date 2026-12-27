import { describe, expect, it } from 'vitest'
import { scrollEdges } from '../../app/utils/carousel'

describe('scrollEdges', () => {
  it('reports the start, the middle and the end', () => {
    expect(scrollEdges({ scrollLeft: 0, clientWidth: 400, scrollWidth: 1200 })).toEqual({ atStart: true, atEnd: false })
    expect(scrollEdges({ scrollLeft: 400, clientWidth: 400, scrollWidth: 1200 })).toEqual({ atStart: false, atEnd: false })
    expect(scrollEdges({ scrollLeft: 800, clientWidth: 400, scrollWidth: 1200 })).toEqual({ atStart: false, atEnd: true })
  })

  it('accepts a fractional position at the end', () => {
    expect(scrollEdges({ scrollLeft: 799.4, clientWidth: 400, scrollWidth: 1200 }).atEnd).toBe(true)
  })

  it('is at both edges when everything fits', () => {
    expect(scrollEdges({ scrollLeft: 0, clientWidth: 1200, scrollWidth: 1200 })).toEqual({ atStart: true, atEnd: true })
  })
})
