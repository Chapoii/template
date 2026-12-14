import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import BrandMark from '@/components/brand/BrandMark.vue'

describe('BrandMark', () => {
  it('渲染无限符号路径', () => {
    const wrapper = mount(BrandMark)
    const paths = wrapper.findAll('path')

    expect(paths.length).toBeGreaterThan(0)
    expect(paths[0]?.attributes('d')).toContain('M14 30')
  })

  it('数字尺寸转换为 px，字符串尺寸原样输出', () => {
    const numeric = mount(BrandMark, { props: { size: 120 } })
    expect(numeric.attributes('style')).toContain('width: 120px')

    const percent = mount(BrandMark, { props: { size: '100%' } })
    expect(percent.attributes('style')).toContain('width: 100%')
  })

  it('animated 时挂载绘制动画类', () => {
    const wrapper = mount(BrandMark, { props: { animated: true } })
    expect(wrapper.classes()).toContain('mark-draw')
  })

  it('默认作为装饰元素对读屏隐藏，传 label 后暴露为图片', () => {
    const decorative = mount(BrandMark)
    expect(decorative.attributes('aria-hidden')).toBe('true')

    const labelled = mount(BrandMark, { props: { label: 'Mugen 标志' } })
    expect(labelled.attributes('role')).toBe('img')
    expect(labelled.attributes('aria-label')).toBe('Mugen 标志')
  })

  it('mono 模式使用 currentColor 描边', () => {
    const wrapper = mount(BrandMark, { props: { mono: true } })
    expect(wrapper.find('path').attributes('stroke')).toBe('currentColor')
  })
})
