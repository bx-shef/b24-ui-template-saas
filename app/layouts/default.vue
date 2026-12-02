<script setup lang="ts">
import { guides, stories } from '../utils/field-guides'
const route = useRoute()
const { active, end } = useDemoSession()
const newsletterEmail = ref('')
const subscribed = ref(false)
const open = ref(false)
watch(
  () => route.fullPath,
  () => {
    open.value = false
  }
)
const links = [
  { label: 'Документация', to: '/docs' },
  { label: 'Тарифы', to: '/pricing' },
  { label: 'Блог', to: '/blog' },
  { label: 'История изменений', to: '/changelog' }
]
const guideNavigation = guides.map((guide) => ({ title: guide.title, path: '/docs/' + guide.slug }))
const guideFiles = guides.flatMap((guide) => {
  const path = '/docs/' + guide.slug
  return [
    { id: path, title: guide.title, titles: [], content: guide.description, level: 1 },
    ...guide.steps.map((step, index) => ({
      id: path + '#step-' + (index + 1),
      title: step.title,
      titles: [guide.title],
      content: step.text,
      level: 2
    }))
  ]
})
const searchLinks = [
  ...links,
  ...stories.map((story) => ({
    label: story.title,
    to: '/blog/' + story.slug,
    description: story.description
  }))
]
</script>
<template>
  <div>
    <B24Header v-model:open="open">
      <template #left><NuxtLink to="/" class="font-bold text-lg">Маршрут</NuxtLink></template>
      <B24NavigationMenu :items="links" aria-label="Разделы" />
      <template #right
        ><B24ContentSearchButton collapsed label="Поиск по сайту" /><B24ColorModeButton /><B24Button
          v-if="active"
          label="Выйти из демо"
          @click="end" /><B24Button
          v-else
          class="hidden sm:inline-flex"
          label="Вход"
          to="/login"
          color="air-tertiary-no-accent" /><B24Button
          v-if="!active"
          label="Регистрация"
          to="/signup"
          color="air-primary"
      /></template>
      <template #body
        ><B24NavigationMenu
          :items="links"
          orientation="vertical"
          aria-label="Разделы"
          @click="open = false" />
        <B24NavigationMenu
          v-if="route.path.startsWith('/docs')"
          :items="guideNavigation.map((item) => ({ label: item.title, to: item.path }))"
          orientation="vertical"
          aria-label="Инструкции"
          @click="open = false" />
        <B24Button v-if="!active" label="Вход" to="/login"
      /></template>
    </B24Header>
    <B24ContentSearch
      :files="guideFiles"
      :navigation="guideNavigation"
      :links="searchLinks"
      title="Поиск по сайту"
      placeholder="Инструкция, статья или раздел"
    />
    <slot />
    <B24Separator />
    <B24Footer>
      <template #top
        ><B24Container>
          <B24FooterColumns :columns="[{ label: 'Диспетчерская', children: links }]">
            <template #right>
              <form class="grid gap-2" @submit.prevent="subscribed = true">
                <label
                  >Email для демонстрационной рассылки
                  <B24Input
                    v-model="newsletterEmail"
                    type="email"
                    required
                    @update:model-value="subscribed = false"
                /></label>
                <B24Button type="submit" label="Подписаться" />
                <p v-if="subscribed" role="status">
                  Демо-подписка подтверждена в браузере. Письма не отправляются.
                </p>
              </form>
            </template>
          </B24FooterColumns>
        </B24Container></template
      >
      <template #left><span>Маршрут · Выездной сервис</span></template>
      <template #right
        ><nav aria-label="Ресурсы" class="flex flex-wrap items-center gap-3">
          <B24Link to="https://www.bitrix24.ru/features/tasks/flow/">Потоки задач Битрикс24</B24Link>
          <B24Link to="https://chat.templates.bx-shef.by/">Другой пример: Стол сервиса</B24Link>
          <B24Link to="https://github.com/bx-shef/b24-ui-template-saas">GitHub</B24Link>
        </nav>
        <TemplateTools
      /></template>
    </B24Footer>
  </div>
</template>
