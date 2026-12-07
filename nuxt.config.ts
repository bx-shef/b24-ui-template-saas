export default defineNuxtConfig({
  icon: { serverBundle: { collections: ['lucide'] } },
  modules: ['@nuxt/image', 'nuxt-og-image', '@vueuse/nuxt', '@nuxt/content', '@bxshefby/b24ui-nuxt'],
  content: {
    database: { type: 'sqlite', filename: '/tmp/b24-saas-content.sqlite' },
    experimental: { sqliteConnector: 'native' },
  },
  nitro: { prerender: { routes: ['/'], crawlLinks: true, ignore: ['/signup', '/login'] } },
  routeRules: {
    '/docs': { redirect: '/docs/getting-started' },
    '/docs/first-visit': { redirect: '/docs/getting-started' },
    '/docs/handover': { redirect: '/docs/getting-started/usage' },
    '/docs/completion': { redirect: '/docs/essentials/prose-components' },
  },
  b24ui: { content: true, prose: true },
  ogImage: { zeroRuntime: true, defaults: { width: 1200, height: 630 }, fontSubsets: ['latin', 'cyrillic'] },
  site: { url: 'https://saas.templates.bx-shef.by', name: 'Маршрут · Выездной сервис' },
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Диспетчерская выездного сервиса · Маршрут',
      meta: [
        {
          name: 'description',
          content:
            'Рабочее пространство сервисной компании: сравните варианты для одной бригады и сети участков.',
        },
        {
          property: 'og:title',
          content: 'Диспетчерская выездного сервиса · Маршрут',
        },
        {
          property: 'og:description',
          content:
            'Рабочее пространство сервисной компании: сравните варианты для одной бригады и сети участков.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'ru_RU' },
        { property: 'og:site_name', content: 'Маршрут' },
        {
          property: 'og:image',
          content: 'https://saas.templates.bx-shef.by/og.png',
        },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        {
          property: 'og:image:alt',
          content: 'Диспетчерская выездного сервиса — Выездной сервис',
        },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      script: [
        {
          type: 'application/ld+json',
          textContent:
            '{"@context": "https://schema.org", "@type": "WebSite", "name": "Диспетчерская выездного сервиса · Маршрут", "url": "https://saas.templates.bx-shef.by/", "description": "Рабочее пространство сервисной компании: сравните варианты для одной бригады и сети участков.", "inLanguage": "ru"}',
        },
      ],
    },
  },
  css: ['~/main.css'],
})
