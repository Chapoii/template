/// <reference types="vite/client" />

/** 构建时由 vite.config.ts 注入的 package.json 版本号 */
declare const __APP_VERSION__: string

interface ImportMetaEnv {
  /** 站点标题，用于页面标题后缀 */
  readonly VITE_APP_TITLE?: string
  /** 部署基路径，例如 GitHub Pages 项目站点 /mugen-template/ */
  readonly VITE_BASE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
