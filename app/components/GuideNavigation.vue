<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import type { NavigationMenuItem } from '@bxshefby/b24ui-nuxt/components/NavigationMenu.vue'
const props = defineProps<{ navigation: ContentNavigationItem[] }>()
function itemsFor(nodes: ContentNavigationItem[]): NavigationMenuItem[] {
  return nodes.map((node) => ({
    label: node.title,
    to: node.path,
    defaultOpen: true,
    children: node.children?.length ? itemsFor(node.children) : undefined,
  }))
}
const items = computed(() => itemsFor(props.navigation))
</script>
<template><B24NavigationMenu :items="items" orientation="vertical" /></template>
