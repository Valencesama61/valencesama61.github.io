<script setup lang="ts">
import type { SectionId } from '~/utils/terminal/types'

const sections = ['experience', 'projects', 'skills', 'about', 'contact'] as const satisfies readonly SectionId[]

const localePath = useLocalePath()
const { open } = useTerminalState()

// The router ignores a link to the URL already shown, so on the home page the logo scrolls by itself.
function scrollToTop() {
  if (document.getElementById('top')) window.scrollTo({ top: 0 })
}
</script>

<template>
  <header class="nav">
    <div class="wrap avoid">
      <NuxtLink class="logo" :to="localePath('/')" @click.exact="scrollToTop">
        &gt; valence.odounbourou
      </NuxtLink>
      <nav class="links" :aria-label="$t('nav.sections')">
        <!-- The router compares paths without the hash: every section link would be marked as the current page. -->
        <NuxtLink v-for="id in sections" :key="id" :to="`${localePath('/')}#${id}`" :aria-current="undefined">
          {{ $t(`nav.${id}`) }}
        </NuxtLink>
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
