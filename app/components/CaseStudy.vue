<script setup lang="ts">
import type { CaseStudy } from '~/data/caseStudies'

defineProps<{ study: CaseStudy }>()
</script>

<template>
  <div class="study">
    <section v-if="study.role" class="split avoid">
      <h2>{{ $t('projects.study.role') }}</h2>
      <p>{{ study.role }}</p>
    </section>
    <section v-if="study.context" class="split avoid">
      <h2>{{ $t('projects.study.context') }}</h2>
      <p>{{ study.context }}</p>
    </section>
    <section v-if="study.design?.length" class="split avoid">
      <h2>{{ $t('projects.study.design') }}</h2>
      <ul>
        <li v-for="item in study.design" :key="item">
          {{ item }}
        </li>
      </ul>
    </section>
    <section v-if="study.decisions?.length" class="split avoid">
      <h2>{{ $t('projects.study.decisions') }}</h2>
      <dl>
        <div v-for="{ choice, reason } in study.decisions" :key="choice">
          <dt>{{ choice }}</dt>
          <dd>{{ reason }}</dd>
        </div>
      </dl>
    </section>
    <section v-if="study.challenges?.length" class="split avoid">
      <h2>{{ $t('projects.study.challenges') }}</h2>
      <ul class="challenges" role="list">
        <li v-for="{ problem, solution } in study.challenges" :key="problem">
          <p class="problem">
            {{ problem }}
          </p>
          <p v-if="solution" class="solution">
            {{ solution }}
          </p>
        </li>
      </ul>
    </section>
    <section v-if="study.result" class="split avoid">
      <h2>{{ $t('projects.study.result') }}</h2>
      <p>{{ study.result }}</p>
    </section>
    <section v-if="study.limits?.length" class="split avoid">
      <h2>{{ $t('projects.study.limits') }}</h2>
      <ul>
        <li v-for="item in study.limits" :key="item">
          {{ item }}
        </li>
      </ul>
    </section>
  </div>
</template>
