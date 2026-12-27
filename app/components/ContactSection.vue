<script setup lang="ts">
import { profile } from '~/data/profile'

const cv = useCv()
</script>

<template>
  <section id="contact" class="block">
    <div class="wrap">
      <h2 v-reveal class="avoid">
        {{ $t('contact.title') }}
      </h2>
      <p v-reveal class="lead avoid">
        {{ $t('contact.lead') }}
      </p>
      <dl v-reveal class="rows">
        <div class="split avoid">
          <dt>Email</dt>
          <dd><a :href="`mailto:${profile.email}`">{{ profile.email }}</a></dd>
        </div>
        <div class="split avoid">
          <dt>{{ $t('contact.location') }}</dt>
          <dd>{{ profile.location }}</dd>
        </div>
        <div class="split avoid">
          <dt>GitHub</dt>
          <dd><a :href="profile.githubUrl" target="_blank" rel="noopener">{{ profile.github }}</a></dd>
        </div>
        <div class="split avoid">
          <dt>LinkedIn</dt>
          <dd><a :href="profile.linkedinUrl" target="_blank" rel="noopener">linkedin.com/in/valence-odounbourou</a></dd>
        </div>
      </dl>
      <div v-reveal class="row avoid">
        <a class="btn main" :href="`mailto:${profile.email}`">{{ $t('contact.writeMe') }}</a>
        <a class="btn" :href="cv.path" :download="cv.fileName">{{ $t('hero.downloadCv') }}</a>
      </div>
    </div>
  </section>
</template>
