import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

declare module 'vue-router' {
  interface RouteMeta {
    /** 页面标题，用于 document.title 与 SEO */
    title?: string
    /** 页面描述，接入 SEO 方案时读取 */
    description?: string
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: '首页', description: '一次循环，无限可能。' },
  },
  {
    path: '/design-system',
    name: 'design-system',
    component: () => import('@/views/DesignSystemView.vue'),
    meta: { title: '设计系统', description: '品牌标识、色彩、排版与组件的可视化说明。' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: '页面未找到' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 96, behavior: 'smooth' }
    return { top: 0, behavior: to.path === from.path ? 'smooth' : 'auto' }
  },
})

const siteTitle = import.meta.env.VITE_APP_TITLE ?? 'Mugen · 无限'

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · ${siteTitle}` : siteTitle
})

export default router
