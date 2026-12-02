<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')
</script>

<template>
  <div>
    <AppHeader />

    <B24Main>
      <B24Container>
        <B24Page>
          <template #left>
            <B24PageAside>
              <template #top>
                <B24ContentSearchButton :collapsed="false" />
              </template>

              <B24ContentNavigation
                :navigation="navigation ?? []"
                highlight
              />
            </B24PageAside>
          </template>

          <slot />
        </B24Page>
      </B24Container>
    </B24Main>

    <AppFooter />
  </div>
</template>
