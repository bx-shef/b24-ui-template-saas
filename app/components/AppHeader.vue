<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const route = useRoute()

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

const { open: searchOpen } = useContentSearch()

const open = ref(false)

const isDocs = computed(
  () => route.path === '/docs' || route.path.startsWith('/docs/'),
)

// Both modals portal to `body` with no z-index, so after a client-side layout
// change the menu can end up painted over the search
watch(searchOpen, (value) => {
  if (value) {
    trackAction('docs_search')
    open.value = false
  }
})

const items = computed(() => [
  {
    label: 'Документация',
    icon: 'i-bx24-outline-knowledge-base',
    to: '/docs',
    active: isDocs.value,
  },
  {
    label: 'Тарифы',
    icon: 'i-bx24-main-credit-debit-card',
    to: '/pricing',
  },
  {
    label: 'Блог',
    icon: 'i-bx24-outline-edit-l',
    to: '/blog',
  },
  {
    label: 'Обновления',
    icon: 'i-bx24-outline-clock-back',
    to: '/changelog',
  },
])
</script>

<template>
  <B24Header v-model:open="open">
    <template #left>
      <NuxtLink
        to="/"
        class="focus-visible:outline-3 outline-primary/25 rounded-md p-1 -ms-1"
      >
        <strong class="text-xl">Маршрут</strong>
      </NuxtLink>

      <TemplateTools class="hidden sm:block" />
    </template>

    <B24NavigationMenu aria-label="Основные разделы" :items="items" />

    <template #right>
      <B24ColorModeButton />


      <B24ContentSearchButton :collapsed="true" aria-label="Поиск по сайту" />

      <B24Button
        color="air-tertiary-no-accent"
        to="/login"
        label="Вход"
        icon="i-bx24-outline-log-in"
        class="lg:hidden"
      />

      <B24Button
        label="Войти"
        color="air-tertiary-no-accent"
        to="/login"
        class="hidden lg:inline-flex"
      />

      <B24Button
        label="Регистрация"
        trailing-icon="i-bx24-outline-arrow-right-l"
        color="air-primary"
        size="lg"
        class="hidden lg:inline-flex"
        to="/signup"
      />
    </template>

    <template #body>
      <TemplateTools class="mb-3 sm:hidden" />
      <B24NavigationMenu
        aria-label="Основные разделы"
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />

      <template v-if="isDocs">
        <B24Separator class="my-6" />

        <B24ContentNavigation :navigation="navigation ?? []" highlight />
      </template>

      <B24Separator class="my-6" />

      <B24Button
        label="Войти"
        color="air-tertiary-no-accent"
        to="/login"
        block
        class="mb-3"
      />
      <B24Button
        label="Регистрация"
        trailing-icon="i-bx24-outline-arrow-right-l"
        color="air-primary"
        size="lg"
        to="/signup"
        block
      />
    </template>
  </B24Header>
</template>
