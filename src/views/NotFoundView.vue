<script setup lang="ts">
import BrandMark from '@/components/brand/BrandMark.vue'
import InkBackdrop from '@/components/brand/InkBackdrop.vue'
import SealStamp from '@/components/brand/SealStamp.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppContainer from '@/components/ui/AppContainer.vue'
</script>

<template>
  <section class="relative isolate overflow-hidden">
    <InkBackdrop />
    <AppContainer class="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <div class="flex items-end gap-4">
        <BrandMark :size="170" animated glow label="Mugen 水墨无限符号" />
        <SealStamp size="sm" rotate class="mb-6" />
      </div>
      <p class="mt-9 font-mono text-[0.66rem] tracking-[0.42em] text-muted-foreground uppercase">
        Error 404
      </p>
      <h1 class="mt-4 text-headline">这条循环断开了</h1>
      <p class="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
        你访问的页面不存在，或已经并入另一条路径。让这笔墨带你回到起点。
      </p>
      <p class="mt-3 font-kai text-sm tracking-[0.18em] text-muted-foreground">
        墨尽处，亦是起笔处。
      </p>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
        <AppButton :to="{ name: 'home' }" size="lg" variant="seal">返回首页</AppButton>
        <AppButton :to="{ name: 'design-system' }" size="lg" variant="outline">
          浏览设计系统
        </AppButton>
      </div>
    </AppContainer>
  </section>
</template>
