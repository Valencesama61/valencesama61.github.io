<script setup lang="ts">
import { NuxtLink } from '#components'
import type { Project } from '~/data/projects'

const props = defineProps<{ project: Project }>()

const localePath = useLocalePath()
const page = computed(() => (props.project.caseStudy ? localePath({ name: 'projects-id', params: { id: props.project.id } }) : undefined))
// Without these, the link is announced with the whole content of the card.
const nameId = computed(() => (page.value ? `card-${props.project.id}-name` : undefined))
const moreId = computed(() => (page.value ? `card-${props.project.id}-more` : undefined))
</script>

<template>
  <component :is="page ? NuxtLink : 'article'" class="card" :to="page" :aria-labelledby="page && `${nameId} ${moreId}`">
    <div class="thumb" :style="page && { viewTransitionName: `shot-${project.id}` }">
      <img :src="project.image.src" :alt="$t(`projects.items.${project.id}.alt`)" :width="project.image.width" :height="project.image.height" loading="lazy">
    </div>
    <div class="body">
      <h3 :id="nameId">{{ project.name }}</h3>
      <p v-if="project.kind" class="kind">
        {{ $t(`projects.kinds.${project.kind}`) }}
      </p>
      <p class="description">
        {{ $t(`projects.items.${project.id}.description`) }}
      </p>
      <div class="tags">
        <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
      <p v-if="page" :id="moreId" class="card-more">
        {{ $t('projects.study.read') }} <span class="arrow" aria-hidden="true">→</span>
      </p>
      <ProjectLinks v-else :project="project" />
    </div>
  </component>
</template>
