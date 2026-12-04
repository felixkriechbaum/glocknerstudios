import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  app: {
    head: {
      title: 'Glocknerstudios',
      htmlAttrs: { lang: 'de' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Glocknerstudios - Indie-Entwickler aus Österreich. Web-Apps & SaaS-Projekte.' },
        { property: 'og:site_name', content: 'Glocknerstudios' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  modules: ['@nuxt/fonts', '@nuxtjs/i18n'],

  fonts: {
    families: [
      { name: 'Barlow', provider: 'google', weights: [400, 500, 600] },
      { name: 'Barlow Semi Condensed', provider: 'google', weights: [600, 700] },
    ],
  },

  i18n: {
    locales: [
      { code: 'de', name: 'Deutsch', file: 'de.json' },
      { code: 'en', name: 'English', file: 'en.json' },
    ],
    langDir: 'locales/',
    defaultLocale: 'de',
    strategy: 'prefix_except_default',
    lazy: true,
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'gs_locale',
      fallbackLocale: 'de',
    },
  },
})
