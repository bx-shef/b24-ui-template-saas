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
defineOgImage('Saas', { title, description, headline: 'Обновления' })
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
      <B24ChangelogVersions :indicator="false">
        <B24ChangelogVersion
          v-for="version in versions"
          :key="version.path"
          :indicator="false"
          :title="version.title"
          :description="version.description"
          :date="version.date"
        >
          <template #body><ContentRenderer :value="version" /></template>
        </B24ChangelogVersion>
      </B24ChangelogVersions>
    </B24PageBody>
  </B24Container>
</template>
