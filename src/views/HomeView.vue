<script setup lang="ts">
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Component as ComponentIcon,
  Infinity as InfinityIcon,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
} from '@lucide/vue'
import BrandLoader from '@/components/brand/BrandLoader.vue'
import BrandMark from '@/components/brand/BrandMark.vue'
import InkBackdrop from '@/components/brand/InkBackdrop.vue'
import SealStamp from '@/components/brand/SealStamp.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppCard from '@/components/ui/AppCard.vue'
import AppContainer from '@/components/ui/AppContainer.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { site, techStack } from '@/lib/site'

const metrics = [
  { value: '∞', label: '可扩展的模板边界' },
  { value: '四', label: 'Lint / 类型 / 测试 / 构建' },
  { value: '一', label: '次推送自动部署' },
]

const features = [
  {
    icon: Sparkles,
    title: '最新稳定技术栈',
    description:
      'Vue 3.5、Vite 8、TypeScript 6、Tailwind CSS 4、Pinia 4、Vue Router 5，全部锁定在稳定大版本，升级路径清晰。',
  },
  {
    icon: InfinityIcon,
    title: '水墨品牌 VI',
    description:
      '宣纸、浓墨、朱砂印三色构成品牌基调；墨笔无限、印章与远山背景均以代码实现，气质统一不靠手工标注。',
  },
  {
    icon: ComponentIcon,
    title: '组件与设计令牌',
    description:
      '基于 cva 的变体组件与语义色令牌，支持明暗主题；新增页面直接组合组件，而不是复制样式。',
  },
  {
    icon: Braces,
    title: '类型安全',
    description:
      'strict、noUncheckedIndexedAccess、verbatimModuleSyntax 全开，路由 meta 与组件 props 均有类型约束。',
  },
  {
    icon: ShieldCheck,
    title: '四道质量门禁',
    description:
      'ESLint + Prettier、vue-tsc、Vitest 单测与 Playwright 冒烟测试，在 pre-commit 与 CI 双重执行。',
  },
  {
    icon: Rocket,
    title: '自动化交付',
    description:
      'GitHub Actions 完成校验与构建，main 分支推送即发布 GitHub Pages，附带 SPA 深链接回退与标签发布。',
  },
]

const motifs = [
  {
    symbol: '∞',
    tag: 'Infinity',
    title: '无穷',
    description: '数学意义上的无边界，对应模板不设限的扩展空间。',
  },
  {
    symbol: 'Möbius',
    tag: 'Loop',
    title: '莫比乌斯环',
    description: '只有一个面的曲面，象征首尾相接、持续迭代的研发循环。',
  },
  {
    symbol: '無限',
    tag: 'Mugen',
    title: '无限',
    description: '日语「無限」，是品牌名 Mugen 的来源，也是不被定义的可能性。',
  },
]

const architecture = [
  { title: '品牌层', description: 'assets/styles 中的墨色、宣纸、排版令牌与 brand 组件。' },
  {
    title: '基础组件层',
    description: 'components/ui 提供无业务语义的可复用组件，统一交互与可访问性。',
  },
  {
    title: '站点层',
    description: 'views、router、content 负责页面编排与文案，换品牌只需改这两处。',
  },
  { title: '交付层', description: 'scripts 与 .github/workflows 负责构建后处理、质量门禁与部署。' },
]

const steps = [
  {
    title: '定义 PRD',
    description: '用模板中的需求模板补齐背景、目标、范围与验收标准，明确不做什么。',
  },
  {
    title: '组合页面',
    description: '复用设计系统与基础组件，仅新增业务组件；新令牌先进 main.css。',
  },
  { title: '通过门禁', description: '本地 pnpm verify 全绿，PR 触发 CI，评审聚焦行为与可访问性。' },
  { title: '合并部署', description: '合并 main 自动构建并发布 Pages，标签触发 GitHub Release。' },
]

