export type Corner = 'tl' | 'tr' | 'bl' | 'br'
export type TerminalSize = 's' | 'm' | 'l'

export const CORNERS: readonly Corner[] = ['tl', 'tr', 'bl', 'br']

const SIZES: Record<TerminalSize, readonly [number, number]> = {
  s: [360, 250],
  m: [440, 330],
  l: [640, 440],
}

const MARGIN = 20
// Keeps top corners below the sticky navigation bar.
const TOP_OFFSET = 80

export interface TerminalRect {
  left: number
  top: number
  width: number
  height: number
}

export function placeTerminal(corner: Corner, size: TerminalSize, viewport: { width: number, height: number }): TerminalRect {
  const [baseWidth, baseHeight] = SIZES[size]
  const width = Math.min(baseWidth, viewport.width - 2 * MARGIN)
  const height = Math.min(baseHeight, viewport.height - 110)

  return {
    width,
    height,
    left: corner.endsWith('l') ? MARGIN : viewport.width - width - MARGIN,
    top: corner.startsWith('t') ? TOP_OFFSET : viewport.height - height - MARGIN,
  }
}

// Nearest corner of the viewport for a dropped window.
export function cornerFromRect(rect: TerminalRect, viewport: { width: number, height: number }): Corner {
  const vertical = rect.top + rect.height / 2 < viewport.height / 2 ? 't' : 'b'
  const horizontal = rect.left + rect.width / 2 < viewport.width / 2 ? 'l' : 'r'
  return `${vertical}${horizontal}` as Corner
}

export function isCorner(value: string): value is Corner {
  return (CORNERS as readonly string[]).includes(value)
}
