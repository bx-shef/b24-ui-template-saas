<script setup lang="ts">
const { data: page } = await useAsyncData('changelog', () =>
  queryCollection('changelog').first(),
)
const { data: versions } = await useAsyncData('versions', () =>
  queryCollection('versions').order('date', 'DESC').all(),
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
      <ol
        class="mx-auto max-w-3xl space-y-9 border-s border-(--ui-color-base-30) ps-6"
      >
        <li v-for="version in versions" :key="version.path">
          <time>{{ new Date(version.date).toLocaleDateString('ru-RU') }}</time>
          <B24PageCard :title="version.title" :description="version.description"
            ><ContentRenderer :value="version"
          /></B24PageCard>
        </li>
      </ol>
    </B24PageBody>
  </B24Container>
</template>
