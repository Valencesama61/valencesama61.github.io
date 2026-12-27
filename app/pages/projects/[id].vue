<script setup lang="ts">
import { caseStudies } from '~/data/caseStudies'
import { projects } from '~/data/projects'

definePageMeta({
  // Same paths as projectPath() in shared/utils/seo.ts.
  i18n: { paths: { fr: '/projets/[id]', en: '/projects/[id]' } },
})

const { t, locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const siteUrl = useRuntimeConfig().public.siteUrl

const project = projects.find(p => p.id === route.params.id)
const studies = project && caseStudies[project.id]
if (!project || !studies) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { previous, next } = findNeighbours(project.id, projects.filter(p => p.caseStudy))
const study = computed(() => studies[locale.value])
const shownUrl = (project.demo ?? project.repo)?.replace(/^https?:\/\//, '') ?? `~/${project.id}`

usePageSeo({
  title: () => t('meta.projectTitle', { name: project.name }),
  description: () => t(`projects.items.${project.id}.description`),
  urls: { fr: projectUrl(siteUrl, 'fr', project.id), en: projectUrl(siteUrl, 'en', project.id) },
})
</script>

<template>
  <main class="wrap project-page">
    <p class="avoid">
      <NuxtLink class="text-link" :to="`${localePath('/')}#projects`">
        {{ $t('projects.back') }}
      </NuxtLink>
    </p>
    <div class="detail-grid avoid">
      <div>
        <p v-if="project.kind" class="kind">
          {{ $t(`projects.kinds.${project.kind}`) }}
        </p>
        <h1>{{ project.name }}</h1>
        <p class="lead">
          {{ $t(`projects.items.${project.id}.description`) }}
        </p>
        <div class="tags">
          <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
        <ProjectLinks :project="project" />
      </div>
      <div class="frame">
        <div class="bar">
          <i /><i /><i /><span>{{ shownUrl }}</span>
        </div>
        <div class="screen" :style="{ viewTransitionName: `shot-${project.id}` }">
          <img :src="project.image.src" :width="project.image.width" :height="project.image.height" :alt="$t(`projects.items.${project.id}.alt`)">
        </div>
      </div>
    </div>
    <CaseStudy :study="study" />
    <nav v-if="previous && next" class="row avoid" :aria-label="$t('nav.projects')">
      <NuxtLink class="text-link" :to="localePath({ name: 'projects-id', params: { id: previous.id } })">
        {{ $t('projects.previous') }}
      </NuxtLink>
      <NuxtLink class="text-link" :to="localePath({ name: 'projects-id', params: { id: next.id } })">
        {{ $t('projects.next') }}
      </NuxtLink>
    </nav>
  </main>
</template>
