<script setup lang="ts">
import { ArrowUpRight, Menu, X } from '@lucide/vue'
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import BrandLogo from '@/components/brand/BrandLogo.vue'
import ThemeToggle from '@/components/layout/ThemeToggle.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { site } from '@/lib/site'

const route = useRoute()
const open = ref(false)

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)

const navLinkClass =
  'relative rounded-sm px-3.5 py-2 text-sm tracking-[0.06em] text-muted-foreground transition-colors duration-200 after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-seal after:transition-transform after:duration-300 hover:text-foreground'
const navActiveClass = 'text-foreground after:scale-x-100'

/** 只对精确路径高亮，避免 /design-system#brand 等锚点同时点亮多个导航项 */
function isNavActive(to: string): boolean {
  return !to.includes('#') && route.path === to
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-border/70 glass">
    <div class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
      <BrandLogo />

      <nav class="hidden items-center gap-1 md:flex" aria-label="主导航">
        <RouterLink
          v-for="item in site.nav"
          :key="item.to"
          :to="item.to"
          :class="[navLinkClass, isNavActive(item.to) && navActiveClass]"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-2">
        <a
          :href="site.repository"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden size-10 items-center justify-center rounded-sm border border-ink-900/20 text-muted-foreground transition-colors duration-200 hover:border-seal/50 hover:bg-muted hover:text-foreground sm:inline-flex dark:border-ink-100/20"
          aria-label="打开 GitHub 仓库"
        >
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </a>

        <ThemeToggle />

        <AppButton :to="{ name: 'design-system' }" size="sm" class="hidden lg:inline-flex">
          浏览组件库
        </AppButton>

        <button
          type="button"
          class="inline-flex size-10 items-center justify-center rounded-sm border border-ink-900/20 text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground md:hidden dark:border-ink-100/20"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          :aria-label="open ? '关闭菜单' : '打开菜单'"
          @click="open = !open"
        >
          <component :is="open ? X : Menu" class="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-mugen"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition duration-150 ease-mugen"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div v-if="open" id="mobile-nav" class="border-t border-border/70 md:hidden">
        <nav class="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4" aria-label="移动端导航">
          <RouterLink
            v-for="item in site.nav"
            :key="item.to"
            :to="item.to"
            :class="[
              'rounded-sm px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
              isNavActive(item.to) && 'bg-muted text-foreground',
            ]"
          >
            {{ item.label }}
          </RouterLink>
          <AppButton :to="{ name: 'design-system' }" block class="mt-2">浏览组件库</AppButton>
        </nav>
      </div>
    </Transition>
  </header>
</template>
