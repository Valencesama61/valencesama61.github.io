export interface Box {
  top: number
  bottom: number
  left: number
  right: number
  width: number
}

export interface AvoidOptions {
  // Horizontal clearance kept between a block and the terminal.
  gap?: number
  // Extra vertical range around the terminal in which blocks are considered.
  verticalMargin?: number
  // A block is never squeezed below this width, even if it still overlaps.
  minWidth?: number
}

// Right padding (px) a block needs so its text stays left of the terminal. 0 when no overlap.
export function computeAvoidPadding(block: Box, term: Box, options: AvoidOptions = {}): number {
  const { gap = 28, verticalMargin = 14, minWidth = 240 } = options

  const overlapsRows = block.bottom > term.top - verticalMargin && block.top < term.bottom + verticalMargin
  const reachesTerminal = block.right > term.left - gap && block.left < term.right
  if (!overlapsRows || !reachesTerminal) return 0

  const needed = block.right - (term.left - gap)
  const room = Math.max(0, block.width - minWidth)
  return Math.max(0, Math.min(needed, room))
}
