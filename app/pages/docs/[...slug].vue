<script setup lang="ts">
import { withoutTrailingSlash } from 'ufo'

definePageMeta({
  layout: 'docs'
})

const route = useRoute()
const routePath = computed(() => withoutTrailingSlash(route.path))

const { data: page } = await useAsyncData(routePath.value, () => queryCollection('docs').path(routePath.value).first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { data: surround } = await useAsyncData(`${routePath.value}-surround`, () => {
  return queryCollectionItemSurroundings('docs', routePath.value, {
    fields: ['description']
  })
})

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

defineOgImage('Saas', { title, description, headline: 'Документация' })
</script>

<template>
  <B24Page v-if="page">
    <B24PageHeader
      :b24ui="{ title: 'text-[28px] sm:text-[36px] leading-tight' }"
      :title="page.title"
      :description="page.description"
    />

    <B24PageBody>
      <ContentRenderer
        v-if="page.body"
        class="reading"
        :value="page"
      />

      <B24Separator v-if="surround?.length" />

      <B24ContentSurround :surround="surround" />
    </B24PageBody>

    <template
      v-if="page?.body?.toc?.links?.length"
      #right
    >
      <B24ContentToc :links="page.body.toc.links" />
    </template>
  </B24Page>
</template>
