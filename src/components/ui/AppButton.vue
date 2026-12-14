<script setup lang="ts">
import { cva } from 'class-variance-authority'
import { computed, useAttrs } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import { cn } from '@/lib/utils'

defineOptions({ inheritAttrs: false })

type ButtonVariant = 'primary' | 'seal' | 'secondary' | 'outline' | 'ghost' | 'link'
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: ButtonSize
    type?: 'button' | 'submit' | 'reset'
    /** 站内路由跳转，渲染为 RouterLink */
    to?: RouteLocationRaw
    /** 外部链接，渲染为 <a> */
    href?: string
    target?: string
    rel?: string
    loading?: boolean
    disabled?: boolean
    block?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
    to: undefined,
    href: undefined,
    target: undefined,
    rel: undefined,
    loading: false,
    disabled: false,
    block: false,
  },
)

const base = cva(
  'inline-flex items-center justify-center gap-2 rounded-sm font-medium tracking-[0.06em] whitespace-nowrap transition-all duration-200 ease-mugen disabled:pointer-events-none disabled:opacity-55 aria-disabled:pointer-events-none aria-disabled:opacity-55',
  {
    variants: {
      variant: {
        primary:
          'bg-foreground text-background shadow-ink hover:-translate-y-0.5 hover:bg-foreground/90 active:translate-y-0',
        seal: 'bg-seal-solid text-seal-foreground shadow-seal hover:-translate-y-0.5 hover:bg-cinnabar-700 active:translate-y-0',
        secondary: 'bg-muted text-foreground hover:bg-ink-200/70 dark:hover:bg-ink-800/60',
        outline:
          'border border-ink-900/20 bg-transparent text-foreground hover:border-seal/50 hover:text-seal dark:border-ink-100/25 dark:hover:text-cinnabar-300',
        ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
        link: 'text-seal underline-offset-4 hover:underline dark:text-cinnabar-300',
      },
      size: {
        sm: 'h-9 px-4 text-[0.8rem]',
        md: 'h-11 px-6 text-sm',
        lg: 'h-12 px-8 text-[0.95rem]',
        icon: 'size-11 p-0',
      },
      block: {
        true: 'w-full',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md', block: false },
  },
)

const attrs = useAttrs()
const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'))
const isLink = computed(() => Boolean(props.to || props.href))
const isInactive = computed(() => props.disabled || props.loading)

const classes = computed(() =>
  cn(base({ variant: props.variant, size: props.size, block: props.block }), attrs.class),
)

const restAttrs = computed(() =>
  Object.fromEntries(Object.entries(attrs).filter(([key]) => key !== 'class')),
)

const linkAttrs = computed(() => {
  if (props.to) return { to: props.to }
  return {
    href: props.href,
    target: props.target,
    rel: props.rel ?? (props.target === '_blank' ? 'noopener noreferrer' : undefined),
  }
})

/** 链接形态的禁用态：阻止跳转，保持与 button[disabled] 一致的行为 */
function handleClick(event: MouseEvent): void {
  if (isLink.value && isInactive.value) event.preventDefault()
}
</script>

<template>
  <component
    :is="tag"
    v-bind="{ ...restAttrs, ...linkAttrs }"
    :class="classes"
    :type="isLink ? undefined : type"
    :disabled="isLink ? undefined : isInactive"
    :aria-disabled="isLink && isInactive ? 'true' : undefined"
    :aria-busy="loading ? 'true' : undefined"
    :tabindex="isLink && isInactive ? -1 : undefined"
    @click="handleClick"
  >
    <span
      v-if="loading"
      class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden="true"
    />
    <slot />
  </component>
</template>
