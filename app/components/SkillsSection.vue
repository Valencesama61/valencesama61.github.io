<script setup lang="ts">
import { skillGroups, sphereWords } from '~/data/skills'

const reduced = useReducedMotion()
</script>

<template>
  <section id="skills" class="block">
    <div class="wrap">
      <p class="label avoid">
        {{ $t('skills.label') }}
      </p>
      <h2 class="avoid">
        {{ $t('skills.title') }}
      </h2>
      <p class="lead avoid">
        {{ $t('skills.lead') }}
      </p>
      <div class="skills-grid">
        <SkillSphere v-if="!reduced" :words="sphereWords" />
        <div class="skill-groups avoid">
          <SkillGroupCard v-for="group in skillGroups" :key="group.id" :group="group" />
        </div>
      </div>
    </div>
  </section>
</template>
