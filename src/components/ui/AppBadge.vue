<script setup lang="ts">
import { cva } from 'class-variance-authority'
import { computed } from 'vue'
import { cn } from '@/lib/utils'

type BadgeTone = 'ink' | 'cinnabar' | 'neutral'
type BadgeVariant = 'soft' | 'solid' | 'outline'
type BadgeSize = 'sm' | 'md'

const props = withDefaults(
  defineProps<{
    tone?: BadgeTone
    variant?: BadgeVariant
    size?: BadgeSize
    /** 显示前置状态方点 */
    dot?: boolean
  }>(),
  { tone: 'ink', variant: 'soft', size: 'sm', dot: false },
)

const badge = cva('inline-flex items-center gap-1.5 rounded-sm font-medium whitespace-nowrap', {
  variants: {
    tone: {
      ink: '',
      cinnabar: '',
      neutral: '',
    },
    variant: {
      soft: '',
      solid: '',
      outline: 'bg-transparent',
    },
    size: {
      sm: 'px-2.5 py-1 text-[0.66rem] tracking-[0.14em] uppercase',
      md: 'px-3 py-1.5 text-xs tracking-[0.06em]',
    },
  },
  compoundVariants: [
    {
      tone: 'ink',
      variant: 'soft',
      class: 'bg-ink-900/10 text-ink-700 dark:bg-ink-100/10 dark:text-ink-200',
    },
    {
      tone: 'ink',
      variant: 'solid',
      class: 'bg-ink-900 text-ink-50 dark:bg-ink-100 dark:text-ink-950',
    },
    {
      tone: 'ink',
      variant: 'outline',
      class: 'border border-ink-900/25 text-ink-700 dark:border-ink-100/25 dark:text-ink-200',
    },
    {
      tone: 'cinnabar',
      variant: 'soft',
      class: 'bg-seal/10 text-cinnabar-700 dark:text-cinnabar-300',
    },
    {
      tone: 'cinnabar',
      variant: 'solid',
      class: 'bg-seal-solid text-seal-foreground',
    },
    {
      tone: 'cinnabar',
      variant: 'outline',
      class: 'border border-seal/40 text-cinnabar-700 dark:text-cinnabar-300',
    },
    {
      tone: 'neutral',
      variant: 'soft',
      class: 'bg-muted text-muted-foreground',
    },
    {
      tone: 'neutral',
      variant: 'solid',
      class: 'bg-foreground text-background',
    },
    {
      tone: 'neutral',
      variant: 'outline',
      class: 'border border-border text-muted-foreground',
    },
  ],
  defaultVariants: { tone: 'ink', variant: 'soft', size: 'sm' },
})

const dotColor = computed(
  () =>
    ({
      ink: 'bg-ink-600 dark:bg-ink-300',
      cinnabar: 'bg-seal',
      neutral: 'bg-muted-foreground',
    })[props.tone],
)

const classes = computed(() =>
  cn(badge({ tone: props.tone, variant: props.variant, size: props.size })),
)
</script>

<template>
  <span :class="classes">
    <span v-if="dot" :class="cn('size-1 rounded-[1px]', dotColor)" aria-hidden="true" />
    <slot />
  </span>
</template>
