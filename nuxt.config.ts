// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from 'url';

export default defineNuxtConfig({
  alias: {
    '~': fileURLToPath(new URL('./', import.meta.url)),
    '@': fileURLToPath(new URL('./', import.meta.url)),
  },
  compatibilityDate: '2025-07-15',

  devtools: { enabled: true },

  // TypeScript configuration
  typescript: {
    strict: true,
    typeCheck: false, // Disabled for demo - enable in production
    tsConfig: {
      include: [
        '../domain/**/*',
        '../application/**/*',
        '../infrastructure/**/*'
      ]
    }
  },

  // Vite configuration
  vite: {
    build: {
      target: 'esnext',
    },
  },



  // Path aliases for Clean Architecture

})

