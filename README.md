# Mugen · 无限

> 一次循环，无限可能。 / One loop, infinite possibilities.

**Mugen（无限）** 是一套可复用的前端模板工程：以**宣纸、浓墨、朱砂印**构建水墨视觉，基于最新稳定版 Vue 生态，内建品牌 VI、基础组件库、设计系统页面、质量门禁与 CI/CD。用它作为新官网、产品页或内容站的起点，第一行代码就拥有统一的视觉语言与工程约定。

- 在线预览：完成 Pages 部署后访问 `https://<user>.github.io/<repo>/design-system`
- 品牌与规范：[品牌 VI](docs/brand/vi.md)
- 面向 AI 代理：[AGENTS.md](AGENTS.md)

## 特性

- **最新稳定技术栈**：Vue 3.5 · Vite 8 · TypeScript 6 · Tailwind CSS 4 · Pinia 4 · Vue Router 5，全部锁定稳定大版本。
- **品牌即代码**：墨笔无限、朱砂印章、宣纸纹理与远山墨晕均已实现为组件与令牌，明暗主题自动反墨。
- **可组合的组件库**：`variant` / `size` / `tone` 变体 API，明暗双主题、键盘可访问、`class` 可透传。
- **四道质量门禁**：ESLint + Prettier、vue-tsc、Vitest 单测、Playwright 冒烟测试，pre-commit 与 CI 双重执行。
- **一条命令上线**：推送 `main` 自动构建并发布 GitHub Pages，内置 SPA 深链接回退与子路径支持。
- **为扩展预留结构**：品牌层 / 基础组件层 / 站点层 / 交付层边界清晰，新增页面与组件有固定套路。

## 快速开始

环境要求：Node ≥ 22.12，pnpm ≥ 10。

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

打开 `/design-system` 查看设计系统与全部组件示例。

### 常用脚本

| 命令                                        | 说明                                                           |
| ------------------------------------------- | -------------------------------------------------------------- |
| `pnpm dev`                                  | 启动开发服务器                                                 |
| `pnpm build`                                | 类型检查 + 生产构建 + 生成 404.html / .nojekyll                |
| `pnpm preview`                              | 本地预览构建产物（端口 4173）                                  |
| `pnpm verify`                               | 全量门禁：lint → format:check → type-check → test:unit → build |
| `pnpm lint` / `pnpm lint:fix`               | ESLint 检查 / 自动修复                                         |
| `pnpm format`                               | Prettier 格式化                                                |
| `pnpm test` / `test:unit` / `test:coverage` | Vitest 监听 / 单次 / 覆盖率                                    |
| `pnpm test:e2e`                             | Playwright 冒烟测试（需先 `pnpm build`）                       |

> 首次克隆后 `prepare` 会安装 husky 钩子。macOS / Linux 如提示钩子不可执行，运行 `chmod +x .husky/*` 一次即可。

## 技术栈

| 领域     | 选型                                | 说明                                  |
| -------- | ----------------------------------- | ------------------------------------- |
| 框架     | Vue 3.5                             | `<script setup>` + 组合式 API         |
| 构建     | Vite 8                              | 原生 ESM、按需代码分割                |
| 语言     | TypeScript 6                        | `strict` + `noUncheckedIndexedAccess` |
| 样式     | Tailwind CSS 4                      | `@theme` 设计令牌 + CSS 变量语义色    |
| 状态     | Pinia 4                             | setup store 写法                      |
| 路由     | Vue Router 5                        | 懒加载路由 + `meta.title`             |
| 组件变体 | class-variance-authority            | 配合 `cn()`（clsx + tailwind-merge）  |
| 图标     | `@lucide/vue`                       | 统一线性图标                          |
| 单测     | Vitest 5 + Vue Test Utils           | jsdom 环境、v8 覆盖率                 |
| E2E      | Playwright 1.66                     | Chromium 冒烟                         |
| 规范     | ESLint 10 + Prettier 3 + commitlint | husky + lint-staged                   |
| 交付     | GitHub Actions                      | CI / Pages / Release                  |

## 目录结构

```text
.
├─ src/
│  ├─ assets/styles/main.css   # 设计令牌、语义色、工具类、关键帧
│  ├─ components/
│  │  ├─ brand/                # 墨笔无限、朱砂印章、水墨背景
│  │  ├─ layout/               # 页头、页脚、主题切换
│  │  └─ ui/                   # 基础组件库
│  ├─ content/                 # 色板等结构化内容
│  ├─ lib/                     # cn()、站点配置
│  ├─ router/                  # 路由与页面标题
│  ├─ stores/                  # Pinia（主题）
│  └─ views/                   # 首页 / 设计系统 / 404
├─ tests/{unit,e2e}            # 单测与端到端测试
├─ docs/                       # 品牌、规范与流程文档
├─ scripts/postbuild.mjs       # Pages 的 404 回退与 .nojekyll
└─ .github/workflows/          # CI、Pages 部署、Release
```

