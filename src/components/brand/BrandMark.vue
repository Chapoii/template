<script setup lang="ts">
import { computed, useId } from 'vue'
import { BRAND_GRADIENT_STOPS, LEMNISCATE_PATH } from './paths'

const props = withDefaults(
  defineProps<{
    /** 宽度：数字按 px，字符串原样使用（如 '100%'、'3rem'） */
    size?: number | string
    /** 描边绘制动画 */
    animated?: boolean
    /** 墨晕外发光 */
    glow?: boolean
    /** 单色模式，取 currentColor，适合深/浅背景上的极简使用 */
    mono?: boolean
    /** 无障碍标签；不传则视为装饰元素 */
    label?: string
  }>(),
  { size: 48, animated: false, glow: false, mono: false, label: undefined },
)

const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
const gradientId = `mugen-ink-gradient-${uid}`
const brushId = `mugen-ink-brush-${uid}`

const width = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
const stroke = computed(() => (props.mono ? 'currentColor' : `url(#${gradientId})`))
const glowStyle = computed(() =>
  props.glow && !props.mono
    ? { filter: 'drop-shadow(0 10px 34px rgb(31 28 22 / 0.25))' }
    : undefined,
)
</script>

<template>
  <svg
    viewBox="0 0 110 60"
    fill="none"
    :style="[width ? { width } : undefined, glowStyle]"
    :class="animated ? 'mark-draw' : undefined"
    class="block h-auto shrink-0"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  >
    <defs>
      <linearGradient
        :id="gradientId"
        x1="10"
        y1="14"
        x2="100"
        y2="46"
        gradientUnits="userSpaceOnUse"
      >
        <stop
          v-for="stop in BRAND_GRADIENT_STOPS"
          :key="stop.offset"
          :offset="stop.offset"
          :stop-color="stop.color"
        />
      </linearGradient>

      <!-- 笔锋：用湍流位移让描边边缘产生手写的毛涩感 -->
      <filter
        :id="brushId"
        x="-12%"
        y="-32%"
        width="124%"
        height="164%"
        color-interpolation-filters="sRGB"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.045"
          numOctaves="3"
          seed="7"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="2.2"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>

    <path
      class="mark-path"
      :d="LEMNISCATE_PATH"
      path-length="1"
      :stroke="stroke"
      stroke-width="9"
      stroke-linecap="round"
      stroke-linejoin="round"
      :filter="`url(#${brushId})`"
    />
  </svg>
</template>
