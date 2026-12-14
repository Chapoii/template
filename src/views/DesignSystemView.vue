<script setup lang="ts">
import { ref } from 'vue'
import BrandLoader from '@/components/brand/BrandLoader.vue'
import BrandLogo from '@/components/brand/BrandLogo.vue'
import BrandMark from '@/components/brand/BrandMark.vue'
import InfinityDivider from '@/components/brand/InfinityDivider.vue'
import InkBackdrop from '@/components/brand/InkBackdrop.vue'
import SealStamp from '@/components/brand/SealStamp.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppCard from '@/components/ui/AppCard.vue'
import AppContainer from '@/components/ui/AppContainer.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSwitch from '@/components/ui/AppSwitch.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { palette } from '@/content/palette'
import { site } from '@/lib/site'

const sections = [
  { id: 'brand', label: '品牌标识' },
  { id: 'color', label: '色彩' },
  { id: 'typography', label: '排版' },
  { id: 'shape', label: '圆角与阴影' },
  { id: 'components', label: '组件' },
  { id: 'motion', label: '动效' },
]

const buttonVariants = ['primary', 'seal', 'secondary', 'outline', 'ghost', 'link'] as const
const badgeTones = ['ink', 'cinnabar', 'neutral'] as const
const radii = [
  { token: 'rounded-sm', value: '4px' },
  { token: 'rounded-md', value: '6px' },
  { token: 'rounded-lg', value: '8px' },
  { token: 'rounded-xl', value: '12px' },
  { token: 'rounded-2xl', value: '16px' },
  { token: 'rounded-full', value: '9999px' },
]

const email = ref('')
const search = ref('')
const notify = ref(true)
const autoUpdate = ref(false)

const usageCode = `// 1. 引入组件
import AppButton from '@/components/ui/AppButton.vue'

// 2. 在模板中直接使用
<AppButton variant="seal" size="lg">开始使用</AppButton>`
</script>

