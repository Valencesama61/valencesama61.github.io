<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{ project: Project }>()
defineEmits<{ open: [id: string] }>()
</script>

<template>
  <button class="card" type="button" :aria-label="$t('projects.open', { name: project.name })" @click="$emit('open', project.id)">
    <div class="thumb">
      <img :src="project.image" alt="" width="1600" height="1000" loading="lazy">
    </div>
    <div class="body">
      <b>{{ project.name }}</b>
      <div class="tags">
        <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </div>
  </button>
</template>
