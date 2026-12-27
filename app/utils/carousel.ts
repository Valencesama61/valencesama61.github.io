interface ScrollBox {
  scrollLeft: number
  clientWidth: number
  scrollWidth: number
}

// Zoomed pages report fractional positions, so an edge counts as reached within one pixel.
export function scrollEdges({ scrollLeft, clientWidth, scrollWidth }: ScrollBox) {
  return {
    atStart: scrollLeft <= 1,
    atEnd: scrollLeft + clientWidth >= scrollWidth - 1,
  }
}
