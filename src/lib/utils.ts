import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * 合并 class：clsx 处理条件拼接，tailwind-merge 处理 Tailwind 冲突覆盖。
 * 组件内部与业务代码统一使用该函数，避免样式被后者意外覆盖。
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
