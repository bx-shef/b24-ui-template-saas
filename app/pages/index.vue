<script setup lang="ts">
import TaskIcon from '@bitrix24/b24icons-vue/outline/TaskIcon'
import CalendarIcon from '@bitrix24/b24icons-vue/outline/CalendarIcon'
import GroupIcon from '@bitrix24/b24icons-vue/outline/GroupIcon'
import DocumentUpdateIcon from '@bitrix24/b24icons-vue/outline/DocumentUpdateIcon'
import BoxIcon from '@bitrix24/b24icons-vue/outline/BoxIcon'
import CheckListIcon from '@bitrix24/b24icons-vue/outline/CheckListIcon'
const featureIcons = [
  TaskIcon,
  CalendarIcon,
  GroupIcon,
  DocumentUpdateIcon,
  BoxIcon,
  CheckListIcon,
]
const { data: page } = await useAsyncData('index', () =>
  queryCollection('index').first(),
)

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

const heroTitle = computed(() => {
  const title = page.value?.title || ''
  const highlight = page.value?.hero.highlight
  const index = highlight ? title.indexOf(highlight) : -1

  if (!highlight || index === -1) {
    return
  }

  return {
    before: title.slice(0, index),
    highlight,
    after: title.slice(index + highlight.length),
  }
})

useSeoMeta({
  titleTemplate: '',
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  ogImage: 'https://saas.templates.bx-shef.by/og.png',
})
</script>

<template>
  <div v-if="page">
    <B24PageHero
      :title="page.title"
      :description="page.description"
      :links="page.hero.links"
    >
      <template #top>
        <HeroBackground />
      </template>

      <template v-if="heroTitle" #title>
        {{ heroTitle.before
        }}<span class="text-(--ui-color-accent-main-primary)">{{
          heroTitle.highlight
        }}</span
        >{{ heroTitle.after }}
      </template>

      <PromotionalVideo />
    </B24PageHero>

    <B24PageSection
      v-for="(section, index) in page.sections"
      :key="index"
      :title="section.title"
      :description="section.description"
      :orientation="section.orientation"
      :reverse="section.reverse"
      :features="
        section.features.map((feature, i) => ({
          ...feature,
          icon: featureIcons[i + index * 3],
        }))
      "
    >
      <B24PageCard
        ><img
          :src="
            index === 0
              ? '/media/first-contact.jpg'
              : '/media/signed-work-order.jpg'
          "
          :alt="section.title"
          class="w-full rounded-lg"
          loading="lazy"
      ></B24PageCard>
    </B24PageSection>

    <B24PageSection
      :title="page.features.title"
      :description="page.features.description"
    >
      <B24PageGrid>
        <B24PageCard
          v-for="(item, index) in page.features.items"
          :key="index"
          v-bind="item"
          :icon="featureIcons[index]"
          spotlight
        />
      </B24PageGrid>
    </B24PageSection>

    <B24PageSection
      id="testimonials"
      :headline="page.testimonials.headline"
      :title="page.testimonials.title"
      :description="page.testimonials.description"
    >
      <B24PageColumns class="xl:columns-4">
        <B24PageCard
          v-for="(testimonial, index) in page.testimonials.items"
          :key="index"
          :description="testimonial.quote"
          :b24ui="{
            description:
              'before:content-[open-quote] after:content-[close-quote]',
          }"
        >
          <template #footer>
            <B24User v-bind="testimonial.user" size="lg" />
          </template>
        </B24PageCard>
      </B24PageColumns>
    </B24PageSection>

    <B24Separator />

    <B24PageCTA v-bind="page.cta" class="overflow-hidden">
      <LazyStarsBg />
    </B24PageCTA>
  </div>
</template>
