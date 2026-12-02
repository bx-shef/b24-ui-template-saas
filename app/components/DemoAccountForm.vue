<script setup lang="ts">
const props = defineProps<{ label: string; plan?: string; signup?: boolean }>()
const emit = defineEmits<{ complete: [] }>()
const { start } = useDemoSession()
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
          label: 'Запомнить демосеанс на этом устройстве'
        }
      ])
])
const result = ref('')
const recovery = ref(false)
const recoveryEmail = ref('')
const recoveryDone = ref(false)
function complete(event: { data: Record<string, unknown> }) {
  if (result.value) return
  start(event.data.remember === true)
  result.value = 'Демосеанс открыт. Данные остались в браузере.'
  emit('complete')
}
const providers = ['Google', 'GitHub'].map((provider) => ({
  label: provider + ' · демо',
  onClick: () => {
    start()
    result.value = 'Демосеанс через ' + provider + ' открыт локально.'
    emit('complete')
  }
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
    <template v-if="!signup" #password-hint
      ><B24Button
        type="button"
        label="Забыли пароль?"
        size="xs"
        color="air-tertiary-no-accent"
        @click="recovery = !recovery"
    /></template>
  </B24AuthForm>
  <section v-if="recovery" aria-label="Восстановление доступа">
    <form class="grid gap-2" @submit.prevent="recoveryDone = true">
      <label
        >Email для восстановления
        <B24Input
          v-model="recoveryEmail"
          type="email"
          required
          @update:model-value="recoveryDone = false"
      /></label>
      <B24Button type="submit" label="Проверить восстановление" />
      <p v-if="recoveryDone" role="status">
        Демо-запрос проверен. Для отправки письма нужен сервис авторизации.
      </p>
    </form>
  </section>
  <template v-if="result">
    <p role="status">{{ result }}</p>
    <B24Button to="/" label="Открыть диспетчерскую" color="air-primary" />
  </template>
</template>
