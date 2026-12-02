<script setup lang="ts">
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

const isYearly = ref('0')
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
          size="xs"
          class="w-48"
          :b24ui="{
            list: 'ring ring-accented rounded-full',
            indicator: 'rounded-full',
            trigger: 'w-1/2',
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
        <span v-for="service in page.logos.icons" :key="service">{{
          service
        }}</span>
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
