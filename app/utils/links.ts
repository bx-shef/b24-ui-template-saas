import type { NavigationMenuItem } from '@bxshefby/b24ui-nuxt/components/NavigationMenu.vue'

export const navLinks: NavigationMenuItem[] = [{
  label: 'Документация',
  icon: 'i-bx24-outline-knowledge-base',
  to: '/docs/getting-started'
}, {
  label: 'Тарифы',
  icon: 'i-bx24-main-credit-debit-card',
  to: '/pricing'
}, {
  label: 'Блог',
  icon: 'i-bx24-outline-edit-l',
  to: '/blog'
}, {
  label: 'Обновления',
  icon: 'i-bx24-outline-clock-back',
  to: '/changelog'
}]
