export interface ColorShade {
  step: number
  hex: string
}

export interface PaletteGroup {
  /** 对应 Tailwind 语义色前缀，例如 bg-ink-900 */
  token: string
  name: string
  description: string
  shades: ColorShade[]
}

/**
 * 品牌色板：墨（ink）与朱砂（cinnabar）。
 * 与 src/assets/styles/main.css 中的 --color-* 令牌一一对应，
 * 修改色值时必须同步这里与 docs/brand/vi.md，否则设计系统页面会与实现脱节。
 */
export const palette: PaletteGroup[] = [
  {
    token: 'ink',
    name: 'Ink · 墨',
    description: '以暖调灰墨构成主体层次，900 用于正文与按钮，50–200 作为纸面与淡墨。',
    shades: [
      { step: 50, hex: '#f7f5f0' },
      { step: 100, hex: '#efece3' },
      { step: 200, hex: '#e0dbcd' },
      { step: 300, hex: '#c8c1b0' },
      { step: 400, hex: '#a49c89' },
      { step: 500, hex: '#82796a' },
      { step: 600, hex: '#625b4d' },
      { step: 700, hex: '#4a4438' },
      { step: 800, hex: '#322e26' },
      { step: 900, hex: '#1f1c16' },
      { step: 950, hex: '#12100c' },
    ],
  },
  {
    token: 'cinnabar',
    name: 'Cinnabar · 朱砂',
    description: '印章红，全局点睛色。只用于主强调、印章与关键数据，单屏面积不超过 3%。',
    shades: [
      { step: 50, hex: '#fdf3f1' },
      { step: 100, hex: '#fbe4e0' },
      { step: 200, hex: '#f6cac2' },
      { step: 300, hex: '#eda59a' },
      { step: 400, hex: '#e07564' },
      { step: 500, hex: '#c94d3b' },
      { step: 600, hex: '#a8382a' },
      { step: 700, hex: '#892a20' },
      { step: 800, hex: '#70241c' },
      { step: 900, hex: '#5c211a' },
      { step: 950, hex: '#310f0b' },
    ],
  },
]
