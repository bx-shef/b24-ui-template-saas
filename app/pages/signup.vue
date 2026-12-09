<script setup lang="ts">
definePageMeta({ layout: 'auth' })
const route = useRoute()
const { data: pricing } = await useAsyncData('pricing', () => queryCollection('pricing').first())
const plan = computed(() => pricing.value?.plans.find(item => item.title === route.query.plan))
const yearly = computed(() => route.query.cycle === 'year')
useSeoMeta({
  title: 'Регистрация · Маршрут',
  ogTitle: 'Регистрация в демо · Маршрут',
  ogDescription: 'Демонстрационная форма выездного сервиса',
  ogImageAlt: 'Регистрация в демо',
  robots: 'noindex, follow'
})
</script>

<template>
  <div class="grid gap-4">
    <h1 class="text-3xl font-bold">Регистрация в демо</h1>
    <div v-if="plan">
      <p>Тариф «{{ plan.title }}» · {{ yearly ? plan.price.year + ' за год' : plan.price.month + ' за месяц' }}</p>
      <B24Link :to="{ path: '/pricing', query: { cycle: yearly ? 'year' : 'month' } }">Изменить тариф</B24Link>
    </div>
    <DemoAccountForm
      signup
      label="Проверить регистрацию"
      @complete="trackAction('demo_signup_complete')"
    />
    <B24Link to="/login">Перейти ко входу</B24Link>
  </div>
</template>
