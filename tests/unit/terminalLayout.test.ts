import { describe, expect, it } from 'vitest'
import { cornerFromRect, isCorner, placeTerminal } from '../../app/utils/terminalLayout'

const viewport = { width: 1440, height: 900 }

describe('placeTerminal', () => {
  it('docks the default window bottom right', () => {
    expect(placeTerminal('br', 'm', viewport)).toEqual({ width: 440, height: 330, left: 980, top: 550 })
  })

  it('keeps top corners below the navigation bar', () => {
    expect(placeTerminal('tl', 'm', viewport)).toMatchObject({ left: 20, top: 80 })
  })

  it('shrinks to fit a narrow viewport', () => {
    const rect = placeTerminal('br', 'l', { width: 500, height: 900 })
    expect(rect.width).toBe(460)
    expect(rect.left + rect.width).toBeLessThanOrEqual(500)
  })
})

describe('cornerFromRect', () => {
  it('snaps to the quadrant that holds the window center', () => {
    expect(cornerFromRect({ left: 10, top: 10, width: 400, height: 300 }, viewport)).toBe('tl')
    expect(cornerFromRect({ left: 1000, top: 10, width: 400, height: 300 }, viewport)).toBe('tr')
    expect(cornerFromRect({ left: 10, top: 560, width: 400, height: 300 }, viewport)).toBe('bl')
    expect(cornerFromRect({ left: 1000, top: 560, width: 400, height: 300 }, viewport)).toBe('br')
  })
})

describe('isCorner', () => {
  it('accepts only the four corners', () => {
    expect(isCorner('tl')).toBe(true)
    expect(isCorner('center')).toBe(false)
    expect(isCorner('')).toBe(false)
  })
})
