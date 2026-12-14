<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

const model = defineModel<boolean>({ default: false })

const props = withDefaults(
  defineProps<{
    label?: string
    description?: string
    disabled?: boolean
  }>(),
  { disabled: false },
)

const switchClass = computed(() =>
  cn(
    'relative inline-flex h-6 w-11 shrink-0 items-center rounded-sm border transition-colors duration-200',
    model.value
      ? 'border-cinnabar-700 bg-seal-solid'
      : 'border-ink-900/20 bg-muted dark:border-ink-100/20',
    props.disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
  ),
)
</script>

<template>
  <div class="flex items-center justify-between gap-6">
    <div v-if="label" class="flex flex-col gap-1">
      <span class="text-sm font-medium text-foreground">{{ label }}</span>
      <span v-if="description" class="text-xs text-muted-foreground">{{ description }}</span>
    </div>
    <button
      type="button"
      role="switch"
      :aria-checked="model"
      :aria-label="label"
      :disabled="disabled"
      :class="switchClass"
      @click="model = !model"
    >
      <span
        :class="
          cn(
            'block size-5 rounded-[1px] bg-background shadow-sm transition-transform duration-200 ease-mugen',
            model ? 'translate-x-[1.35rem]' : 'translate-x-0.5',
          )
        "
      />
    </button>
  </div>
</template>
