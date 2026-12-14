import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import AppButton from '@/components/ui/AppButton.vue'

const RouterLinkStub = {
  name: 'RouterLink',
  props: ['to'],
  template: '<a :href="String(to)"><slot /></a>',
}

describe('AppButton', () => {
  it('默认渲染 button 并传递插槽', () => {
    const wrapper = mount(AppButton, { slots: { default: '开始使用' } })

    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.text()).toContain('开始使用')
    expect(wrapper.attributes('type')).toBe('button')
  })

  it('传入 to 时渲染 RouterLink', () => {
    const wrapper = mount(AppButton, {
      props: { to: '/design-system' },
      global: { stubs: { RouterLink: RouterLinkStub } },
    })

    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBe('/design-system')
  })

  it('外部链接自动补全安全属性', () => {
    const wrapper = mount(AppButton, {
      props: { href: 'https://example.com', target: '_blank' },
    })

    expect(wrapper.attributes('rel')).toBe('noopener noreferrer')
  })

  it('loading 时禁用交互并标记 aria-busy', () => {
    const wrapper = mount(AppButton, { props: { loading: true } })

    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.attributes('aria-busy')).toBe('true')
  })

  it('variant 与 block 映射为对应样式类', () => {
    const wrapper = mount(AppButton, { props: { variant: 'outline', block: true } })

    expect(wrapper.classes()).toContain('border-ink-900/20')
    expect(wrapper.classes()).toContain('w-full')
  })

  it('链接形态禁用时阻止默认跳转', () => {
    const wrapper = mount(AppButton, {
      props: { href: 'https://example.com', disabled: true },
    })

    const event = new MouseEvent('click', { cancelable: true })
    wrapper.element.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(true)
    expect(wrapper.attributes('aria-disabled')).toBe('true')
  })
})
