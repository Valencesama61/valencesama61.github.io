<script setup lang="ts">
const year = useCurrentYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap avoid">
      {{ $t('footer.text', { year }) }}
    </div>
  </footer>
</template>
