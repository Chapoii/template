<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg'
    /** 无障碍标签 */
    label?: string
    /** 微微倾斜，模拟手工钤印 */
    rotate?: boolean
  }>(),
  { size: 'md', label: '无限印章', rotate: false },
)

const sizeClass = computed(
  () =>
    ({
      sm: 'size-9 gap-px text-[0.58rem]',
      md: 'size-12 gap-0.5 text-[0.7rem]',
      lg: 'size-16 gap-1 text-[0.9rem]',
    })[props.size],
)
</script>

<template>
  <span
    :class="
      cn(
        'inline-flex shrink-0 flex-col items-center justify-center rounded-[2px] border-[1.5px] border-cinnabar-700 bg-seal-solid font-serif leading-none tracking-[0.16em] text-seal-foreground shadow-seal select-none',
        sizeClass,
        rotate && '-rotate-3',
      )
    "
    role="img"
    :aria-label="label"
  >
    <span aria-hidden="true">無</span>
    <span aria-hidden="true">限</span>
  </span>
</template>