## 品牌与设计系统

- 品牌核心：一笔墨写就的 `∞`、莫比乌斯环（循环）、無限 / Mugen（不被定义），落款为朱砂印。
- 墨色阶 `ink 50–950`（`#f7f5f0` → `#12100c`），朱砂 `cinnabar`（印章 `#a8382a`）；纸面语义色 `background #f6f2e9`、`foreground #1b1913`。
- 字体：标题宋体、正文黑体、题眼楷体，全部使用系统字体栈。
- 令牌入口：[src/assets/styles/main.css](src/assets/styles/main.css)；色板数据：[src/content/palette.ts](src/content/palette.ts)。
- 完整规范（标志安全区、墨色表、字体、印章、动效、语气）：[docs/brand/vi.md](docs/brand/vi.md)。

替换品牌时至少修改：`main.css` 的墨色 / 朱砂与语义色、`content/palette.ts`、`lib/site.ts` 的站点信息、`public/favicon.svg` 与 `public/brand/*`。

## 部署到 GitHub Pages

1. 推送仓库到 GitHub，进入 **Settings → Pages**，将 **Source** 设为 **GitHub Actions**。
2. 推送到 `main`，`Deploy to GitHub Pages` 工作流会自动构建并发布。
3. 项目站点以子路径访问（`https://<user>.github.io/<repo>/`），工作流已通过 `VITE_BASE=/<repo>/` 处理。
4. 绑定自定义域名时，将 `VITE_BASE` 改为 `/`，并在仓库根添加 `public/CNAME`（内容为域名），同时在 DNS 配置对应记录。

构建脚本会复制 `index.html` 为 `404.html`，使任意深链接回退到 SPA；`.nojekyll` 保证产物目录被原样发布。更多细节与排错见 [部署指南](docs/development/deployment.md)。

## CI/CD

| 工作流             | 触发               | 内容                                                       |
| ------------------ | ------------------ | ---------------------------------------------------------- |
| `ci.yml`           | PR / push main     | lint、format、type-check、test:coverage、build、Playwright |
| `deploy-pages.yml` | push main / 手动   | 构建并以子路径发布到 GitHub Pages                          |
| `release.yml`      | 推送 `v*.*.*` 标签 | 构建、打包 `mugen-dist.zip`、创建 GitHub Release           |

发布版本：

```bash
pnpm version patch        # 或 minor / major
git push --follow-tags
```

## 二次开发清单

- [ ] 修改 `src/lib/site.ts`：站点名称、slogan、导航、页脚外链。
- [ ] 修改 `src/assets/styles/main.css` 与 `src/content/palette.ts`：墨色、朱砂与语义色。
- [ ] 替换 `public/favicon.svg`、`public/brand/*` 与 `index.html` 的 meta 描述。
- [ ] 在 `src/views` 新增页面，在 `src/router/index.ts` 注册路由与标题。
- [ ] 需要新组件时，按 [组件库文档](docs/development/component-library.md) 的流程扩展。
- [ ] 阅读 [开发流程](docs/development/workflow.md)，按 PRD → 门禁 → 部署推进。

## 文档

| 文档                                              | 内容                                |
| ------------------------------------------------- | ----------------------------------- |
| [AGENTS.md](AGENTS.md)                            | AI 代理 / 新成员的上手与硬性约定    |
| [品牌 VI](docs/brand/vi.md)                       | 标志、色彩、字体、图形、动效、语气  |
| [代码规范](docs/development/code-style.md)        | 命名、Vue、TS、样式、测试、可访问性 |
| [提交规范](docs/development/commit-convention.md) | Conventional Commits、分支、PR      |
| [组件库](docs/development/component-library.md)   | 组件清单、API、扩展流程             |
| [开发流程](docs/development/workflow.md)          | 从 PRD 定义到部署与复盘             |
| [部署指南](docs/development/deployment.md)        | Pages、环境变量、缓存、排错         |
| [贡献指南](CONTRIBUTING.md)                       | 协作方式与评审标准                  |

## 许可

模板默认未附带开源许可证。对外开源前请补充 `LICENSE`（推荐 MIT），并同步更新本节的许可说明。
