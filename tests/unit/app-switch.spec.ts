import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import AppSwitch from '@/components/ui/AppSwitch.vue'

describe('AppSwitch', () => {
  it('通过 role=switch 暴露语义与当前状态', () => {
    const wrapper = mount(AppSwitch, {
      props: { modelValue: true, label: '发布通知' },
    })
    const button = wrapper.get('button')

    expect(button.attributes('role')).toBe('switch')
    expect(button.attributes('aria-checked')).toBe('true')
    expect(button.attributes('aria-label')).toBe('发布通知')
  })

  it('点击时派发 update:modelValue', async () => {
    const wrapper = mount(AppSwitch, { props: { modelValue: false } })

    await wrapper.get('button').trigger('click')

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true])
  })

  it('禁用时不可点击', () => {
    const wrapper = mount(AppSwitch, { props: { modelValue: false, disabled: true } })

    expect(wrapper.get('button').attributes('disabled')).toBeDefined()
  })
})
