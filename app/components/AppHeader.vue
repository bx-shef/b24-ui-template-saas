<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const route = useRoute()
const { active, end } = useDemoSession()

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
    to: '/docs',
    active: isDocs.value,
  },
  {
    label: 'Тарифы',
    to: '/pricing',
  },
  {
    label: 'Блог',
    to: '/blog',
  },
  {
    label: 'Обновления',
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

    <B24NavigationMenu :items="items" />

    <template #right>
      <B24ColorModeButton />
      <B24Button
        v-if="active"
        label="Выйти из демо"
        color="air-secondary"
        @click="end"
      />

      <B24ContentSearchButton :collapsed="true" aria-label="Поиск по сайту" />

      <B24Button
        v-if="!active"
        color="air-tertiary-no-accent"
        to="/login"
        label="Вход"
        class="lg:hidden"
      />

      <B24Button
        v-if="!active"
        label="Войти"
        color="air-tertiary-no-accent"
        to="/login"
        class="hidden lg:inline-flex"
      />

      <B24Button
        v-if="!active"
        label="Регистрация"
        color="air-primary"
        class="hidden lg:inline-flex"
        to="/signup"
      />
    </template>

    <template #body>
      <TemplateTools class="mb-3 sm:hidden" />
      <B24NavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />

      <template v-if="isDocs">
        <B24Separator class="my-6" />

        <GuideNavigation :navigation="navigation ?? []" highlight />
      </template>

      <B24Separator class="my-6" />

      <B24Button
        v-if="!active"
        label="Войти"
        color="air-tertiary-no-accent"
        to="/login"
        block
        class="mb-3"
      />
      <B24Button
        v-if="!active"
        label="Регистрация"
        color="air-primary"
        to="/signup"
        block
      />
    </template>
  </B24Header>
</template>
