<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-background text-foreground">
    <a
      href="#main"
      class="sr-only rounded-sm bg-seal px-4 py-2 text-sm text-seal-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-60"
    >
      跳到主要内容
    </a>

    <AppHeader />

    <main id="main" class="flex-1">
      <RouterView v-slot="{ Component, route }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </main>

    <AppFooter />
  </div>
</template>
