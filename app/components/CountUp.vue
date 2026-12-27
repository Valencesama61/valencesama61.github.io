<script setup lang="ts">
const props = defineProps<{ target: number }>()

const format = (n: number) => `${n}+`
const shown = ref(format(props.target))
const node = useTemplateRef<HTMLElement>('node')
const reduced = useReducedMotion()

// The target can change after mount (current year read in the browser).
watch(() => props.target, (value) => { shown.value = format(value) })

onMounted(() => {
  const el = node.value
  if (!el || reduced.value) return
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    observer.disconnect()
    const start = performance.now()
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / 900)
      shown.value = format(Math.round(props.target * progress))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, { threshold: 0.6 })
  observer.observe(el)
  onBeforeUnmount(() => observer.disconnect())
})
</script>

<template>
  <b ref="node">{{ shown }}</b>
</template>
