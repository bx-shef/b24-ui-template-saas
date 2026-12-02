<template>
  <div class="h-screen flex items-center justify-center px-4">
    <B24Button

      to="/"
      label="← На главную"
      size="md"
      color="air-tertiary-no-accent"

      class="absolute left-8 top-8 rounded-full z-10"
    />

    <B24PageCard

      class="max-w-sm w-full"
    >
      <slot />
    </B24PageCard>
  </div>
</template>
