<script setup lang="ts">
import type { SkillGroup } from '~/data/skills'

defineProps<{ group: SkillGroup }>()

const reduced = useReducedMotion()
const card = useTemplateRef<HTMLElement>('card')

// Tilts the card toward the pointer; the angles stay small so text remains readable.
function tilt(event: PointerEvent) {
  const node = card.value
  if (!node || reduced.value) return
  const rect = node.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width - 0.5
  const y = (event.clientY - rect.top) / rect.height - 0.5
  node.style.transform = `perspective(700px) rotateX(${(-y * 12).toFixed(1)}deg) rotateY(${(x * 14).toFixed(1)}deg)`
}

function reset() {
  if (card.value) card.value.style.transform = ''
}
</script>

<template>
  <div ref="card" class="tilt" @pointermove="tilt" @pointerleave="reset">
    <h3>&gt; {{ $t(`skills.groups.${group.id}`).toLowerCase() }}</h3>
    <div class="tags">
      <span v-for="item in group.items" :key="item" class="tag">{{ item }}</span>
    </div>
  </div>
</template>
