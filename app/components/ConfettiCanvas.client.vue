<script setup lang="ts">
interface Piece { x: number, y: number, vx: number, vy: number, size: number, color: string, angle: number }

const COLORS = ['#4ade80', '#86efac', '#d6deeb', '#22c55e']
const DURATION_MS = 2000

const { burst } = useConfetti()
const reduced = useReducedMotion()
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')

function play() {
  const el = canvas.value
  const ctx = el?.getContext('2d')
  if (!el || !ctx) return

  el.width = window.innerWidth
  el.height = window.innerHeight
  const pieces: Piece[] = Array.from({ length: 120 }, (_, i) => ({
    x: el.width / 2,
    y: el.height * 0.6,
    vx: (Math.random() - 0.5) * 16,
    vy: -Math.random() * 16 - 4,
    size: 5 + Math.random() * 5,
    color: COLORS[i % COLORS.length] ?? '#4ade80',
    angle: Math.random() * 6,
  }))

  const start = performance.now()
  const step = (now: number) => {
    const progress = (now - start) / DURATION_MS
    ctx.clearRect(0, 0, el.width, el.height)
    if (progress >= 1) return
    for (const p of pieces) {
      p.vy += 0.35
      p.x += p.vx
      p.y += p.vy
      p.angle += 0.2
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.angle)
      ctx.fillStyle = p.color
      ctx.globalAlpha = Math.max(0, 1 - progress)
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6)
      ctx.restore()
    }
    requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

watch(burst, () => {
  if (!reduced.value) play()
})
</script>

<template>
  <canvas ref="canvas" class="confetti" aria-hidden="true" />
</template>
