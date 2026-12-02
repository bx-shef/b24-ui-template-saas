<script setup lang="ts">
const { data: page } = await useAsyncData('blog', () =>
  queryCollection('blog').first(),
)
const { data: posts } = await useAsyncData('posts', () =>
  queryCollection('posts').all(),
)

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
})
</script>

<template>
  <B24Container>
    <B24PageHeader
      v-if="page"
      :title="page.title"
      :description="page.description"
      class="py-[50px]"
    />

    <B24PageBody>
      <B24PageGrid>
        <B24PageCard
          v-for="(post, index) in posts"
          :key="post.path"
          :description="post.description"
          :orientation="index === 0 ? 'horizontal' : 'vertical'"
          class="relative"
          :class="{ 'col-span-full': index === 0 }"
        >
          <template #title
            ><NuxtLink :to="post.path" class="after:absolute after:inset-0">{{
              post.title
            }}</NuxtLink></template
          >
          <template #header
            ><img
              :src="post.image.src"
              alt=""
              class="aspect-video w-full object-cover rounded-lg"
              loading="lazy"
          ></template>
          <template #footer
            ><span
              >{{ post.badge.label }} ·
              {{ new Date(post.date).toLocaleDateString('ru-RU') }}</span
            ></template
          >
        </B24PageCard>
      </B24PageGrid>
    </B24PageBody>
  </B24Container>
</template>
