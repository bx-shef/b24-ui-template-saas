<script setup lang="ts">
const serviceIcons: Record<string, string> = {
  Битрикс24: 'i-bx24-common-service-bitrix24',
  CRM: 'i-bx24-common-service-crm',
  Задачи: 'i-bx24-outline-task',
  Календарь: 'i-bx24-outline-calendar',
  Диск: 'i-bx24-main-disk',
}

const { data: page } = await useAsyncData('pricing', () =>
  queryCollection('pricing').first(),
)

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
})

const route = useRoute()
// Страница собрана заранее без параметров адреса: при прямой загрузке период из ссылки
// выставляется после гидратации, иначе разметка «Месяц» остаётся на экране.
const fromLink = () => (route.query.cycle === 'year' ? '1' : '0')
const isYearly = ref(import.meta.client && !useNuxtApp().isHydrating ? fromLink() : '0')
onMounted(() => {
  isYearly.value = fromLink()
  watch(isYearly, () => trackAction('pricing_cycle_change'))
})

const items = ref([
  {
    label: 'Месяц',
    value: '0',
  },
  {
    label: 'Год',
    value: '1',
  },
])
defineOgImage('Saas', { title, description, headline: 'Тарифы' })
</script>

<template>
  <div v-if="page">
    <B24PageHero :b24ui="{ container: 'py-10 sm:py-14 lg:py-16', title: 'text-[32px] sm:text-[44px] leading-tight' }" :title="page.title" :description="page.description">
      <template #links>
        <B24Tabs
          v-model="isYearly"
          :items="items"
          color="air-primary"
          size="md"
          class="billing-cycle w-56"
          :b24ui="{
            list: 'border-0 bg-muted rounded-xl p-1',
            indicator: 'hidden',
            trigger: 'w-1/2 min-h-11 rounded-lg',
          }"
        />
      </template>
    </B24PageHero>

    <B24Container>
      <B24PricingPlans class="service-plans">
        <B24PricingPlan
          v-for="plan in page.plans" :key="plan.title"
          :title="plan.title" :description="plan.description" :features="plan.features" :highlight="plan.highlight"
          :price="isYearly === '1' ? plan.price.year : plan.price.month" :billing-cycle="isYearly === '1' ? '/год' : '/мес'"
          :button="{ label: plan.button.label, color: plan.highlight ? 'air-primary' : 'air-secondary', to: { path: '/signup', query: { plan: plan.title, cycle: isYearly === '1' ? 'year' : 'month' } }, onClick: () => trackAction('plan_select') }" />
      </B24PricingPlans>
    </B24Container>

    <B24PageSection :b24ui="{ container: 'py-10 sm:py-12 lg:py-16' }" :title="page.logos.title">
      <B24PageLogos>
        <span v-for="service in page.logos.icons" :key="service" class="inline-flex items-center gap-2">
          <B24Icon v-if="serviceIcons[service]" :name="serviceIcons[service]" aria-hidden="true" class="size-7" />
          {{ service }}
        </span>
      </B24PageLogos>
    </B24PageSection>

    <B24PageSection :b24ui="{ container: 'py-10 sm:py-12 lg:py-16' }" :title="page.faq.title" :description="page.faq.description">
      <B24Accordion
        :items="page.faq.items"
        :unmount-on-hide="false"
        :default-value="['0']"
        type="multiple"
        class="max-w-3xl mx-auto"
        :b24ui="{
          trigger: 'text-base text-highlighted',
          body: 'text-base text-muted',
        }"
      />
    </B24PageSection>
  </div>
</template>
