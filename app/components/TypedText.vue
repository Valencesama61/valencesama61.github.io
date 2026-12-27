<script setup lang="ts">
const props = defineProps<{ phrases: readonly string[] }>()

const text = ref('')
const reduced = useReducedMotion()
let timer: ReturnType<typeof setTimeout> | undefined
let run = 0

// Types a phrase, waits, erases it, then moves to the next one. `run` invalidates stale loops.
function start() {
  stop()
  const phrases = props.phrases
  const first = phrases[0] ?? ''
  if (reduced.value) {
    text.value = first
    return
  }

  const current = ++run
  let index = 0
  let length = 0
  let erasing = false

  const tick = () => {
    if (current !== run) return
    const phrase = phrases[index] ?? ''
    if (!erasing) {
      length += 1
      if (length === phrase.length) {
        erasing = true
        timer = setTimeout(tick, 1700)
        text.value = phrase
        return
      }
    }
    else {
      length -= 1
      if (length === 0) {
        erasing = false
        index = (index + 1) % phrases.length
      }
    }
    text.value = phrase.slice(0, length)
    timer = setTimeout(tick, erasing ? 28 : 65)
  }
  tick()
}

function stop() {
  run += 1
  clearTimeout(timer)
}

onMounted(start)
watch(() => [props.phrases, reduced.value], start)
onBeforeUnmount(stop)
</script>

<template>
  <p class="typed" aria-hidden="true">
    <span>{{ text }}</span>
  </p>
</template>
