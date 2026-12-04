<script setup lang="ts">
import type { NuxtError } from '#app'
import { ru } from '@bxshefby/b24ui-nuxt/locale'

const props = defineProps<{ error: NuxtError }>()
const title = computed(() => props.error.statusCode === 404 ? 'Страница не найдена' : 'Не удалось открыть страницу')
useHead({ htmlAttrs: { lang: 'ru' } })
useSeoMeta({ title, robots: 'noindex, follow' })

const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('docs'), {
  transform: data => data.find(item => item.path === '/docs')?.children || []
})
const { data: files } = useLazyAsyncData('search', () => queryCollectionSearchSections('docs'), {
  server: false
})
provide('navigation', navigation)
</script>

<template>
  <B24App :locale="ru">
    <AppHeader />
    <B24Container>
      <B24Error :error="error" :clear="{ label: 'На главную' }">
        <template #statusMessage>{{ title }}</template>
        <template #message>Проверьте адрес или найдите нужный раздел в документации.</template>
      </B24Error>
    </B24Container>
    <AppFooter />
    <ClientOnly>
      <LazyB24ContentSearch
        :files="files ?? []"
        :navigation="navigation ?? []"
        :links="navLinks"
        placeholder="Поиск по документации"
      />
    </ClientOnly>
  </B24App>
</template>
