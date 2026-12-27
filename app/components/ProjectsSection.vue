<script setup lang="ts">
import { projects } from '~/data/projects'
</script>

<template>
  <section id="projects" class="block">
    <div class="wrap">
      <h2 v-reveal class="avoid">
        {{ $t('projects.title') }}
      </h2>
      <p v-reveal class="lead avoid">
        <span>{{ $t('projects.lead') }}</span><span class="only-desktop">{{ $t('projects.leadTerminal') }}</span>
      </p>
      <div class="grid avoid">
        <ProjectCard v-for="(project, index) in projects" :key="project.id" v-reveal="index % 3" :project="project" />
      </div>
    </div>
  </section>
</template>
