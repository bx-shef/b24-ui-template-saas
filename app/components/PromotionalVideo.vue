<template>
  <div class="relative">
    <B24PageCard class="rounded-2xl"
      ><video
        class="aspect-video w-full rounded-xl bg-black dark:paused:brightness-80"
        controls
        playsinline
        preload="none"
        :poster="'/tour.jpg'"
        aria-label="Обзор сервиса Маршрут"
      >
        <source :src="'/tour.webm'" type="video/webm" ></video
    ></B24PageCard>
  </div>
</template>
