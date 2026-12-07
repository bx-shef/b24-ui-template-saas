<template>
  <main class="min-h-dvh flex flex-col items-center gap-4 px-4 py-4 sm:px-8 sm:py-8">
    <B24Button
      to="/"
      label="На главную"
      icon="i-bx24-outline-chevron-left-l"
      size="md"
      color="air-tertiary-no-accent"
      class="self-start rounded-full"
    />
    <B24PageCard class="my-auto w-full max-w-sm">
      <slot />
    </B24PageCard>
  </main>
</template>
