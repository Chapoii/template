<script setup lang="ts">
import BrandMark from './BrandMark.vue'

withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
</script>

<template>
  <div class="flex items-center justify-center gap-4 px-6" aria-hidden="true">
    <span class="h-px w-full max-w-40 bg-gradient-to-r from-transparent to-border" />
    <BrandMark :size="compact ? 28 : 40" mono class="text-muted-foreground/40" />
    <span class="h-px w-full max-w-40 bg-gradient-to-l from-transparent to-border" />
  </div>
</template>
