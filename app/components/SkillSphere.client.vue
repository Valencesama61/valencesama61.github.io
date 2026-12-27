<script setup lang="ts">
const props = defineProps<{ words: readonly string[] }>()

interface Point { x: number, y: number, z: number }

const box = useTemplateRef<HTMLElement>('box')
// Filled by function refs so the order always matches the words, unlike array refs.
const labels: (HTMLElement | null)[] = []

// Fibonacci sphere: evenly spread points, one per word.
const points = computed<Point[]>(() => {
  const count = props.words.length
  return props.words.map((_, i) => {
    const y = count > 1 ? 1 - (i / (count - 1)) * 2 : 0
    const radius = Math.sqrt(1 - y * y)
    const theta = i * 2.399963
    return { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius }
  })
})

const IDLE = { x: 0.002, y: 0.006 }
let angleX = 0.3
let angleY = 0
let speedX = IDLE.x
let speedY = IDLE.y
let targetX = IDLE.x
let targetY = IDLE.y
let running = false
let frameId = 0

function render() {
  const node = box.value
  if (!node) return

  const radius = Math.min(node.clientWidth, node.clientHeight) / 2 - 52
  const cosY = Math.cos(angleY)
  const sinY = Math.sin(angleY)
  const cosX = Math.cos(angleX)
  const sinX = Math.sin(angleX)

  points.value.forEach((p, i) => {
    const el = labels[i]
    if (!el) return
    const x1 = p.x * cosY + p.z * sinY
    const z1 = -p.x * sinY + p.z * cosY
    const y2 = p.y * cosX - z1 * sinX
    const z2 = p.y * sinX + z1 * cosX
    const scale = 0.72 + (z2 + 1) * 0.2
    el.style.transform = `translate(-50%, -50%) translate3d(${(x1 * radius).toFixed(1)}px, ${(y2 * radius).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`
    el.style.opacity = (0.3 + (z2 + 1) * 0.35).toFixed(2)
    el.style.zIndex = String(Math.round((z2 + 1) * 10))
  })
}

function loop() {
  if (!running) return
  speedX += (targetX - speedX) * 0.06
  speedY += (targetY - speedY) * 0.06
  angleX += speedX
  angleY += speedY
  render()
  frameId = requestAnimationFrame(loop)
}

function onMove(event: PointerEvent) {
  const node = box.value
  if (!node) return
  const rect = node.getBoundingClientRect()
  targetY = ((event.clientX - rect.left) / rect.width - 0.5) * 0.06
  targetX = -((event.clientY - rect.top) / rect.height - 0.5) * 0.05
}

function onLeave() {
  targetX = IDLE.x
  targetY = IDLE.y
}

// Nuxt renders the template of a .client component after its own onMounted, so the
// element only exists once the ref changes: start from there, not from onMounted.
function attach(node: HTMLElement) {
  render()
  // Spin only while the sphere is on screen.
  const observer = new IntersectionObserver(([entry]) => {
    const visible = Boolean(entry?.isIntersecting)
    if (visible && !running) {
      running = true
      frameId = requestAnimationFrame(loop)
    }
    else if (!visible) {
      running = false
      cancelAnimationFrame(frameId)
    }
  })
  observer.observe(node)

  return () => {
    running = false
    cancelAnimationFrame(frameId)
    observer.disconnect()
  }
}

let detach: (() => void) | undefined

// Word refs are filled during the same render pass, so positions are applied after it.
watch(box, (node) => {
  detach?.()
  detach = node ? attach(node) : undefined
}, { flush: 'post', immediate: true })

watch(points, render, { flush: 'post' })

onBeforeUnmount(() => detach?.())
</script>

<template>
  <div class="sphere-wrap avoid" aria-hidden="true">
    <div ref="box" class="sphere" @pointermove="onMove" @pointerleave="onLeave">
      <i class="ring r1" /><i class="ring r2" /><i class="ring r3" />
      <span
        v-for="(word, i) in words"
        :key="word"
        :ref="(el) => { labels[i] = el as HTMLElement | null }"
        class="sphere-label"
      >{{ word }}</span>
    </div>
  </div>
</template>
