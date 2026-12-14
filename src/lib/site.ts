export interface NavItem {
  label: string
  to: string
}

export interface FooterLink {
  label: string
  to?: string
  href?: string
}

export interface FooterGroup {
  title: string
  links: FooterLink[]
}

const repository = 'https://github.com/Chapoii/template'

/**
 * 站点与品牌元信息：导航、页脚、外链的统一来源。
 * 二次开发时优先修改这里，而不是在各页面散落硬编码文案。
 */
export const site = {
  name: 'Mugen',
  nameEn: 'MUGEN',
  nameZh: '无限',
  slogan: '一次循环，无限可能',
  sloganEn: 'One loop, infinite possibilities.',
  description:
    'Mugen（无限）是一套水墨风官网模板：以宣纸、浓墨与朱砂构建品牌视觉，基于最新稳定版 Vue 生态，并自带组件库、质量门禁与 CI/CD。',
  version: __APP_VERSION__,
  repository,
  nav: [
    { label: '首页', to: '/' },
    { label: '设计系统', to: '/design-system' },
    { label: '品牌规范', to: '/design-system#brand' },
    { label: '组件库', to: '/design-system#components' },
  ] as NavItem[],
  footerGroups: [
    {
      title: '模板',
      links: [
        { label: '首页', to: '/' },
        { label: '设计系统', to: '/design-system' },
        { label: '品牌规范', to: '/design-system#brand' },
      ],
    },
    {
      title: '文档',
      links: [
        { label: '开发规范', href: `${repository}/blob/main/docs/development/code-style.md` },
        {
          label: '提交规范',
          href: `${repository}/blob/main/docs/development/commit-convention.md`,
        },
        { label: '从 PRD 到部署', href: `${repository}/blob/main/docs/development/workflow.md` },
      ],
    },
    {
      title: '仓库',
      links: [
        { label: 'README', href: `${repository}/blob/main/README.md` },
        { label: 'AGENTS.md', href: `${repository}/blob/main/AGENTS.md` },
        { label: 'GitHub Actions', href: `${repository}/actions` },
      ],
    },
  ] as FooterGroup[],
}

/** 首页与文档共用的技术栈清单 */
export const techStack = [
  'Vue 3.5',
  'Vite 8',
  'TypeScript 6',
  'Tailwind CSS 4',
  'Pinia 4',
  'Vue Router 5',
  'Vitest 5',
  'Playwright',
  'ESLint 10',
  'GitHub Actions',
] as const
