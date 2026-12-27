import { describe, expect, it } from 'vitest'
import { computeAvoidPadding } from '../../app/utils/avoid'
import type { Box } from '../../app/utils/avoid'

function box(left: number, top: number, right: number, bottom: number): Box {
  return { left, top, right, bottom, width: right - left }
}

const term = box(800, 500, 1240, 830)

describe('computeAvoidPadding', () => {
  it('pushes a block that runs under the terminal', () => {
    const block = box(100, 600, 1160, 700)
    expect(computeAvoidPadding(block, term)).toBe(1160 - (800 - 28))
  })

  it('leaves blocks above or below the terminal alone', () => {
    expect(computeAvoidPadding(box(100, 100, 1160, 200), term)).toBe(0)
    expect(computeAvoidPadding(box(100, 900, 1160, 1000), term)).toBe(0)
  })

  it('leaves blocks that already end left of the terminal alone', () => {
    expect(computeAvoidPadding(box(100, 600, 700, 700), term)).toBe(0)
  })

  it('never squeezes a block below the minimum width', () => {
    const block = box(700, 600, 1000, 700)
    expect(computeAvoidPadding(block, term)).toBe(60)
  })

  it('treats the vertical margin as part of the overlap range', () => {
    const justAbove = box(100, 400, 1160, 490)
    expect(computeAvoidPadding(justAbove, term)).toBeGreaterThan(0)
    expect(computeAvoidPadding(justAbove, term, { verticalMargin: 0 })).toBe(0)
  })
})
