<script setup lang="ts">
const columns = [
  {
    label: 'Сервис',
    children: [
      { label: 'Тарифы', to: '/pricing' },
      { label: 'Регистрация', to: '/signup' },
    ],
  },
  {
    label: 'Материалы',
    children: [
      { label: 'Документация', to: '/docs' },
      { label: 'Блог', to: '/blog' },
      { label: 'Обновления', to: '/changelog' },
    ],
  },
  {
    label: 'Разработка',
    children: [
      { label: 'Библиотека UI', to: 'https://b24-ui.bx-shef.by/' },
      { label: 'JS SDK', to: 'https://b24-js-sdk.bx-shef.by/' },
      { label: 'Иконки', to: 'https://b24-icons.bx-shef.by/' },
    ],
  },
]
const toast = useToast()

const email = ref('')

function onSubmit() {
  email.value = ''

  toast.add({
    title: 'Заявка на подписку принята',
    description:
      'Демонстрация завершена. Для рассылки подключите почтовый сервис.',
  })
}
</script>

<template>
  <B24Separator class="h-px" />

  <B24Footer :b24ui="{ top: 'border-b border-default' }">
    <template #top>
      <B24Container>
        <B24FooterColumns :columns="columns">
          <template #right>
            <form @submit.prevent="onSubmit">
              <B24FormField
                name="email"
                label="Подписаться на обновления"
                size="lg"
              >
                <B24Input
                  v-model="email"
                  type="email"
                  required
                  class="w-full"
                  placeholder="Ваш email"
                >
                  <template #trailing>
                    <B24Button
                      type="submit"
                      size="xs"
                      color="air-tertiary-no-accent"
                      label="Подписаться"
                    />
                  </template>
                </B24Input>
              </B24FormField>
            </form>
          </template>
        </B24FooterColumns>
      </B24Container>
    </template>

    <template #left>
      <p class="text-muted text-sm">
        Маршрут · Битрикс24 UI • © {{ new Date().getFullYear() }}
      </p>
    </template>

    <template #right
      ><TemplateTools /><B24Button
        to="https://github.com/bx-shef/b24-ui-template-saas"
        label="GitHub"
        color="air-tertiary-no-accent"
      />
    </template>
  </B24Footer>
</template>
