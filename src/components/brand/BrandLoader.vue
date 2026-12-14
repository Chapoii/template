<script setup lang="ts">
import { computed, useId } from 'vue'
import { cn } from '@/lib/utils'
import { LEMNISCATE_PATH } from './paths'

const props = withDefaults(
  defineProps<{
    size?: number
    /** 右侧说明文案，例如“加载中” */
    label?: string
    /** 兼容深色面板的浅色底轨 */
    tone?: 'default' | 'inverse'
  }>(),
  { size: 56, label: undefined, tone: 'default' },
)

const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
const gradientId = `mugen-loader-ink-${uid}`
const width = computed(() => `${props.size}px`)
</script>

<template>
  <div class="inline-flex items-center gap-3" role="status" aria-live="polite">
    <svg viewBox="0 0 110 60" fill="none" :style="{ width }" class="block h-auto">
      <defs>
        <linearGradient
          :id="gradientId"
          x1="10"
          y1="14"
          x2="100"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stop-color="var(--color-seal)" />
          <stop offset="1" stop-color="var(--color-cinnabar-400)" />
        </linearGradient>
      </defs>
      <path
        :d="LEMNISCATE_PATH"
        :class="cn(tone === 'inverse' ? 'text-white/20' : 'text-muted-foreground/30')"
        stroke="currentColor"
        stroke-width="6"
        stroke-linecap="round"
      />
      <path
        :d="LEMNISCATE_PATH"
        :stroke="`url(#${gradientId})`"
        class="loader-comet"
        stroke-width="7"
        stroke-linecap="round"
        stroke-dasharray="28 202"
      />
    </svg>
    <span v-if="label" class="text-sm text-muted-foreground">{{ label }}</span>
    <span class="sr-only">加载中</span>
  </div>
</template>
