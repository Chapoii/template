<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { cn } from '@/lib/utils'
import BrandMark from './BrandMark.vue'

const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg'
    /** 是否显示英文名 MUGEN */
    subtitle?: boolean
    animated?: boolean
    mono?: boolean
    /** 是否包裹为跳转首页的链接 */
    link?: boolean
  }>(),
  { size: 'md', subtitle: true, animated: false, mono: false, link: true },
)

const markSize = computed(() => ({ sm: 30, md: 40, lg: 58 })[props.size])
const wordmarkClass = computed(
  () => ({ sm: 'text-base', md: 'text-xl', lg: 'text-3xl' })[props.size],
)
const subtitleClass = computed(
  () => ({ sm: 'text-[0.46rem]', md: 'text-[0.52rem]', lg: 'text-[0.6rem]' })[props.size],
)
const tag = computed(() => (props.link ? RouterLink : 'div'))
</script>

<template>
  <component
    :is="tag"
    v-bind="link ? { to: '/' } : {}"
    class="group inline-flex items-center gap-3 rounded-sm outline-offset-4"
    aria-label="Mugen 无限 · 返回首页"
  >
    <BrandMark
      :size="markSize"
      :animated="animated"
      :mono="mono"
      class="transition-transform duration-500 ease-mugen group-hover:-rotate-2"
    />
    <span class="flex flex-col gap-1">
      <span
        :class="cn('leading-none font-medium tracking-[0.26em] text-foreground', wordmarkClass)"
        aria-hidden="true"
      >
        無限
      </span>
      <span
        v-if="subtitle"
        :class="cn('leading-none tracking-[0.38em] text-muted-foreground uppercase', subtitleClass)"
        aria-hidden="true"
      >
        Mugen
      </span>
    </span>
  </component>
</template>
