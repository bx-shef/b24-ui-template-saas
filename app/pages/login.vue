<script setup lang="ts">
definePageMeta({ layout: 'auth' })
const description = 'Проверьте форму входа диспетчера на вымышленных данных.'
useSeoMeta({
  title: 'Вход',
  description,
  ogImage: 'https://saas.templates.bx-shef.by/og/login.png',
  ogTitle: 'Вход в демо · Маршрут',
  ogDescription: description,
  ogImageAlt: 'Вход в демо',
  robots: 'noindex, follow'
})
</script>

<template>
  <div class="grid gap-3 text-sm">
    <h1 class="text-3xl font-bold">Вход в демо</h1>
    <DemoAccountForm label="Проверить вход" />
    <B24Link class="text-sm" to="/signup">Создать демо-аккаунт</B24Link>
  </div>
</template>
