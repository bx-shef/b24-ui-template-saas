<script setup lang="ts">
const props = defineProps<{ label: string; signup?: boolean }>()
const emit = defineEmits<{ complete: [] }>()
const toast = useToast()
const fields = computed(() => [
  ...(props.signup
    ? [{ name: 'name', type: 'text' as const, label: 'Имя в демо', autocomplete: 'off', eagerValidation: true }]
    : []),
  { name: 'email', type: 'email' as const, label: 'Email', autocomplete: 'off' },
  { name: 'password', type: 'password' as const, label: 'Демо-пароль', autocomplete: 'off' },
  ...(props.signup
    ? []
    : [
        {
          name: 'remember',
          type: 'checkbox' as const,
          variant: 'list' as const,
          label: 'Запомнить меня'
        }
      ])
])
const result = ref('')
function complete() {
  result.value = 'Форма заполнена. Проверка завершена. Демо не создаёт учётную запись и не отправляет письмо.'
  emit('complete')
}
const providers = ['Google', 'GitHub'].map((provider) => ({
  label: provider,
  color: 'air-secondary' as const,
  size: 'lg' as const,
  class: 'demo-provider',
  icon: provider === 'Google' ? 'i-bx24-common-service-google' : 'i-bx24-social-github',
  // Знак «G» занимает малую часть поля 42×42 (nuxt-ui-map), поэтому у Google значок на шаг крупнее
  b24ui: provider === 'Google' ? { leadingIcon: 'size-7' } : undefined,
  onClick: () => toast.add({ title: provider, description: 'Пример входа через ' + provider })
}))
function validate(values: Record<string, unknown>) {
  const errors = []
  if (props.signup && !String(values.name ?? '').trim())
    errors.push({ name: 'name', message: 'Укажите имя для демонстрации.' })
  if (!/^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/.test(String(values.email ?? '').trim())) {
    errors.push({ name: 'email', message: 'Укажите корректный email.' })
  }
  if (String(values.password ?? '').length < 8) {
    errors.push({ name: 'password', message: 'Введите не менее 8 символов.' })
  }
  return errors
}
</script>
<template>
  <p>Для проверки формы введите вымышленные данные. Оплата и создание учётной записи отключены.</p>
  <B24AuthForm
    class="max-w-md"
    :fields="fields"
    :b24ui="{ providers: 'grid grid-cols-2 gap-2' }"
    :providers="providers"
    :validate="validate"
    :validate-on="['input']"
    novalidate
    :submit="{ label, color: 'air-primary', size: 'lg' }"
    @input="result = ''"
    @submit="complete"
  />
  <p v-if="result" role="status">{{ result }}</p>
</template>
