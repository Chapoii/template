import { usePreferredDark, useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed, watchEffect } from 'vue'

export type ThemeMode = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

const STORAGE_KEY = 'mugen-theme'
const MODES: ThemeMode[] = ['light', 'dark', 'system']

/**
 * 主题状态：light / dark / system 三态，持久化到 localStorage。
 * 与 index.html 中的首屏内联脚本共用 STORAGE_KEY，避免刷新闪烁。
 */
export const useThemeStore = defineStore('theme', () => {
  const prefersDark = usePreferredDark()
  const state = useStorage<{ mode: ThemeMode }>(STORAGE_KEY, { mode: 'system' })

  const mode = computed<ThemeMode>(() => state.value.mode)
  const isDark = computed(
    () => mode.value === 'dark' || (mode.value === 'system' && prefersDark.value),
  )
  const resolved = computed<ResolvedTheme>(() => (isDark.value ? 'dark' : 'light'))

  function setMode(next: ThemeMode): void {
    state.value = { mode: next }
  }

  function toggle(): void {
    setMode(isDark.value ? 'light' : 'dark')
  }

  /** 按 浅色 → 深色 → 跟随系统 的顺序循环 */
  function cycle(): void {
    const current = MODES.indexOf(mode.value)
    setMode(MODES[(current + 1) % MODES.length] ?? 'system')
  }

  watchEffect(() => {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    root.classList.toggle('dark', isDark.value)
    root.dataset.theme = resolved.value
    root.style.colorScheme = resolved.value
  })

  return { mode, isDark, resolved, setMode, toggle, cycle }
})
