<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

const props = withDefaults(
  defineProps<{
    as?: string
    padding?: 'none' | 'sm' | 'md' | 'lg'
    /** 悬停时纸面上浮、墨线加深 */
    interactive?: boolean
  }>(),
  { as: 'div', padding: 'md', interactive: false },
)

const paddingClass = computed(
  () =>
    ({
      none: '',
      sm: 'p-5',
      md: 'p-6 sm:p-8',
      lg: 'p-8 sm:p-10',
    })[props.padding],
)
</script>

<template>
  <component
    :is="as"
    :class="
      cn(
        'relative rounded-sm border border-border bg-card text-card-foreground shadow-ink',
        paddingClass,
        interactive &&
          'transition-all duration-300 ease-mugen hover:-translate-y-0.5 hover:border-ink-400/60 hover:shadow-wash',
      )
    "
  >
    <slot />
  </component>
</template>
