<script setup lang="ts">
import type { SectionId } from '~/utils/terminal/types'

const sections = ['experience', 'projects', 'skills', 'about', 'contact'] as const satisfies readonly SectionId[]

const localePath = useLocalePath()
const { open } = useTerminalState()
const active = ref<string>('')

onMounted(() => {
  // A thin band in the middle of the viewport decides which section is current.
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) active.value = entry.target.id
    }
  }, { rootMargin: '-45% 0px -50% 0px' })

  for (const id of sections) {
    const node = document.getElementById(id)
    if (node) observer.observe(node)
  }
  onBeforeUnmount(() => observer.disconnect())
})
</script>

<template>
  <header class="nav">
    <div class="wrap avoid">
      <NuxtLink class="logo" :to="localePath('/')">
        &gt; valence.odounbourou
      </NuxtLink>
      <nav class="links" :aria-label="$t('nav.sections')">
        <a
          v-for="id in sections"
          :key="id"
          :href="`#${id}`"
          :class="{ active: active === id }"
        >{{ $t(`nav.${id}`) }}</a>
      </nav>
      <div class="nav-actions">
        <LocaleSwitcher />
        <button class="term-btn only-desktop" type="button" aria-controls="terminal" @click="open">
          {{ $t('nav.terminal') }}
        </button>
      </div>
    </div>
  </header>
</template>
