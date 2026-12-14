<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

const props = withDefaults(defineProps<{ size?: 'narrow' | 'default' | 'wide' }>(), {
  size: 'default',
})

const widthClass = computed(
  () =>
    ({
      narrow: 'max-w-3xl',
      default: 'max-w-6xl',
      wide: 'max-w-7xl',
    })[props.size],
)
</script>

<template>
  <div :class="cn('mx-auto w-full px-5 sm:px-8', widthClass)">
    <slot />
  </div>
</template>
