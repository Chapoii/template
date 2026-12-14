# AGENTS.md

本文件面向在本仓库中工作的 AI 编码代理与人类开发者。它描述**已经存在**的事实与**必须遵守**的约定；动手前请先读完「硬性约定」与「常见任务」两节。

## 1. 项目速览

- **定位**：一套可复用的网站 / 产品官网模板。品牌为 **Mugen（无限）**，视觉为**水墨**：宣纸、浓墨、朱砂印，母题为 `∞`、莫比乌斯环与「无限」。
- **能力**：品牌 VI 与设计令牌、基础组件库、设计系统展示页、单测 + E2E、GitHub Pages 部署与 CI/CD。
- **包管理器**：pnpm 10（`packageManager` 已锁定），Node ≥ 22.12（`.nvmrc`）。
- **技术栈**（均为主版本锁定后的稳定版）：

| 领域        | 选型                                                          |
| ----------- | ------------------------------------------------------------- |
| 框架        | Vue 3.5（`<script setup>` + TypeScript）                      |
| 构建        | Vite 8                                                        |
| 路由 / 状态 | Vue Router 5 / Pinia 4（setup store）                         |
| 样式        | Tailwind CSS 4（`@theme` 令牌 + 语义色变量）                  |
| 组件变体    | class-variance-authority + `cn()`（clsx + tailwind-merge）    |
| 图标        | `@lucide/vue`                                                 |
| 质量        | ESLint 10 + Prettier 3 + vue-tsc + Vitest 5 + Playwright 1.66 |
| 交付        | GitHub Actions（CI / Pages / Release）                        |

## 2. 常用命令

```bash
pnpm install          # 安装依赖（首次会执行 husky prepare）
pnpm dev              # 本地开发 http://localhost:5173
pnpm build            # 类型检查 + 生产构建 + postbuild（404.html / .nojekyll）
pnpm preview          # 预览 dist
pnpm verify           # 本地全量门禁：lint → format:check → type-check → test:unit → build
pnpm lint / lint:fix  # ESLint
pnpm format           # Prettier 写入
pnpm type-check       # vue-tsc --noEmit
pnpm test             # Vitest watch
pnpm test:unit        # Vitest 单次
pnpm test:coverage    # 覆盖率（阈值 60%，分支 70%）
pnpm test:e2e         # Playwright（需先 pnpm build）
```

- **提交前必须 `pnpm verify` 全绿**；E2E 在 CI 中基于构建产物执行。
- 子路径构建（GitHub Pages）：`VITE_BASE=/<repo>/ pnpm build`；PowerShell 写作 `$env:VITE_BASE='/<repo>/'; pnpm build`。

## 3. 代码地图

```text
src/
├─ assets/styles/main.css     # 唯一样式入口：@theme 令牌、语义色、工具类、关键帧
├─ components/
│  ├─ brand/                  # BrandMark / BrandLogo / BrandLoader / SealStamp / InfinityDivider / InkBackdrop
│  ├─ layout/                 # AppHeader / AppFooter / ThemeToggle
│  └─ ui/                     # AppButton / AppBadge / AppCard / AppInput / AppSwitch / AppContainer / SectionHeading
├─ content/palette.ts         # 墨色（ink）与朱砂（cinnabar）色板数据（与 CSS 令牌一一对应）
├─ lib/site.ts                # 站点元信息、导航、页脚、技术栈清单
├─ lib/utils.ts               # cn()
├─ router/index.ts            # 路由、meta.title、滚动行为
├─ stores/theme.ts            # 主题三态（light/dark/system）+ localStorage
└─ views/                     # HomeView / DesignSystemView / NotFoundView
tests/unit + tests/e2e        # Vitest / Playwright
docs/                         # 品牌 VI、代码规范、提交规范、流程、部署
```

关键事实：

