<script setup lang="ts">
defineProps<{ name: 'wallet' | 'subWallet' | 'microcredit' | 'bulkPayout' }>()
</script>

<template>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <template v-if="name === 'wallet'">
      <rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /><circle cx="16.5" cy="14.5" r="1.2" />
    </template>
    <template v-else-if="name === 'subWallet'">
      <rect x="3" y="3" width="18" height="7" rx="2" /><rect x="3" y="14" width="8" height="7" rx="2" /><rect x="13" y="14" width="8" height="7" rx="2" />
    </template>
    <template v-else-if="name === 'microcredit'">
      <circle cx="12" cy="12" r="9" /><path d="M12 7v10M9.5 9.5c.6-.9 1.6-1.2 2.5-1.2 1.4 0 2.5.7 2.5 1.7 0 2.2-5 1.1-5 3.4 0 1 1.1 1.7 2.5 1.7 1 0 1.9-.4 2.5-1.2" />
    </template>
    <template v-else>
      <path d="M12 3v7M12 10l-7 5M12 10l7 5M5 15v4M19 15v4M12 10v9" /><circle cx="12" cy="3" r="1" />
    </template>
  </svg>
</template>
