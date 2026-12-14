import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useThemeStore } from '@/stores/theme'

describe('theme store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('默认跟随系统', () => {
    const theme = useThemeStore()
    expect(theme.mode).toBe('system')
  })

  it('cycle 按 浅色 → 深色 → 跟随系统 循环', () => {
    const theme = useThemeStore()

    theme.setMode('light')
    theme.cycle()
    expect(theme.mode).toBe('dark')

    theme.cycle()
    expect(theme.mode).toBe('system')

    theme.cycle()
    expect(theme.mode).toBe('light')
  })

  it('深色模式写入 html 的 class 与 data-theme', async () => {
    const theme = useThemeStore()

    theme.setMode('dark')
    await Promise.resolve()

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('切换回浅色时移除 dark class', async () => {
    const theme = useThemeStore()

    theme.setMode('dark')
    await Promise.resolve()
    theme.setMode('light')
    await Promise.resolve()

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(document.documentElement.dataset.theme).toBe('light')
  })
})
