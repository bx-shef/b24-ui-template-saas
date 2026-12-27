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
defineOgImage('Saas', { title, description, headline: 'Блог' })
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
      <B24BlogPosts class="dark:[&_img]:brightness-80"><B24BlogPost
v-for="(post, index) in posts" :key="post.path"
      :title="post.title" :description="post.description" :to="post.path" :date="post.date"
      :authors="post.authors" :badge="post.badge.label" :image="post.image"
      :orientation="index === 0 ? 'horizontal' : 'vertical'" :class="{ 'col-span-full': index === 0 }" /></B24BlogPosts>
    </B24PageBody>
  </B24Container>
</template>
