# 代码开发规范

本规范约束 `src/`、`tests/` 与构建配置。与 `AGENTS.md` 冲突时，以本文件为准；新增例外需在 PR 中说明理由。

## 1. 基本原则

1. **先复用，再抽象**：优先组合已有组件与令牌；同类逻辑出现第三次再抽 composable。
2. **样式即令牌**：颜色、字号、圆角、阴影、动效曲线只来自 `main.css`，不在组件里发明新值。
3. **边界清晰**：`components/ui` 不含业务语义；页面文案与编排留在 `views` / `content`。
4. **可访问性是默认值**：语义标签、键盘操作、焦点可见、尊重减少动效。
5. **小步提交**：一个提交只做一件事，代码与文档同步更新。

## 2. 目录与命名

| 类型       | 位置                      | 命名                          | 示例                   |
| ---------- | ------------------------- | ----------------------------- | ---------------------- |
| 页面       | `src/views`               | PascalCase + `View`           | `DesignSystemView.vue` |
| 基础组件   | `src/components/ui`       | PascalCase + `App` 前缀       | `AppButton.vue`        |
| 品牌组件   | `src/components/brand`    | PascalCase + `Brand` / 语义名 | `BrandMark.vue`        |
| 布局组件   | `src/components/layout`   | PascalCase + `App` 前缀       | `AppHeader.vue`        |
| 组合式函数 | `src/composables`         | `useXxx.ts`                   | `useDocumentTitle.ts`  |
| 状态       | `src/stores`              | `useXxxStore`                 | `useThemeStore`        |
| 工具函数   | `src/lib`                 | camelCase                     | `cn.ts`、`site.ts`     |
| 类型       | 就近定义或 `src/types`    | PascalCase                    | `NavItem`              |
| 测试       | `tests/unit`、`tests/e2e` | `<被测对象>.spec.ts`          | `app-button.spec.ts`   |

- 文件与目录一律 kebab-case（Vue 单文件组件除外）。
- 变量、函数 camelCase；常量 UPPER_SNAKE_CASE；类型、接口 PascalCase。
- 布尔变量以 `is` / `has` / `should` 开头；事件处理函数以 `handle` 或动词开头。

## 3. Vue 单文件组件

### 3.1 结构

```vue
<script setup lang="ts">
// 1. 外部依赖
// 2. 组件内类型
// 3. props / emits / model
// 4. 计算属性与状态
// 5. 方法
</script>

<template>
  <!-- 根节点保持单一；区块之间用注释分隔 -->
</template>
```

- 顺序固定：`script` → `template` → `style`（ESLint `vue/block-order` 强制）。
- 一律 `<script setup lang="ts">`，不使用 Options API；`<style>` 块默认不需要（Tailwind 优先），确需时使用 `scoped`。
- 组件文件名与组件名一致；PascalCase，多词命名（`AppButton` 而非 `Button`）。

### 3.2 Props

```ts
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'outline'
    disabled?: boolean
  }>(),
  { variant: 'primary', disabled: false },
)
```

- 使用类型声明而非运行时对象；可选值用字面量联合类型。
- 布尔默认值显式写 `false`；对象/数组默认值用工厂函数。
- 不在子组件内修改 props；需要双向绑定用 `defineModel`。

### 3.3 v-model

```ts
const model = defineModel<boolean>({ default: false })
```

- 多个 v-model 使用具名 model：`defineModel<string>('query')`。
- 组件对外暴露的事件保持 Vue 默认命名（`update:modelValue`）。

### 3.4 class 透传

需要合并外部 class 的组件使用 `inheritAttrs: false` + `cn()`：

```ts
defineOptions({ inheritAttrs: false })
const attrs = useAttrs()
const classes = computed(() => cn(base(...), attrs.class))
```

- 不要把 `class` 直接拼到字符串里，避免 Tailwind 冲突无法覆盖。
- 根节点必须是单一元素或单一动态组件。

### 3.5 插槽与动态组件

- 插槽命名使用 kebab-case（`#prefix`），默认插槽不命名。
- 动态组件使用 `<component :is="...">`；图标组件从 `@lucide/vue` 显式引入，不做全局注册。
- 页面级懒加载：`component: () => import('@/views/XxxView.vue')`。

### 3.6 模板写法

- 属性顺序：静态属性 → 动态绑定 → 事件；同类按语义分组。
- 表达式保持简单；超过一个三元或两次方法调用时提取为 `computed`。
- 不在模板中调用有副作用的函数。
- 列表必须提供稳定 `key`，禁止用数组索引作为业务列表的 key。

## 4. TypeScript

- `strict`、`noUnusedLocals`、`noUncheckedIndexedAccess`、`verbatimModuleSyntax` 全开，不要通过 `@ts-ignore` 绕过。
- 类型导入使用 `import type` 或内联 `type`：`import { type RouteLocationRaw } from 'vue-router'`。
- 禁止 `any`；确实未知用 `unknown` 并在边界收窄。
- 对外 API（组件 props、store 返回值、工具函数）必须有显式返回类型或可推导的字面量类型。
- 环境变量通过 `ImportMetaEnv` 声明（`env.d.ts`），不在业务代码里读 `process.env`。
- 全局注入的构建常量（`__APP_VERSION__`）必须在使用处有声明。

## 5. 样式规范

### 5.1 Tailwind 使用

