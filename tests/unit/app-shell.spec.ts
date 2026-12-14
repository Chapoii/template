import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { defineComponent, h, nextTick } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '@/App.vue'

const StubView = defineComponent({
  name: 'StubView',
  render: () => h('div', { 'data-test': 'view' }, 'page'),
})

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: StubView },
      { path: '/design-system', name: 'design-system', component: StubView },
    ],
  })
}

async function mountApp() {
  const router = createTestRouter()
  await router.push('/')
  await router.isReady()

  const wrapper = mount(App, {
    global: { plugins: [createPinia(), router] },
  })
  await nextTick()

  return { wrapper, router }
}

describe('App 骨架', () => {
  beforeEach(() => {
    localStorage.setItem('mugen-theme', JSON.stringify({ mode: 'light' }))
  })

  it('渲染页头、主区域、页脚与页面内容', async () => {
    const { wrapper } = await mountApp()

    expect(wrapper.find('header').exists()).toBe(true)
    expect(wrapper.find('main').exists()).toBe(true)
    expect(wrapper.find('footer').exists()).toBe(true)
    expect(wrapper.findAll('nav').length).toBeGreaterThan(0)
    expect(wrapper.find('[data-test="view"]').exists()).toBe(true)
  })

  it('主题按钮把浅色切换到深色并写入 html', async () => {
    const { wrapper } = await mountApp()

    expect(document.documentElement.classList.contains('dark')).toBe(false)

    await wrapper.get('button[aria-label^="当前主题"]').trigger('click')
    await nextTick()

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('移动端菜单可打开与关闭', async () => {
    const { wrapper } = await mountApp()

    await wrapper.get('button[aria-label="打开菜单"]').trigger('click')
    await nextTick()
    expect(wrapper.find('#mobile-nav').exists()).toBe(true)

    await wrapper.get('button[aria-label="关闭菜单"]').trigger('click')
    await nextTick()
    expect(wrapper.find('#mobile-nav').exists()).toBe(false)
  })
})