- 样式只有 `src/assets/styles/main.css` 一个入口，`@theme` 定义墨色 / 朱砂色板与排版比例，`:root` / `.dark` 定义宣纸与夜墨语义色。
- 标志几何在 `src/components/brand/paths.ts`，标志、加载器、favicon 共用同一条路径；墨色渐变通过 CSS 变量在深色主题下自动反白。
- 页面标题由 `router.afterEach` 统一写入 `document.title`，新增路由必须填 `meta.title`。
- 主题首屏由 `index.html` 内联脚本应用，存储键为 `mugen-theme`，与 store 保持一致。

## 4. 硬性约定

### 必须做

- 颜色、字号、圆角、阴影、动效曲线**只能使用 `main.css` 中的令牌**（如 `bg-ink-900`、`text-seal`、`text-muted-foreground`、`rounded-sm`、`shadow-ink`、`ease-mugen`）。
- 字体分工固定：标题 `font-serif`（宋体），正文 `font-sans`，题眼 / 落款 `font-kai`（楷体，单页 ≤ 2 处）。
- 朱砂（`seal` / `cinnabar`）只用于落款级强调：印章、主按钮、当前导航下划线，单屏面积 ≤ 5%。
- 新组件遵循既有 API 风格：`variant` / `size` / `tone` 枚举 + `defineModel` + `class` 透传（内部用 `cn()` 合并）。
- SFC 顺序固定为 `<script setup lang="ts">` → `<template>` → `<style>`；模板中组件名使用 PascalCase。
- 站内跳转使用 `<RouterLink>` 或 `<AppButton :to="...">`；`href` 仅用于外部链接，且带 `target="_blank" rel="noopener noreferrer"`。
- 交互元素必须有可见焦点、可键盘操作、必要的 `aria-*`；动效必须尊重 `prefers-reduced-motion`（全局已兜底，自定义动画不要绕过）。
- 新组件：补单元测试 + 在 `DesignSystemView` 增加真实示例 + 更新 `docs/development/component-library.md`。
- 新增品牌色 / 语义色：同时改 `main.css`、`content/palette.ts`、`docs/brand/vi.md` 三处。

### 禁止做

- 禁止硬编码十六进制色值、`rgb()` 或任意像素字号（一次性布局尺寸可用 Tailwind 任意值，如 `w-[34rem]`）。
- 禁止彩色渐变、玻璃拟态、霓虹发光等与水墨气质冲突的效果。
- 禁止 `any`、`@ts-ignore`、`console.log`（`console.warn/error` 允许）。
- 禁止在组件内直接写 `localStorage` / `document` 逻辑（放进 store 或 composable；主题首屏内联脚本是唯一例外）。
- 禁止引入第二套 UI 框架、CSS-in-JS 或图标库。
- 禁止手改 `pnpm-lock.yaml`、`dist/`、`coverage/`。
- 禁止把业务专用文案写进 `components/ui`，业务文案放 `content/` 或页面组件。

## 5. 常见任务

### A. 新增页面

1. 在 `src/views` 新建 `XxxView.vue`（SectionHeading + AppContainer 组织版式）。
2. 在 `src/router/index.ts` 注册路由，使用懒加载并填写 `meta.title` / `meta.description`。
3. 如需出现在导航，修改 `src/lib/site.ts` 的 `nav`。
4. 检查 404 回退：未匹配路径仍由 `/:pathMatch(.*)*` 处理。

### B. 新增基础组件

1. 明确 API：`variant` / `size` / `tone` 枚举，避免布尔参数爆炸。
2. 在 `src/components/ui` 新建文件；变体用 `cva`，类名合并用 `cn()`。
3. 用 `defineModel` 支持 `v-model`；透传 `class` 与其余 attrs（参考 `AppButton`）。
4. 在 `tests/unit` 增加行为测试（渲染、事件、禁用态、语义）。
5. 在 `DesignSystemView` 的「组件」区块加入示例。
6. 更新 `docs/development/component-library.md` 的组件表。

### C. 新增品牌资产

- 几何路径统一放 `brand/paths.ts`；不要复制第二份路径。
- 需要导出静态文件时放 `public/brand/`，命名 `mark-<variant>.svg`。
- 动效使用 `--ease-mugen`，循环动效命名遵循 `--animate-*` 令牌。

### D. 调整墨色 / 朱砂

