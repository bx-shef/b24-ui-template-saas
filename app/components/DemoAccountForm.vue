<script setup lang="ts">
const props = defineProps<{ label: string; plan?: string; signup?: boolean }>()
const emit = defineEmits<{ complete: [] }>()
const toast = useToast()
const fields = computed(() => [
  ...(props.signup
    ? [{ name: 'name', type: 'text' as const, label: 'Имя в демо', autocomplete: 'off' }]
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
  result.value = 'Форма заполнена. Для создания учётной записи подключите сервис авторизации.'
  emit('complete')
}
const providers = ['Google', 'GitHub'].map((provider) => ({
  label: provider,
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
  <p v-if="plan">Тариф «{{ plan }}»</p>
  <B24AuthForm
    class="max-w-md"
    :fields="fields"
    :providers="providers"
    :validate="validate"
    :validate-on="[]"
    :submit="{ label, color: 'air-primary' }"
    @input="result = ''"
    @submit="complete"
  >
    <template v-if="!signup" #password-hint><B24Link to="/">Забыли пароль?</B24Link></template>
    <template #footer
      ><p>Продолжая, вы принимаете <B24Link to="/">условия использования</B24Link>.</p></template
    >
  </B24AuthForm>
  <p v-if="result" role="status">{{ result }}</p>
</template>
