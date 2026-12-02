<script setup lang="ts">
import { guides } from '../../utils/field-guides'
const route = useRoute()
const entry = computed(() => {
  const item = guides.find((row) => row.slug === route.params.slug)
  if (!item) throw createError({ statusCode: 404, statusMessage: 'Article not found' })
  return item
})
const surround = computed(() => {
  const index = guides.indexOf(entry.value)
  return [guides[index - 1], guides[index + 1]].map((item) =>
    item
      ? { title: item.title, description: item.description, path: '/docs/' + item.slug }
      : { title: 'Все инструкции', path: '/docs' }
  )
})
useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: entry.value.title,
        description: entry.value.description,
        inLanguage: 'ru',
        url: 'https://saas.templates.bx-shef.by' + route.path
      })
    }
  ]
}))
useSeoMeta({
  ogImageAlt: () => entry.value.title,
  ogType: 'article',
  title: () => entry.value.title + ' · Маршрут',
  ogTitle: () => entry.value.title,
  description: () => entry.value.description,
  ogDescription: () => entry.value.description
})
</script>
<template>
  <B24Container class="py-8">
    <B24Page>
      <template #left
        ><B24PageAside
          ><B24NavigationMenu
            orientation="vertical"
            aria-label="Инструкции"
            :items="
              guides.map((item) => ({ label: item.title, to: '/docs/' + item.slug }))
            " /></B24PageAside
      ></template>
      <div class="max-w-3xl mx-auto">
        <B24PageHeader :title="entry.title" :description="entry.description" /><B24PageBody
          as="article"
          class="grid gap-6"
        >
          <section v-for="(step, index) in entry.steps" :id="'step-' + (index + 1)" :key="step.title">
            <h2 class="text-xl font-bold mb-2">{{ step.title }}</h2>
            <p>{{ step.text }}</p>
          </section>
          <B24ContentSurround :surround="surround"
        /></B24PageBody>
      </div>
      <template #right
        ><B24ContentToc
          title="Содержание"
          :links="
            entry.steps.map((step, index) => ({ id: 'step-' + (index + 1), text: step.title, depth: 2 }))
          "
      /></template>
    </B24Page>
  </B24Container>
</template>
