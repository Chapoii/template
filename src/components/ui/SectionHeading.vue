<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

const props = withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    description?: string
    align?: 'left' | 'center'
    as?: 'h2' | 'h3'
  }>(),
  { align: 'left', as: 'h2' },
)

const alignClass = computed(() =>
  props.align === 'center' ? 'items-center text-center' : 'items-start',
)
</script>

<template>
  <div :class="cn('flex max-w-2xl flex-col gap-4', alignClass)">
    <span
      v-if="eyebrow"
      class="inline-flex items-center gap-2 text-[0.7rem] font-medium tracking-[0.3em] text-seal uppercase"
    >
      <span class="size-1.5 rounded-[1px] bg-seal" aria-hidden="true" />
      {{ eyebrow }}
    </span>
    <component :is="as" class="text-headline text-foreground">{{ title }}</component>
    <p v-if="description" class="text-base leading-relaxed text-muted-foreground">
      {{ description }}
    </p>
  </div>
</template>
