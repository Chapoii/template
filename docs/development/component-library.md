# 组件库说明

组件库分为三层：**品牌组件**（水墨符号与印章）、**布局组件**（站点骨架）、**基础组件**（无业务语义的 UI 原语）。全部位于 `src/components`，通过 `@/components/...` 显式引入，不做全局注册。

## 1. 组件清单

### 1.1 品牌组件 `components/brand`

| 组件              | 职责                            | 主要 props                                                         |
| ----------------- | ------------------------------- | ------------------------------------------------------------------ |
| `BrandMark`       | 墨笔 / 单色无限符号             | `size`（数字=px，字符串原样）、`animated`、`glow`、`mono`、`label` |
| `BrandLogo`       | 标志 + 「無限」字标，可跳转首页 | `size`（sm/md/lg）、`subtitle`、`animated`、`mono`、`link`         |
| `SealStamp`       | 朱砂印章（無 / 限）             | `size`（sm/md/lg）、`label`、`rotate`                              |
| `BrandLoader`     | 沿无限路径流动的朱砂光点        | `size`、`label`、`tone`（default/inverse）                         |
| `InfinityDivider` | 带 ∞ 的分隔线                   | `compact`                                                          |
| `InkBackdrop`     | 宣纸 + 墨晕 + 远山 + 纸纹背景   | `variant`（hero/section）                                          |

```vue
<BrandMark :size="220" animated glow label="Mugen 墨笔无限" />
<BrandLogo size="lg" subtitle />
<SealStamp size="sm" rotate />
<BrandLoader :size="44" label="加载中" />
```

### 1.2 布局组件 `components/layout`

| 组件          | 职责                              | 说明                                      |
| ------------- | --------------------------------- | ----------------------------------------- |
| `AppHeader`   | 吸顶页头、主导航、移动端菜单      | 已集成 `BrandLogo`、`ThemeToggle`、主 CTA |
| `AppFooter`   | 品牌信息 + 印章 + 三列链接 + 版权 | 链接来自 `lib/site.ts` 的 `footerGroups`  |
| `ThemeToggle` | 三态主题切换（浅色/深色/系统）    | 读取 `useThemeStore`，带 aria-label       |

布局组件在 `App.vue` 中组合。新增页面无需改动布局；新增全站导航请改 `lib/site.ts`。

### 1.3 基础组件 `components/ui`

| 组件             | 职责                       | 主要 props / 插槽                                                                                                                                 |
| ---------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AppButton`      | 按钮 / 站内链接 / 外链     | `variant`（primary/seal/secondary/outline/ghost/link）、`size`（sm/md/lg/icon）、`to`、`href`、`target`、`loading`、`disabled`、`block`；默认插槽 |
| `AppBadge`       | 状态与标签                 | `tone`（ink/cinnabar/neutral）、`variant`（soft/solid/outline）、`size`、`dot`                                                                    |
| `AppCard`        | 内容容器                   | `as`、`padding`（none/sm/md/lg）、`interactive`；默认插槽                                                                                         |
| `AppInput`       | 输入框（含标签/提示/错误） | `v-model`、`label`、`hint`、`error`、`type`、`size`、`disabled`、`required`；`#prefix` / `#suffix` 插槽                                           |
| `AppSwitch`      | 开关                       | `v-model`、`label`、`description`、`disabled`                                                                                                     |
| `AppContainer`   | 页面宽度与留白             | `size`（narrow/default/wide）                                                                                                                     |
| `SectionHeading` | 章节标题组                 | `eyebrow`、`title`、`description`、`align`、`as`                                                                                                  |

## 2. 使用约定

- **变体优先**：用 `variant` / `size` / `tone` 表达差异，不为单个场景新增布尔 prop。
- **颜色令牌**：组件内部只使用语义令牌（`bg-card`、`text-muted-foreground`、`border-border`）与墨色 / 朱砂色阶；朱砂只做主强调。
- **字体分工**：标题 `font-serif`，正文 `font-sans`，题眼 / 落款 `font-kai`；不要在按钮里使用楷体。
- **class 透传**：所有组件根节点接受 `class`，内部通过 `cn()` 合并，因此可用工具类做一次性微调。
- **站内 / 站外**：`AppButton` 的 `to` 渲染 `RouterLink`，`href` 渲染 `<a>`；不要用 `href` 跳站内路径。
- **无障碍**：图标按钮必须传 `aria-label`；`AppInput` 的错误与提示会自动关联 `aria-describedby`。
- **图标**：统一使用 `@lucide/vue`，`class="size-4"` 控制尺寸，装饰图标加 `aria-hidden="true"`。

