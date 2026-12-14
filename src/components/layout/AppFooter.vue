<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { RouterLink } from 'vue-router'
import BrandLogo from '@/components/brand/BrandLogo.vue'
import SealStamp from '@/components/brand/SealStamp.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import AppContainer from '@/components/ui/AppContainer.vue'
import { site } from '@/lib/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative mt-24 border-t border-border">
    <div
      class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-seal/40 to-transparent"
      aria-hidden="true"
    />
    <AppContainer class="py-16">
      <div class="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
        <div class="flex flex-col gap-6">
          <div class="flex items-center gap-4">
            <BrandLogo size="lg" subtitle />
            <SealStamp size="sm" rotate label="Mugen 无限印章" />
          </div>
          <p class="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {{ site.description }}
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <AppBadge tone="neutral" variant="outline" dot>v{{ site.version }}</AppBadge>
            <a
              :href="site.repository"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-seal"
            >
              GitHub
              <ArrowUpRight class="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div v-for="group in site.footerGroups" :key="group.title">
            <h3
              class="font-serif text-[0.78rem] font-medium tracking-[0.24em] text-foreground uppercase"
            >
              {{ group.title }}
            </h3>
            <ul class="mt-4 flex flex-col gap-2.5">
              <li v-for="link in group.links" :key="link.label">
                <RouterLink
                  v-if="link.to"
                  :to="link.to"
                  class="text-sm text-muted-foreground transition-colors hover:text-seal"
                >
                  {{ link.label }}
                </RouterLink>
                <a
                  v-else
                  :href="link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-sm text-muted-foreground transition-colors hover:text-seal"
                >
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        class="mt-14 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <p class="text-xs tracking-[0.08em] text-muted-foreground">
          © {{ year }} Mugen · 无限。墨落成环，气韵生生。
        </p>
        <p class="font-mono text-xs text-muted-foreground">
          Vue · Vite · Tailwind CSS · TypeScript
        </p>
      </div>
    </AppContainer>
  </footer>
</template>
