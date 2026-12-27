<script setup lang="ts">
import { projects } from '~/data/projects'

const { selectedId, select, clear } = useProjectSelection()
const { goTo } = useSectionScroll()

const selected = computed(() => projects.find(p => p.id === selectedId.value))

function open(id: string) {
  select(id)
  void nextTick(() => goTo('projects'))
}

function back() {
  clear()
  void nextTick(() => goTo('projects'))
}
</script>

<template>
  <section id="projects" class="block">
    <div class="wrap">
      <p class="label avoid">
        {{ $t('projects.label') }}
      </p>
      <h2 class="avoid">
        {{ $t('projects.title') }}
      </h2>
      <ProjectDetail v-if="selected" :project="selected" @back="back" @select="open" />
      <template v-else>
        <p class="lead avoid">
          <span>{{ $t('projects.lead') }}</span><span class="only-desktop">{{ $t('projects.leadTerminal') }}</span>
        </p>
        <div class="grid avoid">
          <ProjectCard v-for="project in projects" :key="project.id" :project="project" @open="open" />
        </div>
      </template>
    </div>
  </section>
</template>
