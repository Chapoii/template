import { describe, expect, it } from 'vitest'
import { cn } from '@/lib/utils'

describe('cn', () => {
  it('拼接多个类名', () => {
    expect(cn('px-2', 'text-sm')).toBe('px-2 text-sm')
  })

  it('后传入的同类 Tailwind 工具类覆盖前者', () => {
    expect(cn('px-2 text-sm', 'px-4')).toBe('text-sm px-4')
  })

  it('忽略假值', () => {
    expect(cn('flex', false, undefined, null, 'items-center')).toBe('flex items-center')
  })

  it('支持条件对象写法', () => {
    expect(cn('base', { active: true, hidden: false })).toBe('base active')
  })
})
