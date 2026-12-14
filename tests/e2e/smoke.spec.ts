import { expect, test } from '@playwright/test'

test('首页展示品牌主视觉与标题', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('无限可能')
  await expect(page).toHaveTitle(/Mugen/)
  await expect(page.getByRole('link', { name: /浏览设计系统/ })).toBeVisible()
})

test('设计系统页面可按顺序切换主题', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('mugen-theme', JSON.stringify({ mode: 'light' }))
  })
  await page.goto('/design-system')

  await expect(page.getByRole('heading', { name: 'Mugen 设计系统' })).toBeVisible()

  await page.getByRole('button', { name: /当前主题/ }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('未知路径渲染 404 页面', async ({ page }) => {
  await page.goto('/not-exist-page')

  await expect(page.getByRole('heading', { name: '这条循环断开了' })).toBeVisible()
})
