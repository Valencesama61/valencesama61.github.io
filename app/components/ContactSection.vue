<script setup lang="ts">
import { profile } from '~/data/profile'

const cv = useCv()
</script>

<template>
  <section id="contact" class="block">
    <div class="wrap">
      <p class="label avoid">
        {{ $t('contact.label') }}
      </p>
      <h2 class="avoid">
        {{ $t('contact.title') }}
      </h2>
      <p class="lead avoid">
        {{ $t('contact.lead') }}
      </p>
      <div class="avoid">
          <div class="info">
            <div>
              <small>Email</small><a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
            </div>
            <div>
              <small>{{ $t('contact.location') }}</small><span>{{ profile.location }}</span>
            </div>
            <div>
              <small>GitHub</small><a :href="profile.githubUrl" target="_blank" rel="noopener">{{ profile.github }}</a>
            </div>
            <div>
              <small>LinkedIn</small><a :href="profile.linkedinUrl" target="_blank" rel="noopener">linkedin.com/in/valence-odounbourou</a>
            </div>
          </div>
          <div class="row">
            <a class="btn main" :href="`mailto:${profile.email}`">{{ $t('contact.writeMe') }}</a>
            <a class="btn" :href="cv.path" :download="cv.fileName">{{ $t('hero.downloadCv') }}</a>
          </div>
        </div>
    </div>
  </section>
</template>