<template>
  <div class="relative isolate">
    <InkBackdrop variant="section" />

    <AppContainer class="py-16 sm:py-20">
      <div class="max-w-3xl">
        <AppBadge variant="outline" tone="cinnabar" dot>
          Design System · v{{ site.version }}
        </AppBadge>
        <h1 class="mt-6 text-headline">Mugen 设计系统</h1>
        <p class="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          以宣纸、浓墨与朱砂构成的水墨界面系统：品牌符号、色彩、排版、组件与动效都在这里可视化。每个示例直接渲染真实组件与令牌，改代码即改文档。
        </p>
      </div>

      <div class="mt-14 grid gap-12 lg:grid-cols-[190px_minmax(0,1fr)]">
        <aside class="hidden lg:block">
          <nav class="sticky top-24 flex flex-col gap-1" aria-label="设计系统章节">
            <a
              v-for="section in sections"
              :key="section.id"
              :href="`#${section.id}`"
              class="rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {{ section.label }}
            </a>
          </nav>
        </aside>

        <div class="flex min-w-0 flex-col gap-20">
          <!-- 品牌标识 -->
          <section id="brand" class="scroll-mt-24">
            <SectionHeading
              eyebrow="01 · Brand"
              title="品牌标识"
              description="标志是一笔写就的无限：等宽墨迹构成 ∞，边缘保留笔锋的毛涩感；朱砂印章是落款。最小使用宽度 24px，四周留白不小于标志高度的 1/4。"
            />

            <div class="mt-8 grid gap-5 md:grid-cols-2">
              <AppCard padding="sm">
                <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">墨笔主标</p>
                <div
                  class="mt-3 flex h-36 items-center justify-center rounded-sm border border-border/70 bg-muted/40"
                >
                  <BrandMark :size="220" animated glow />
                </div>
                <p class="mt-3 text-xs text-muted-foreground">默认用法，墨色随主题自动反转。</p>
              </AppCard>

              <AppCard padding="sm">
                <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">单色墨标</p>
                <div class="mt-3 flex h-36 items-center justify-center rounded-sm bg-ink-950">
                  <BrandMark :size="220" mono class="text-ink-50" />
                </div>
                <p class="mt-3 text-xs text-muted-foreground">单色印刷、深色纸面或极小尺寸使用。</p>
              </AppCard>

              <AppCard padding="sm">
                <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  组合标与印章
                </p>
                <div
                  class="mt-3 flex h-36 flex-col items-center justify-center gap-5 rounded-sm border border-border/70 bg-muted/40"
                >
                  <div class="flex items-center gap-4">
                    <BrandLogo size="lg" :link="false" subtitle />
                    <SealStamp size="sm" rotate />
                  </div>
                  <BrandLogo size="sm" :link="false" :subtitle="false" />
                </div>
                <p class="mt-3 text-xs text-muted-foreground">
                  页头使用 md，页脚与落地页使用 lg；印章仅作落款点缀。
                </p>
              </AppCard>

              <AppCard padding="sm">
                <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">加载动效</p>
                <div
                  class="mt-3 flex h-36 flex-col items-center justify-center gap-4 rounded-sm border border-border/70 bg-muted/40"
                >
                  <BrandLoader :size="96" label="加载中" />
                  <BrandLoader :size="44" />
                </div>
                <p class="mt-3 text-xs text-muted-foreground">
                  朱砂光点沿无限路径流动，用于路由切换与数据加载。
                </p>
              </AppCard>
            </div>

            <div class="mt-5 rounded-sm border border-border bg-muted/30 px-6 py-5">
              <ul class="grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
                <li>不拉伸、不旋转、不改变笔锋方向。</li>
                <li>不叠加投影或描边，不置于高噪点图片上。</li>
                <li>印章不放大、不改变朱砂色相。</li>
              </ul>
            </div>
          </section>

          <!-- 色彩 -->
          <section id="color" class="scroll-mt-24">
            <SectionHeading
              eyebrow="02 · Color"
              title="色彩"
              description="墨分五色：以 ink 色阶承担结构、文字与层次，朱砂（cinnabar）只做落款与点睛。正文与背景使用语义令牌，自动适配明暗主题。"
            />

            <div class="mt-8 flex flex-col gap-8">
              <div v-for="group in palette" :key="group.token">
                <div class="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 class="text-base font-medium">{{ group.name }}</h3>
                  <code class="font-mono text-xs text-muted-foreground">
                    --color-{{ group.token }}-500
                  </code>
                </div>
                <p class="mt-1 text-xs text-muted-foreground">{{ group.description }}</p>

                <div class="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-11">
                  <div
                    v-for="shade in group.shades"
                    :key="shade.step"
                    class="overflow-hidden rounded-sm border border-border"
                  >
                    <div
                      class="flex h-16 items-end justify-end p-2"
                      :class="shade.step >= 400 ? 'text-white/85' : 'text-black/50'"
                      :style="{ backgroundColor: shade.hex }"
                    >
                      <span class="font-mono text-[0.6rem]">{{ shade.step }}</span>
                    </div>
                    <div
                      class="bg-card px-2 py-1.5 font-mono text-[0.56rem] text-muted-foreground uppercase"
                    >
                      {{ shade.hex }}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div class="rounded-sm border border-border bg-background p-4">
                <p class="text-xs text-muted-foreground">background / foreground</p>
                <p class="mt-2 text-sm">正文内容示例 Aa</p>
              </div>
              <div class="rounded-sm border border-border bg-card p-4">
                <p class="text-xs text-muted-foreground">card</p>
                <p class="mt-2 text-sm">卡片背景 Aa</p>
              </div>
              <div class="rounded-sm border border-border bg-muted p-4">
                <p class="text-xs text-muted-foreground">muted</p>
                <p class="mt-2 text-sm">弱化区块 Aa</p>
              </div>
              <div class="rounded-sm border border-border bg-foreground p-4 text-background">
                <p class="text-xs opacity-70">foreground 反色</p>
                <p class="mt-2 text-sm">高对比强调 Aa</p>
              </div>
            </div>
          </section>

          <!-- 排版 -->
          <section id="typography" class="scroll-mt-24">
            <SectionHeading
              eyebrow="03 · Typography"
              title="排版"
              description="标题用宋体立骨，正文用黑体承载信息，楷体只出现在slogan与落款处。全部使用系统字体栈，避免外部字体阻塞首屏。"
            />

            <AppCard class="mt-8">
              <div class="flex flex-col gap-8">
                <div>
                  <p class="font-mono text-[0.65rem] text-muted-foreground">
                    text-display / serif / 500
                  </p>
                  <p class="mt-2 font-serif text-display">无限可能</p>
                </div>
                <div>
                  <p class="font-mono text-[0.65rem] text-muted-foreground">
                    text-headline / serif / 500
                  </p>
                  <p class="mt-2 font-serif text-headline">莫比乌斯环上的产品叙事</p>
                </div>
                <div>
                  <p class="font-mono text-[0.65rem] text-muted-foreground">
                    text-title / serif / 500
                  </p>
                  <p class="mt-2 font-serif text-title">组件化的页面结构</p>
                </div>
                <div>
                  <p class="font-mono text-[0.65rem] text-muted-foreground">
                    font-kai / 题眼与落款
                  </p>
                  <p class="mt-2 font-kai text-lg tracking-[0.16em] text-muted-foreground">
                    墨落成环，一笔无尽。
                  </p>
                </div>
                <div>
                  <p class="font-mono text-[0.65rem] text-muted-foreground">
                    text-base / 400 / leading-relaxed
                  </p>
                  <p class="mt-2 max-w-2xl text-base leading-relaxed">
                    一段正文示例。Mugen
                    的排版目标是让技术内容读起来安静、清晰、有节奏，避免用过大的字号制造声量。
                  </p>
                </div>
                <div>
                  <p class="font-mono text-[0.65rem] text-muted-foreground">font-mono / code</p>
                  <p class="mt-2 font-mono text-sm text-muted-foreground">
                    pnpm create mugen · ∞ · 朱砂 #a8382a
                  </p>
                </div>
              </div>
            </AppCard>

            <div class="mt-5 grid gap-4 sm:grid-cols-2">
              <AppCard padding="sm">
                <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">字体栈</p>
                <p class="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
                  宋体：Songti SC · Noto Serif SC · SimSun<br />
                  黑体：Inter · PingFang SC · Microsoft YaHei<br />
                  楷体：Kaiti SC · STKaiti · KaiTi
                </p>
              </AppCard>
              <AppCard padding="sm">
                <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">使用建议</p>
                <p class="mt-3 text-xs leading-relaxed text-muted-foreground">
                  单页最多两级标题；正文宽度控制在 65–75
                  字符；数字与版本号使用等宽字体；楷体不超过两处。
                </p>
              </AppCard>
            </div>
          </section>

          <!-- 圆角与阴影 -->
          <section id="shape" class="scroll-mt-24">
            <SectionHeading
              eyebrow="04 · Shape"
              title="圆角与阴影"
              description="界面以纸为面、以线为骨：圆角克制，边框是主要分隔手段；阴影只表达纸面叠放，不做发光装饰。"
            />

            <div class="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              <div
                v-for="radius in radii"
                :key="radius.token"
                class="flex flex-col items-center gap-3 rounded-sm border border-border bg-card p-4"
              >
                <div
                  class="size-16 border border-ink-400/50 bg-ink-900/5 dark:bg-ink-100/10"
                  :class="radius.token"
                />
                <code class="font-mono text-[0.62rem] text-muted-foreground">{{
                  radius.value
                }}</code>
              </div>
            </div>

            <div class="mt-6 grid gap-4 sm:grid-cols-2">
              <div class="rounded-sm border border-border bg-card p-6 shadow-ink">
                <p class="text-sm font-medium">shadow-ink</p>
                <p class="mt-2 text-xs text-muted-foreground">卡片、下拉与浮层的默认层级。</p>
              </div>
              <div class="rounded-sm border border-seal/30 bg-card p-6 shadow-seal">
                <p class="text-sm font-medium">shadow-seal</p>
                <p class="mt-2 text-xs text-muted-foreground">朱砂按钮与印章的落款阴影。</p>
              </div>
            </div>
          </section>

          <!-- 组件 -->
          <section id="components" class="scroll-mt-24">
            <SectionHeading
              eyebrow="05 · Components"
              title="组件"
              description="基础组件不包含业务语义，通过 variant / size / tone 组合出表达力。所有交互元素带键盘焦点样式与 aria 语义。"
            />

            <AppCard class="mt-8">
              <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">按钮 · 变体</p>
              <div class="mt-4 flex flex-wrap items-center gap-3">
                <AppButton v-for="variant in buttonVariants" :key="variant" :variant="variant">
                  {{ variant }}
                </AppButton>
              </div>

              <div class="my-6 h-px bg-border" aria-hidden="true" />

              <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">
                按钮 · 尺寸与状态
              </p>
              <div class="mt-4 flex flex-wrap items-center gap-3">
                <AppButton size="sm">Small</AppButton>
                <AppButton size="md">Medium</AppButton>
                <AppButton size="lg">Large</AppButton>
                <AppButton size="icon" aria-label="图标按钮">∞</AppButton>
                <AppButton loading>提交中</AppButton>
                <AppButton disabled>禁用</AppButton>
              </div>

              <div class="my-6 h-px bg-border" aria-hidden="true" />

              <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">徽章</p>
              <div class="mt-4 flex flex-wrap items-center gap-3">
                <AppBadge v-for="tone in badgeTones" :key="tone" :tone="tone" variant="soft" dot>
                  {{ tone }}
                </AppBadge>
                <AppBadge tone="cinnabar" variant="solid">v{{ site.version }}</AppBadge>
                <AppBadge tone="neutral" variant="outline">outline</AppBadge>
              </div>
            </AppCard>

            <div class="mt-5 grid gap-5 md:grid-cols-2">
              <AppCard>
                <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">输入框</p>
                <div class="mt-4 flex flex-col gap-5">
                  <AppInput
                    v-model="email"
                    label="邮箱"
                    type="email"
                    placeholder="you@mugen.dev"
                    hint="用于接收模板更新与发布说明。"
                    required
                  />
                  <AppInput v-model="search" label="搜索" placeholder="搜索组件、令牌…" size="sm" />
                  <AppInput
                    label="错误状态"
                    model-value="not-an-email"
                    error="请输入有效的邮箱地址。"
                  />
                </div>
              </AppCard>

              <AppCard class="flex flex-col gap-6">
                <div>
                  <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">开关</p>
                  <div class="mt-4 flex flex-col gap-5">
                    <AppSwitch
                      v-model="notify"
                      label="发布通知"
                      description="新版本发布时发送邮件。"
                    />
                    <AppSwitch
                      v-model="autoUpdate"
                      label="自动更新"
                      description="合并 main 后自动部署。"
                    />
                    <AppSwitch :model-value="true" label="禁用状态" disabled />
                  </div>
                </div>

                <div class="mt-auto rounded-2xl border border-border bg-muted/40 p-4">
                  <p class="text-xs text-muted-foreground">
                    组件通过 <code class="font-mono text-foreground">defineModel</code> 支持
                    v-model，无需额外事件约定。
                  </p>
                </div>
              </AppCard>
            </div>

            <AppCard class="mt-5" padding="sm">
              <div class="flex items-center justify-between">
                <p class="text-xs tracking-[0.18em] text-muted-foreground uppercase">使用示例</p>
                <AppBadge tone="neutral" variant="outline">Vue SFC</AppBadge>
              </div>
              <pre
                class="mt-3 overflow-x-auto rounded-2xl bg-muted/60 p-4 font-mono text-[0.72rem] leading-relaxed text-muted-foreground"
              ><code>{{ usageCode }}</code></pre>
            </AppCard>
          </section>

          <!-- 动效 -->
          <section id="motion" class="scroll-mt-24">
            <SectionHeading
              eyebrow="06 · Motion"
              title="动效"
              description="动效只服务于理解：出现时给出方向，循环时表达持续。所有动画在 prefers-reduced-motion 下自动降级。"
            />

            <div class="mt-8 grid gap-5 md:grid-cols-3">
              <AppCard padding="sm">
                <div class="flex h-28 items-center justify-center">
                  <BrandLoader :size="96" />
                </div>
                <p class="mt-3 font-mono text-[0.65rem] text-muted-foreground">comet · 2s linear</p>
                <p class="mt-1 text-xs text-muted-foreground">循环光点，表达持续进行中的任务。</p>
              </AppCard>

              <AppCard padding="sm">
                <div class="flex h-28 items-center justify-center">
                  <div class="animate-float">
                    <BrandMark :size="120" glow />
                  </div>
                </div>
                <p class="mt-3 font-mono text-[0.65rem] text-muted-foreground">
                  float · 12s ease-in-out
                </p>
                <p class="mt-1 text-xs text-muted-foreground">缓慢漂浮，用于英雄区的品牌主视觉。</p>
              </AppCard>

              <AppCard padding="sm">
                <div class="flex h-28 flex-col items-center justify-center gap-3">
                  <span
                    class="inline-flex size-10 animate-spin-slow items-center justify-center rounded-full border border-dashed border-seal/50 font-serif text-seal"
                  >
                    ∞
                  </span>
                </div>
                <p class="mt-3 font-mono text-[0.65rem] text-muted-foreground">
                  spin-slow · 24s linear
                </p>
                <p class="mt-1 text-xs text-muted-foreground">环境动效，用于等待态或装饰环。</p>
              </AppCard>
            </div>

            <div class="mt-6 grid gap-4 sm:grid-cols-2">
              <div class="rounded-sm border border-border bg-card p-5">
                <p class="text-sm font-medium">缓动曲线</p>
                <p class="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
                  --ease-mugen: cubic-bezier(0.22, 1, 0.36, 1)
                </p>
                <p class="mt-2 text-xs text-muted-foreground">
                  用于位移与缩放，快速启动、柔和收尾。
                </p>
              </div>
              <div class="rounded-sm border border-border bg-card p-5">
                <p class="text-sm font-medium">时长约定</p>
                <p class="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
                  150ms / 200ms / 300ms / 2000ms
                </p>
                <p class="mt-2 text-xs text-muted-foreground">
                  交互反馈 150–200ms，页面过渡 300ms，循环动效 2s 起。
                </p>
              </div>
            </div>

            <InfinityDivider class="mt-14" />
          </section>
        </div>
      </div>
    </AppContainer>
  </div>
</template>
