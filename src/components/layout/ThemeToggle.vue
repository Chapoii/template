<script setup lang="ts">
import { Monitor, Moon, Sun } from '@lucide/vue'
import { computed } from 'vue'
import { useThemeStore } from '@/stores/theme'

const theme = useThemeStore()

const icon = computed(
  () =>
    ({
      light: Sun,
      dark: Moon,
      system: Monitor,
    })[theme.mode],
)

const label = computed(
  () =>
    ({
      light: '浅色',
      dark: '深色',
      system: '跟随系统',
    })[theme.mode],
)
</script>

<template>
  <button
    type="button"
    class="inline-flex size-10 items-center justify-center rounded-sm border border-ink-900/20 text-muted-foreground transition-colors duration-200 hover:border-seal/50 hover:bg-muted hover:text-foreground dark:border-ink-100/20"
    :title="`当前主题：${label}，点击切换`"
    :aria-label="`当前主题：${label}，点击切换到下一项`"
    @click="theme.cycle()"
  >
    <component :is="icon" class="size-4" aria-hidden="true" />
  </button>
</template>
