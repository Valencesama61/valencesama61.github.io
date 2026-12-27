<script setup lang="ts">
import { profile } from '~/data/profile'

const year = useCurrentYear()
const years = computed(() => yearsSince(profile.careerStartYear, year.value))
</script>

<template>
  <section id="about" class="block">
    <div class="wrap two">
      <div>
        <p class="label avoid">
          {{ $t('about.label') }}
        </p>
        <h2 class="avoid">
          {{ $t('about.title') }}
        </h2>
        <p class="lead avoid" style="margin-bottom: 14px">
          {{ $t('about.p1') }}
        </p>
        <p class="lead avoid">
          {{ $t('about.p2') }}
        </p>
      </div>
      <div class="stats avoid">
        <div class="stat">
          <CountUp :target="years" /><span>{{ $t('about.years') }}</span>
        </div>
        <div class="stat">
          <CountUp :target="profile.completedProjects" /><span>{{ $t('about.projects') }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
