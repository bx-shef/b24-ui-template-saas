<script setup lang="ts">
import { withoutTrailingSlash } from 'ufo'

const route = useRoute()
const routePath = computed(() => withoutTrailingSlash(route.path))

const { data: post } = await useAsyncData(routePath.value, () =>
  queryCollection('posts').path(routePath.value).first(),
)
if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Post not found',
    fatal: true,
  })
}

const { data: surround } = await useAsyncData(
  `${routePath.value}-surround`,
  () => {
    return queryCollectionItemSurroundings('posts', routePath.value, {
      fields: ['description'],
    })
  },
)

const title = post.value.seo?.title || post.value.title
const description = post.value.seo?.description || post.value.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
})

if (post.value.image?.src) {
  useSeoMeta({ ogImage: new URL(post.value.image.src, 'https://saas.templates.bx-shef.by').href })
} else {
  defineOgImage('Saas', { title, description, headline: 'Блог' })
}
</script>

<template>
  <B24Container v-if="post">
    <B24PageHeader :title="post.title" :description="post.description">
      <template #headline>
        <B24Badge v-bind="post.badge" variant="outline" />
        <span class="text-muted">&middot;</span>
        <time class="text-muted">{{
          new Date(post.date).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })
        }}</time>
      </template>

      <div class="flex flex-wrap items-center gap-3 mt-4">
        <B24Button
          v-for="(author, index) in post.authors"
          :key="index"
          :to="author.to"
          color="air-tertiary-no-accent"
          variant="outline"
          target="_blank"
          size="sm"
        >
          <B24Avatar v-bind="author.avatar" alt="" size="2xs" />

          {{ author.name }}
        </B24Button>
      </div>
    </B24PageHeader>

    <B24Page>
      <B24PageBody>
        <ContentRenderer v-if="post" :value="post" />

        <B24Separator v-if="surround?.length" />

        <B24ContentSurround :surround="surround" />
      </B24PageBody>

      <template v-if="post?.body?.toc?.links?.length" #right>
        <B24ContentToc :links="post.body.toc.links" />
      </template>
    </B24Page>
  </B24Container>
</template>