- 工具类直接写在模板中；重复三次以上的组合才提取组件或 CSS 工具类。
- 允许一次性布局使用任意值（`w-[34rem]`、`[animation-delay:-8s]`），但颜色、字号、圆角、阴影禁止任意值。
- 响应式使用移动优先断点：`sm:` → `md:` → `lg:`，不为单一屏幕写定制断点。
- 暗色主题使用 `dark:` 变体或语义令牌；优先使用语义令牌，减少 `dark:` 分支。
- 字体按语义使用：标题 `font-serif`、正文 `font-sans`、题眼 / 落款 `font-kai`；朱砂 `seal` 仅用于落款级强调。
- 不使用彩色渐变、玻璃拟态与霓虹发光，保持纸面与墨色的克制。
- 不使用 `!important`（`!` 前缀）；确有必要时在 PR 中说明。

### 5.2 组件变体

```ts
const base = cva('inline-flex items-center rounded-full transition-all', {
  variants: {
    variant: {
      primary: 'bg-foreground text-background',
      seal: 'bg-seal text-seal-foreground',
      outline: 'border border-ink-900/20',
    },
    size: { sm: 'h-9 px-4', md: 'h-11 px-6' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
})
```

- 变体命名保持 `variant` / `size` / `tone` 三轴，避免新增布尔 prop。
- `compoundVariants` 用于「色 + 形态」组合，不要写爆炸式条件判断。
- 变体样式与组件同文件，不抽到独立 CSS 文件。

### 5.3 新增令牌

1. 在 `main.css` 的 `@theme` 中定义（颜色需提供完整 50–950 色阶）。
2. 语义色同时补充 `:root` 与 `.dark`。
3. 更新 `content/palette.ts` 与 `docs/brand/vi.md`。
4. 在 `/design-system` 验证。

### 5.4 全局样式边界

- `main.css` 只放：`@theme`、语义变量、`@layer base`、`@utility`、关键帧、第三方极少量覆盖。
- 不在 `main.css` 写具体页面/组件选择器。
- 滚动条、选中文本等全局样式已存在，不要重复定义。

## 6. 状态与路由

- Pinia 使用 setup store；状态用 `ref` / `computed`，副作用放 `watchEffect` 并注意 SSR/测试环境守卫。
- 持久化统一用 `@vueuse/core` 的 `useStorage`，键名以 `mugen-` 前缀。
- 不在组件中直接操作 `document.documentElement`；主题逻辑集中在 `stores/theme.ts`。
- 路由必须填写 `meta.title`；需要 SEO 时扩展 `meta.description`。
- 站内链接使用 `RouterLink` / `AppButton :to`，禁止 `<a href="/xxx">` 造成整页刷新。
- 滚动与锚点行为由 `scrollBehavior` 统一处理，页面内锚点元素需带 `scroll-mt-24`。

## 7. 可访问性

- 使用语义标签：`header` / `nav` / `main` / `footer` / `button`；可点击元素优先 `<button>`。
- 图标按钮必须有 `aria-label`；纯装饰图标加 `aria-hidden="true"`。
- 表单控件必须有 `<label for>` 或 `aria-label`，错误信息通过 `aria-describedby` 关联。
- 焦点样式由全局 `:focus-visible` 提供，不要移除 outline 或仅用颜色变化表达焦点。
- 颜色不是唯一信息载体；状态同时提供文案或图形。
- 动画遵守 `prefers-reduced-motion`（已在全局兜底，自定义动画不要使用 `!important` 绕过）。

## 8. 测试

- 单元测试覆盖：工具函数、store 状态迁移、组件渲染与交互、可访问性语义。
- 命名采用「被测对象 + 行为」：`it('loading 时禁用交互并标记 aria-busy')`。
- 断言优先用户可见的结果（文本、role、class），少断言内部实现。
- E2E 只覆盖关键路径（首页、设计系统、404、主题切换），不复制单测。
- 覆盖率阈值：行/函数/语句 60%，分支 70%；新增纯逻辑代码应高于阈值。
- 修复缺陷时先补一个失败的测试，再修复。

## 9. 性能与资源

- 页面组件按路由懒加载；首屏不引入大体积第三方库。
- 图标按需引入（具名导入），不整包注册。
- 图片使用 `webp`/`avif` + 明确宽高，避免布局抖动；背景装饰图使用 CSS 渐变或内联 SVG。
- 动画仅使用 `transform` / `opacity`；模糊与阴影不参与逐帧动画。
- 构建产物超过 900KB 的 chunk 需评估拆分。

## 10. 注释与文档

- 注释解释「为什么」，不重复代码「做了什么」。
- 公共组件、composable、store、工具函数写简短 JSDoc，说明参数与边界。
- 新增能力必须更新对应文档：组件 → `component-library.md`，流程 → `workflow.md`，品牌 → `vi.md`。
- 临时方案使用 `// TODO(owner, 日期): 说明`，并在同一迭代内处理。

## 11. 提交前检查

```bash
pnpm verify          # lint + format + 类型 + 单测 + 构建
```

- [ ] 无新增硬编码色值 / 字号 / 圆角
- [ ] 无 `any`、`@ts-ignore`、`console.log`
- [ ] 明暗主题、移动端宽度均已检查
- [ ] 新组件有测试与设计系统示例
- [ ] 交互元素可键盘操作且焦点可见
- [ ] 文档已同步
