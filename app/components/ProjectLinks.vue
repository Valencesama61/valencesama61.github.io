<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{ project: Project }>()
</script>

<template>
  <div v-if="project.demo || project.repo" class="row">
    <a v-if="project.demo" class="btn main" :href="project.demo" target="_blank" rel="noopener">{{ $t('projects.demo') }}</a>
    <a v-if="project.repo" class="btn main" :href="project.repo" target="_blank" rel="noopener">{{ $t('projects.repo') }}</a>
  </div>
</template>
