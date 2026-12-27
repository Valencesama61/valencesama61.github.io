<script setup lang="ts">
import { experiences } from '~/data/experience'
import { projects } from '~/data/projects'
import { skillGroups } from '~/data/skills'

const sources = [
  ...experiences.map(({ company, stack = [] }) => ({ name: company, skills: stack })),
  ...projects.map(({ name, tags }) => ({ name, skills: tags })),
]
const groups = skillGroups.map(({ id, items }) => ({ id, ...groupByUse(items, sources) }))
</script>

<template>
  <section id="skills" class="block">
    <div class="wrap">
      <h2 v-reveal class="avoid">
        {{ $t('skills.title') }}
      </h2>
      <p v-reveal class="lead avoid">
        {{ $t('skills.lead') }}
      </p>
      <div class="skills avoid">
        <div v-for="(group, index) in groups" :key="group.id" v-reveal="index" class="skill-group" :class="{ wide: !group.used.length }">
          <h3>{{ $t(`skills.groups.${group.id}`) }}</h3>
          <dl v-if="group.used.length">
            <div v-for="skill in group.used" :key="skill.name">
              <dt>{{ skill.name }}</dt>
              <dd>{{ skill.usedIn.join(', ') }}</dd>
            </div>
          </dl>
          <ul v-if="group.others.length" class="tags" role="list">
            <li v-for="name in group.others" :key="name" class="tag">
              {{ name }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
