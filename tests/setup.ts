import { afterEach } from 'vitest'

// 主题状态会写入 <html>，每个用例结束后复位，避免状态串场
afterEach(() => {
  document.documentElement.classList.remove('dark')
  document.documentElement.removeAttribute('data-theme')
  document.documentElement.style.removeProperty('color-scheme')
  localStorage.clear()
})
