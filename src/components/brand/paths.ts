/**
 * 品牌标志的几何与墨色定义：所有品牌视觉组件共用，避免同一图形出现多个版本。
 */
export const LEMNISCATE_PATH =
  'M14 30C14 14 32 14 55 30C78 46 96 46 96 30C96 14 78 14 55 30C32 46 14 46 14 30'

/**
 * 墨色渐变使用 CSS 变量，浅色为浓墨、深色自动反转为纸白，
 * 保证同一份几何在两种主题下都清晰可见。
 */
export const BRAND_GRADIENT_STOPS = [
  { offset: '0', color: 'var(--mark-ink-start)' },
  { offset: '0.55', color: 'var(--mark-ink-mid)' },
  { offset: '1', color: 'var(--mark-ink-end)' },
] as const