const tree = `mugen-template/
├─ src/
│  ├─ assets/styles/    # 宣纸、墨色、朱砂与排版令牌
│  ├─ components/
│  │  ├─ brand/         # 墨笔无限、印章、水墨背景
│  │  ├─ layout/        # 页头、页脚、主题切换
│  │  └─ ui/            # 按钮、卡片、输入、开关等基础组件
│  ├─ content/          # 墨色与朱砂色板数据
│  ├─ lib/              # cn 工具与站点配置
│  ├─ router/           # 路由、标题与滚动行为
│  ├─ stores/           # Pinia 状态（主题）
│  └─ views/            # 首页 / 设计系统 / 404
├─ tests/
│  ├─ unit/             # Vitest + Vue Test Utils
│  └─ e2e/              # Playwright 冒烟用例
├─ docs/                # 品牌 VI、规范、流程文档
├─ scripts/             # 构建后处理（404 回退 / .nojekyll）
└─ .github/workflows/   # CI、Pages 部署、Release`
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative isolate overflow-hidden">
      <InkBackdrop />
      <AppContainer class="pt-14 pb-20 sm:pt-20 lg:pt-24 lg:pb-24">
        <div class="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
          <div class="flex flex-col items-start">
            <AppBadge variant="outline" tone="cinnabar" dot>
              Mugen · 水墨模板 v{{ site.version }}
            </AppBadge>

            <h1 class="mt-7 font-serif text-display">
              一次循环，<br />
              <span class="relative inline-block">
                <span class="relative z-10 text-seal">无限可能</span>
                <span
                  class="absolute inset-x-0 bottom-1.5 -z-0 h-3 bg-seal/12 blur-[7px]"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p class="mt-5 font-kai text-lg tracking-[0.14em] text-muted-foreground">
              墨落成环，一笔无尽。
            </p>

            <p class="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              {{ site.description }}从第一行代码到 GitHub Pages
              上线，模板已经把品牌、组件、规范与流水线准备好。
            </p>

            <div class="mt-9 flex flex-wrap items-center gap-3">
              <AppButton :to="{ name: 'design-system' }" size="lg" variant="seal">
                浏览设计系统
                <ArrowRight class="size-4" aria-hidden="true" />
              </AppButton>
              <AppButton href="#architecture" size="lg" variant="outline">查看模板结构</AppButton>
            </div>

            <dl
              class="mt-12 grid w-full max-w-lg grid-cols-3 divide-x divide-border border-y border-border"
            >
              <div
                v-for="(metric, index) in metrics"
                :key="metric.label"
                :class="index === 0 ? 'py-5 pr-5' : 'px-5 py-5'"
              >
                <dt class="font-serif text-3xl leading-none">{{ metric.value }}</dt>
                <dd class="mt-2 text-[0.7rem] leading-snug text-muted-foreground">
                  {{ metric.label }}
                </dd>
              </div>
            </dl>
          </div>

          <!-- 卷轴式主视觉：说明文案放在卡片内部与下方，不再与卡片重叠 -->
          <div class="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
            <div
              class="absolute -inset-8 -z-10 rounded-full bg-ink-wash blur-3xl"
              aria-hidden="true"
            />

            <div
              class="relative rounded-sm border border-ink-900/15 bg-card p-1.5 shadow-wash dark:border-ink-100/15"
            >
              <div
                class="relative overflow-hidden border border-ink-900/10 px-8 py-10 sm:px-12 sm:py-14 dark:border-ink-100/10"
              >
                <div class="absolute inset-0 bg-paper" aria-hidden="true" />
                <div class="absolute inset-0 bg-grid mask-radial opacity-40" aria-hidden="true" />

                <SealStamp class="absolute top-5 right-5" size="sm" rotate />

                <BrandMark
                  size="100%"
                  animated
                  glow
                  label="Mugen 水墨无限符号"
                  class="relative animate-float"
                />

                <div
                  class="relative mt-8 flex items-end justify-between gap-6 border-t border-border pt-5"
                >
                  <div>
                    <p
                      class="font-serif text-[0.64rem] tracking-[0.32em] text-muted-foreground uppercase"
                    >
                      Möbius Ribbon
                    </p>
                    <p class="mt-1.5 text-sm tracking-[0.08em]">∞ / 無窮 · 循環 · 無限</p>
                  </div>
                  <BrandLoader :size="38" />
                </div>
              </div>
            </div>

            <p class="mt-5 text-center font-kai text-sm tracking-[0.14em] text-muted-foreground">
              一笔墨，一生二，二生无限。
            </p>
          </div>
        </div>

        <div class="relative mt-16 overflow-hidden border-y border-border/70 mask-fade-x py-4">
          <div
            class="flex w-max animate-marquee items-center gap-3 hover:[animation-play-state:paused]"
          >
            <span
              v-for="(item, index) in [...techStack, ...techStack]"
              :key="`${item}-${index}`"
              class="inline-flex items-center gap-2 rounded-sm border border-ink-900/15 px-3 py-1 font-mono text-[0.7rem] text-muted-foreground dark:border-ink-100/15"
            >
              <span class="size-1 rounded-[1px] bg-seal/60" aria-hidden="true" />
              {{ item }}
            </span>
          </div>
        </div>
      </AppContainer>
    </section>

    <!-- 能力 -->
    <section id="features" class="scroll-mt-24 py-20 sm:py-28">
      <AppContainer>
        <SectionHeading
          eyebrow="Why Mugen"
          title="为长期维护而设计的起点"
          description="模板不是示例页面的堆叠，而是一套可被团队持续扩展的工程约定：结构、样式、类型、测试与交付都在同一个循环里。"
        />

        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AppCard v-for="feature in features" :key="feature.title" interactive class="group">
            <div
              class="mb-5 inline-flex size-11 items-center justify-center rounded-sm border border-ink-900/15 bg-muted text-ink-700 transition-colors duration-300 group-hover:border-seal/40 group-hover:text-seal dark:border-ink-100/15 dark:text-ink-200"
            >
              <component :is="feature.icon" class="size-5" aria-hidden="true" />
            </div>
            <h3 class="text-lg font-medium tracking-[0.02em]">{{ feature.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
              {{ feature.description }}
            </p>
          </AppCard>
        </div>
      </AppContainer>
    </section>

    <!-- 品牌母题 -->
    <section class="relative overflow-hidden border-y border-border bg-muted/25 py-20 sm:py-28">
      <div class="absolute inset-0 bg-grid mask-radial opacity-40" aria-hidden="true" />
      <AppContainer class="relative">
        <SectionHeading
          eyebrow="Brand Motif"
          title="三个符号，同一条循环"
          description="∞ 的形态贯穿标志、加载动效与背景水墨。无论产品如何演进，视觉语言始终回到「循环」这一个基本动作。"
          align="center"
        />

        <div class="mt-12 grid gap-5 md:grid-cols-3">
          <AppCard v-for="motif in motifs" :key="motif.title" class="flex flex-col">
            <div class="flex h-32 items-center justify-center">
              <BrandMark v-if="motif.tag === 'Infinity'" :size="120" animated glow />
              <BrandLoader v-else-if="motif.tag === 'Loop'" :size="104" />
              <div v-else class="flex items-center gap-3">
                <span class="font-serif text-5xl text-seal">無限</span>
                <SealStamp size="sm" rotate />
              </div>
            </div>
            <div class="mt-4 flex items-center gap-3">
              <span
                class="font-mono text-[0.68rem] tracking-[0.22em] text-muted-foreground uppercase"
              >
                {{ motif.tag }}
              </span>
              <span class="h-px flex-1 bg-border" aria-hidden="true" />
            </div>
            <h3 class="mt-3 text-lg font-medium">{{ motif.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
              {{ motif.description }}
            </p>
          </AppCard>
        </div>
      </AppContainer>
    </section>

    <!-- 结构 -->
    <section id="architecture" class="scroll-mt-24 py-20 sm:py-28">
      <AppContainer>
        <div class="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Architecture"
              title="结构清晰，按需扩展"
              description="分层只解决一件事：当需求变化时，你知道该改哪一层。品牌改动落在令牌与 brand 组件，业务改动落在 views 与 content。"
            />

            <ul class="mt-8 flex flex-col gap-4">
              <li v-for="item in architecture" :key="item.title" class="flex gap-3">
                <span
                  class="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-[1px] bg-seal/10 text-seal"
                >
                  <Check class="size-3" aria-hidden="true" />
                </span>
                <div>
                  <p class="text-sm font-medium">{{ item.title }}</p>
                  <p class="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {{ item.description }}
                  </p>
                </div>
              </li>
            </ul>

            <AppButton
              :href="`${site.repository}/blob/main/AGENTS.md`"
              target="_blank"
              variant="link"
              class="mt-7 px-0"
            >
              阅读 AGENTS.md
              <ArrowUpRight class="size-3.5" aria-hidden="true" />
            </AppButton>
          </div>

          <div
            class="overflow-hidden rounded-sm border border-ink-900/20 bg-ink-950 text-ink-100 shadow-wash"
          >
            <div class="flex items-center gap-2 border-b border-ink-100/10 px-4 py-3">
              <span class="size-2 rounded-[1px] bg-seal" aria-hidden="true" />
              <span class="size-2 rounded-[1px] bg-ink-500" aria-hidden="true" />
              <span class="size-2 rounded-[1px] bg-ink-700" aria-hidden="true" />
              <span class="ml-2 font-mono text-[0.7rem] text-ink-300">project tree</span>
            </div>
            <pre
              class="overflow-x-auto px-5 py-5 font-mono text-[0.76rem] leading-relaxed text-ink-200"
            ><code>{{ tree }}</code></pre>
          </div>
        </div>
      </AppContainer>
    </section>

    <!-- 流程 -->
    <section id="workflow" class="scroll-mt-24 pb-20 sm:pb-28">
      <AppContainer>
        <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Workflow"
            title="从 PRD 到上线的四道循环"
            description="每一步都有明确的产出物与验收标准，AI 与人类开发者共用同一套流程。"
          />
          <AppButton
            :href="`${site.repository}/blob/main/docs/development/workflow.md`"
            target="_blank"
            variant="outline"
            class="shrink-0"
          >
            查看完整流程
            <ArrowUpRight class="size-4" aria-hidden="true" />
          </AppButton>
        </div>

        <ol class="mt-12 grid gap-4 md:grid-cols-4">
          <li
            v-for="(step, index) in steps"
            :key="step.title"
            class="relative rounded-sm border border-border bg-card p-6 shadow-ink"
          >
            <span class="font-serif text-sm text-seal">0{{ index + 1 }}</span>
            <h3 class="mt-3 text-base font-medium">{{ step.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted-foreground">{{ step.description }}</p>
            <span
              v-if="index < steps.length - 1"
              class="absolute top-1/2 -right-3 hidden text-border md:block"
              aria-hidden="true"
            >
              <ArrowRight class="size-5" />
            </span>
          </li>
        </ol>
      </AppContainer>
    </section>

    <!-- CTA -->
    <section class="pb-8 sm:pb-16">
      <AppContainer>
        <div
          class="relative overflow-hidden rounded-sm border border-ink-900/15 bg-card p-8 shadow-wash sm:p-14"
        >
          <div class="absolute inset-0 bg-paper" aria-hidden="true" />
          <div class="absolute inset-0 bg-grid mask-radial opacity-30" aria-hidden="true" />
          <div
            class="pointer-events-none absolute -top-20 -right-16 size-64 rounded-full bg-ink-wash blur-2xl"
            aria-hidden="true"
          />
          <div class="absolute top-8 right-8 hidden sm:block">
            <SealStamp rotate />
          </div>

          <div class="relative max-w-2xl">
            <AppBadge tone="cinnabar" variant="soft" dot>Start from ∞</AppBadge>
            <h2 class="mt-5 text-headline">把你的下一个想法，接入这个无限循环。</h2>
            <p class="mt-4 text-base leading-relaxed text-muted-foreground">
              克隆仓库，替换 content 中的文案与 main.css
              中的墨色令牌，即可得到一套完整的、可部署的产品官网。
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <AppButton :href="site.repository" target="_blank" size="lg" variant="seal">
                在 GitHub 上使用模板
                <ArrowUpRight class="size-4" aria-hidden="true" />
              </AppButton>
              <AppButton :to="{ name: 'design-system' }" size="lg" variant="outline">
                <Layers class="size-4" aria-hidden="true" />
                查看组件库
              </AppButton>
            </div>
          </div>
        </div>
      </AppContainer>
    </section>
  </div>
</template>
