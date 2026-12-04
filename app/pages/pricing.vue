<script setup lang="ts">
import type { Component } from 'vue'
import Bitrix24Icon from '@bitrix24/b24icons-vue/common-service/Bitrix24Icon'
import CrmIcon from '@bitrix24/b24icons-vue/common-service/CrmIcon'
import TaskIcon from '@bitrix24/b24icons-vue/outline/TaskIcon'
import CalendarIcon from '@bitrix24/b24icons-vue/outline/CalendarIcon'
import DiskIcon from '@bitrix24/b24icons-vue/main/DiskIcon'

const serviceIcons: Record<string, Component> = {
  Битрикс24: Bitrix24Icon,
  CRM: CrmIcon,
  Задачи: TaskIcon,
  Календарь: CalendarIcon,
  Диск: DiskIcon,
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
const isYearly = ref(route.query.cycle === 'year' ? '1' : '0')
watch(isYearly, () => trackAction('pricing_cycle_change'))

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
    <B24PageHero :title="page.title" :description="page.description">
      <template #links>
        <B24Tabs
          v-model="isYearly"
          :items="items"
          color="air-primary"
          size="md"
          class="w-56"
          :b24ui="{
            list: 'ring ring-accented rounded-full',
            indicator: 'rounded-full',
            trigger: 'w-1/2 min-h-11',
          }"
        />
      </template>
    </B24PageHero>

    <B24Container>
      <B24PricingPlans scale>
        <B24PricingPlan
v-for="plan in page.plans" :key="plan.title"
          :title="plan.title" :description="plan.description" :features="plan.features" :highlight="plan.highlight"
          :price="isYearly === '1' ? plan.price.year : plan.price.month" :billing-cycle="isYearly === '1' ? '/год' : '/мес'"
          :button="{ label: plan.button.label, color: 'air-primary', to: { path: '/signup', query: { plan: plan.title, cycle: isYearly === '1' ? 'year' : 'month' } }, onClick: () => trackAction('plan_select') }" />
      </B24PricingPlans>
    </B24Container>

    <B24PageSection :title="page.logos.title">
      <B24PageLogos>
        <span v-for="service in page.logos.icons" :key="service" class="inline-flex items-center gap-2">
          <component :is="serviceIcons[service]" v-if="serviceIcons[service]" aria-hidden="true" class="size-7" />
          {{ service }}
        </span>
      </B24PageLogos>
    </B24PageSection>

    <B24PageSection :title="page.faq.title" :description="page.faq.description">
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
