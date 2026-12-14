<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'hero' | 'section' }>(), { variant: 'hero' })
</script>

<template>
  <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <div class="absolute inset-0 bg-paper" />
    <div class="absolute inset-0 bg-grid mask-radial opacity-60" />

    <!-- 墨晕 -->
    <div
      class="absolute -top-[30%] left-1/2 size-[46rem] -translate-x-1/2 animate-drift rounded-full bg-ink-wash blur-3xl"
    />
    <div
      class="absolute top-[16%] -right-[18%] size-[34rem] animate-drift rounded-full bg-ink-wash blur-3xl [animation-delay:-12s]"
    />
    <div
      class="absolute -bottom-[26%] -left-[14%] size-[32rem] animate-drift rounded-full bg-ink-wash blur-3xl [animation-delay:-20s]"
    />

    <!-- 朱砂日 -->
    <div
      v-if="variant === 'hero'"
      class="absolute top-20 right-[12%] size-24 rounded-full bg-seal/10 blur-xl"
    />

    <!-- 远山 -->
    <svg
      v-if="variant === 'hero'"
      class="absolute inset-x-0 bottom-0 h-56 w-full text-ink-900 opacity-[0.07] dark:text-ink-100 dark:opacity-[0.06]"
      viewBox="0 0 1200 240"
      preserveAspectRatio="none"
    >
      <path
        d="M0 240V160c68-26 108-4 166-34 66-34 104 8 166-18 70-30 108 10 176-16 74-28 112 12 182-14 68-26 110 10 178-16 62-24 104 2 152-16v170Z"
        fill="currentColor"
      />
      <path
        d="M0 240v-56c70-18 116 6 182-12 74-20 114 6 186-12 76-20 118 8 192-8 72-16 116 8 186-6 56-12 96 4 154-8 40-8 68 2 100-6v108Z"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>

    <!-- 宣纸颗粒 -->
    <div
      class="absolute inset-0 bg-noise opacity-[0.05] mix-blend-multiply dark:opacity-[0.035] dark:mix-blend-screen"
    />
  </div>
</template>
