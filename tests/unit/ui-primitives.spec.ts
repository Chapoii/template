import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import BrandLoader from '@/components/brand/BrandLoader.vue'
import BrandLogo from '@/components/brand/BrandLogo.vue'
import InfinityDivider from '@/components/brand/InfinityDivider.vue'
import InkBackdrop from '@/components/brand/InkBackdrop.vue'
import SealStamp from '@/components/brand/SealStamp.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import AppCard from '@/components/ui/AppCard.vue'
import AppContainer from '@/components/ui/AppContainer.vue'
import AppInput from '@/components/ui/AppInput.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'

describe('AppBadge', () => {
  it('渲染默认墨色软底与插槽', () => {
    const wrapper = mount(AppBadge, { slots: { default: '新版本' } })
    expect(wrapper.text()).toBe('新版本')
    expect(wrapper.classes().join(' ')).toContain('bg-ink-900/10')
  })

  it('dot 渲染状态点，solid / 朱砂色切换底色', () => {
    const wrapper = mount(AppBadge, {
      props: { tone: 'cinnabar', variant: 'solid', dot: true },
      slots: { default: '在线' },
    })
    expect(wrapper.find('.bg-seal').exists()).toBe(true)
    expect(wrapper.classes()).toContain('bg-seal-solid')
  })

  it('neutral outline 使用边框样式', () => {
    const wrapper = mount(AppBadge, { props: { tone: 'neutral', variant: 'outline' } })
    expect(wrapper.classes()).toContain('border-border')
  })

  it('支持 md 尺寸', () => {
    const wrapper = mount(AppBadge, { props: { size: 'md' } })
    expect(wrapper.classes()).toContain('px-3')
  })
})

describe('AppCard', () => {
  it('默认使用 md 内边距与卡片令牌', () => {
    const wrapper = mount(AppCard)
    expect(wrapper.classes()).toContain('p-6')
    expect(wrapper.classes()).toContain('bg-card')
  })

  it('padding=none 时不添加内边距，interactive 增加悬停位移', () => {
    const wrapper = mount(AppCard, { props: { padding: 'none', interactive: true } })
    expect(wrapper.classes()).not.toContain('p-6')
    expect(wrapper.classes()).toContain('hover:-translate-y-0.5')
  })

  it('支持自定义标签', () => {
    const wrapper = mount(AppCard, { props: { as: 'article' } })
    expect(wrapper.element.tagName).toBe('ARTICLE')
  })
})

describe('AppContainer', () => {
  it('默认宽度使用 max-w-6xl', () => {
    const wrapper = mount(AppContainer)
    expect(wrapper.classes()).toContain('max-w-6xl')
  })

  it('narrow 与 wide 对应不同宽度', () => {
    expect(mount(AppContainer, { props: { size: 'narrow' } }).classes()).toContain('max-w-3xl')
    expect(mount(AppContainer, { props: { size: 'wide' } }).classes()).toContain('max-w-7xl')
  })
})

describe('SectionHeading', () => {
  it('渲染 eyebrow、标题与描述', () => {
    const wrapper = mount(SectionHeading, {
      props: { eyebrow: 'Brand', title: '品牌标识', description: '说明文字' },
    })
    expect(wrapper.text()).toContain('Brand')
    expect(wrapper.find('h2').text()).toBe('品牌标识')
    expect(wrapper.text()).toContain('说明文字')
  })

  it('居中与 h3 变体', () => {
    const wrapper = mount(SectionHeading, {
      props: { title: '标题', align: 'center', as: 'h3' },
    })
    expect(wrapper.find('h3').exists()).toBe(true)
    expect(wrapper.classes()).toContain('items-center')
  })
})

describe('AppInput', () => {
  it('label 与输入框通过 id 关联，错误信息进入 aria-describedby', () => {
    const wrapper = mount(AppInput, {
      props: { label: '邮箱', error: '请输入有效邮箱', modelValue: '' },
    })
    const input = wrapper.get('input')
    expect(wrapper.get('label').attributes('for')).toBe(input.attributes('id'))
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.attributes('aria-describedby')).toContain('error')
  })

  it('输入时派发 update:modelValue', async () => {
    const wrapper = mount(AppInput, { props: { modelValue: '' } })
    await wrapper.get('input').setValue('hello@mugen.dev')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['hello@mugen.dev'])
  })

  it('支持 hint、prefix 插槽与 sm 尺寸', () => {
    const wrapper = mount(AppInput, {
      props: { modelValue: '', hint: '提示', size: 'sm' },
      slots: { prefix: '<span data-test="prefix">@</span>' },
    })
    expect(wrapper.get('[data-test="prefix"]').text()).toBe('@')
    expect(wrapper.text()).toContain('提示')
    expect(wrapper.get('input').classes()).toContain('h-9')
  })
})

describe('品牌组件', () => {
  it('BrandLoader 暴露 status 与可读文案', () => {
    const wrapper = mount(BrandLoader, { props: { label: '加载中' } })
    expect(wrapper.attributes('role')).toBe('status')
    expect(wrapper.text()).toContain('加载中')
    expect(wrapper.findAll('path')).toHaveLength(2)
  })

  it('BrandLogo 默认链接首页，可关闭链接与副标', () => {
    const linked = mount(BrandLogo, {
      global: { stubs: { RouterLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } },
    })
    expect(linked.attributes('href')).toBe('/')

    const plain = mount(BrandLogo, { props: { link: false, subtitle: true, size: 'lg' } })
    expect(plain.element.tagName).toBe('DIV')
    expect(plain.text()).toContain('無限')
    expect(plain.text()).toContain('Mugen')
  })

  it('SealStamp 暴露印章语义', () => {
    const wrapper = mount(SealStamp, { props: { rotate: true } })
    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('无限印章')
    expect(wrapper.classes()).toContain('-rotate-3')
  })

  it('InfinityDivider 与 InkBackdrop 为装饰元素', () => {
    expect(mount(InfinityDivider).attributes('aria-hidden')).toBe('true')
    expect(mount(InkBackdrop, { props: { variant: 'section' } }).attributes('aria-hidden')).toBe(
      'true',
    )
  })
})