1. 改 `main.css` 的 `--color-ink-*` 或 `--color-cinnabar-*`。
2. 同步 `src/content/palette.ts` 的十六进制值。
3. 同步 `docs/brand/vi.md` 色板表。
4. 运行 `pnpm dev`，在设计系统页核对明暗主题对比度，以及标志的 `--mark-ink-*` 是否仍清晰。

### E. 新增 HTTP / i18n / SEO 等能力

- 请求层：新建 `src/lib/http.ts`（fetch 封装）与 `src/api/`，不要在组件里裸 `fetch`。
- i18n：`src/locales/` + composable；文案不要散落在模板。
- SEO：在路由 `meta` 上扩展字段，并在 `router.afterEach` 或 composable 中写入 `<head>`。
- 上述能力当前**未内置**，属于明确预留的扩展点。

### F. 升级依赖

```bash
pnpm outdated
pnpm up --latest <pkg>
pnpm verify
```

- 大版本升级（Vue / Vite / Tailwind）单独提交，提交信息用 `build(deps):` 或 `chore(deps):`。
- 注意 `typescript` 与 `vue-tsc`、`typescript-eslint` 的 peer 约束（本仓库固定在 TS 6）。

## 6. 质量门禁

| 层级         | 触发           | 内容                                                 |
| ------------ | -------------- | ---------------------------------------------------- |
| pre-commit   | `git commit`   | lint-staged：ESLint --fix + Prettier                 |
| commit-msg   | `git commit`   | commitlint 校验提交信息                              |
| pre-push     | `git push`     | `vue-tsc --noEmit`                                   |
| CI `quality` | PR / push main | lint、format:check、type-check、test:coverage、build |
| CI `e2e`     | 依赖 quality   | Playwright 冒烟（基于 dist）                         |
| PR 模板      | 创建 PR        | 自查清单逐项确认                                     |

## 7. 提交与分支

- 分支：`feat/<slug>`、`fix/<slug>`、`docs/<slug>`、`chore/<slug>`；主干为 `main`，禁止直接推送。
- 提交信息：Conventional Commits，`type(scope): subject`，中文描述可用，结尾不加句号。
- 允许的 type：`feat fix docs style refactor perf test build ci chore revert`。
- 常用 scope：`app router store ui brand styles docs ci deps config test release`。
- 详见 [docs/development/commit-convention.md](docs/development/commit-convention.md)。

## 8. 文档索引

| 文档                                                                           | 内容                                   |
| ------------------------------------------------------------------------------ | -------------------------------------- |
| [README.md](README.md)                                                         | 快速开始、脚本、部署、目录             |
| [docs/brand/vi.md](docs/brand/vi.md)                                           | 品牌定位、标志、色彩、字体、动效、语气 |
| [docs/development/code-style.md](docs/development/code-style.md)               | 代码与样式规范                         |
| [docs/development/commit-convention.md](docs/development/commit-convention.md) | 提交与分支规范                         |
| [docs/development/component-library.md](docs/development/component-library.md) | 组件清单与扩展方式                     |
| [docs/development/workflow.md](docs/development/workflow.md)                   | PRD → 部署全流程                       |
| [docs/development/deployment.md](docs/development/deployment.md)               | Pages、环境变量、CI/CD、排错           |

## 9. 完成定义（DoD）

- [ ] `pnpm verify` 通过，E2E 涉及的路径可正常访问
- [ ] 明暗主题、移动端与桌面端均已人工检查
- [ ] 无新增硬编码色值 / 字号；无 `any` / `@ts-ignore`
- [ ] 新组件有测试与设计系统示例；文档已同步
- [ ] 提交信息符合规范，PR 描述包含验收方式
- [ ] 涉及部署的改动已在本地以 `VITE_BASE=/<repo>/` 构建验证

## 10. 已知边界

- 未内置后端接口、鉴权、i18n、SEO 站点地图、PWA。
- 未接入 Storybook；设计系统页即组件文档，避免双重维护。
- GitHub Pages 为静态托管，动态能力需外接 BaaS / API。
- 版本号以 `package.json` 为准，构建时通过 `__APP_VERSION__` 注入并在页面展示。
