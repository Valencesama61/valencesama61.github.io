import { defineConfig } from 'vitest/config'

// Only framework-free modules are unit tested, so no Nuxt environment is needed.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts'],
  },
})
