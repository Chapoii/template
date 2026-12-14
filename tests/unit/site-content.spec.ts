import { describe, expect, it } from 'vitest'
import { palette } from '@/content/palette'
import { site, techStack } from '@/lib/site'

describe('站点内容配置', () => {
  it('导航项均有标签与站内路径', () => {
    expect(site.nav.length).toBeGreaterThan(0)
    for (const item of site.nav) {
      expect(item.label.length).toBeGreaterThan(0)
      expect(item.to.startsWith('/')).toBe(true)
    }
  })

  it('页脚分组链接均可用', () => {
    for (const group of site.footerGroups) {
      expect(group.links.length).toBeGreaterThan(0)
      for (const link of group.links) {
        expect(Boolean(link.to ?? link.href)).toBe(true)
      }
    }
  })

  it('版本号来自构建注入且非空', () => {
    expect(site.version).toBeTruthy()
    expect(site.repository.startsWith('https://github.com/')).toBe(true)
  })

  it('每组色板为 50–950 共 11 级，色值合法', () => {
    for (const group of palette) {
      expect(group.shades).toHaveLength(11)
      expect(group.shades[0]?.step).toBe(50)
      expect(group.shades.at(-1)?.step).toBe(950)
      for (const shade of group.shades) {
        expect(shade.hex).toMatch(/^#[0-9a-f]{6}$/)
      }
    }
  })

  it('技术栈清单覆盖核心工具', () => {
    expect(techStack.length).toBeGreaterThan(5)
    expect(techStack).toContain('Vue 3.5')
  })
})