## 3. 典型组合

```vue
<AppCard interactive>
  <div
    class="mb-5 inline-flex size-11 items-center justify-center rounded-sm border border-ink-900/15 bg-muted text-ink-700"
  >
    <Sparkles class="size-5" aria-hidden="true" />
  </div>
  <h3 class="text-lg font-medium tracking-[0.02em]">标题</h3>
  <p class="mt-2 text-sm leading-relaxed text-muted-foreground">说明文字。</p>
</AppCard>
```

```vue
<AppButton :to="{ name: 'design-system' }" size="lg" variant="seal">
  浏览设计系统
  <ArrowRight class="size-4" aria-hidden="true" />
</AppButton>
```

## 4. 扩展新组件

1. **判断归属**：品牌语义 → `brand`；站点骨架 → `layout`；其余无业务语义 → `ui`。
2. **定义 API**：列出 `variant` / `size` / `tone` 枚举与插槽；能复用现有组件时先组合。
3. **实现**：
   - 使用 `<script setup lang="ts">` + `withDefaults(defineProps<...>())`。
   - 变体用 `cva`，类名用 `cn()`；需要 v-model 用 `defineModel`。
   - 需要透传 class 时 `inheritAttrs: false` + `useAttrs`。
   - 只使用设计令牌，不新增硬编码颜色。
4. **测试**：在 `tests/unit/<kebab-name>.spec.ts` 覆盖渲染、事件、禁用态、aria 语义。
5. **示例**：在 `src/views/DesignSystemView.vue` 的「组件」区块加入真实示例（含明暗主题表现）。
6. **文档**：更新本文件第 1.3 节的表格与必要说明。
7. **验证**：`pnpm verify`，并在 `/design-system` 手动检查键盘操作与移动端宽度。

## 5. 设计令牌索引

| 类别   | 令牌示例                                                                                          | 定义位置                      |
| ------ | ------------------------------------------------------------------------------------------------- | ----------------------------- |
| 墨色   | `--color-ink-50…950`                                                                              | `main.css` `@theme`           |
| 朱砂   | `--color-cinnabar-50…950`、`seal`、`seal-solid`                                                   | `main.css` `@theme` / `:root` |
| 语义色 | `background` `foreground` `card` `muted` `border` `input` `ring` `seal-foreground`                | `main.css` `:root` / `.dark`  |
| 字体   | `font-serif` `font-sans` `font-kai` `font-mono`                                                   | `main.css` `@theme`           |
| 排版   | `text-display` `text-headline` `text-title`                                                       | `main.css` `@theme`           |
| 圆角   | `rounded-sm/md/lg/xl/2xl/full`                                                                    | Tailwind 默认                 |
| 阴影   | `shadow-ink` `shadow-wash` `shadow-seal`                                                          | `main.css` `@theme`           |
| 动效   | `ease-mugen` `animate-marquee/drift/float/spin-slow/seal`                                         | `main.css` `@theme` + 关键帧  |
| 工具类 | `bg-paper` `bg-ink-wash` `bg-grid` `bg-noise` `glass` `mask-radial` `mask-fade-x` `text-vertical` | `main.css` `@utility`         |

新增令牌时，同步 `content/palette.ts`（颜色）、本文件（索引）与 `docs/brand/vi.md`（规范）。

## 6. 已知取舍

- 未引入 Storybook：`/design-system` 页面即组件文档，避免示例与文档双重维护。若团队规模扩大，可将该页面迁移为 Storybook。
- 组件最小化：仅覆盖官网常用原语（按钮、徽章、卡片、输入、开关）。表格、弹层、Tabs 等按项目需要新增，遵循同一套 API 风格。
- 图标不封装：直接使用 `@lucide/vue`，避免再造一层图标组件。
- 不使用第三方动效库：品牌动效由 CSS 关键帧与 SVG 滤镜实现，减少运行时依赖。
