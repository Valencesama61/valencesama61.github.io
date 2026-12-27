<script setup lang="ts">
import { projects } from '~/data/projects'
import type { Project } from '~/data/projects'

const props = defineProps<{ project: Project }>()
const emit = defineEmits<{ back: [], select: [id: string] }>()

const index = computed(() => projects.findIndex(p => p.id === props.project.id))
const previousId = computed(() => projects[(index.value + projects.length - 1) % projects.length]?.id)
const nextId = computed(() => projects[(index.value + 1) % projects.length]?.id)
// Without a public link the title bar shows a neutral path instead of a placeholder.
const shownUrl = computed(() => (props.project.demo ?? props.project.repo)?.replace(/^https?:\/\//, '') ?? `~/${props.project.id}`)
</script>

<template>
  <div class="detail avoid">
    <button class="btn" type="button" @click="emit('back')">
      {{ $t('projects.back') }}
    </button>
    <div class="detail-grid">
      <div>
        <h2 style="margin-top: 0">
          {{ project.name }}
        </h2>
        <p class="lead" style="margin-bottom: 16px">
          {{ $t(`projects.items.${project.id}.description`) }}
        </p>
        <div class="tags">
          <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
        <div class="row">
          <a v-if="project.demo" class="btn main" :href="project.demo" target="_blank" rel="noopener">{{ $t('projects.demo') }}</a>
          <a v-if="project.repo" class="btn main" :href="project.repo" target="_blank" rel="noopener">{{ $t('projects.repo') }}</a>
          <button v-if="previousId" class="btn" type="button" @click="emit('select', previousId)">
            {{ $t('projects.previous') }}
          </button>
          <button v-if="nextId" class="btn" type="button" @click="emit('select', nextId)">
            {{ $t('projects.next') }}
          </button>
        </div>
      </div>
      <div class="frame">
        <div class="bar">
          <i /><i /><i /><span>{{ shownUrl }}</span>
        </div>
        <div class="screen">
          <img :src="project.image" :alt="$t(`projects.items.${project.id}.alt`)">
        </div>
      </div>
    </div>
  </div>
</template>
