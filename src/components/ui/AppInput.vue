<script setup lang="ts">
import { computed, useId } from 'vue'
import { cn } from '@/lib/utils'

const model = defineModel<string>({ default: '' })

const props = withDefaults(
  defineProps<{
    label?: string
    hint?: string
    error?: string
    placeholder?: string
    type?: string
    name?: string
    size?: 'sm' | 'md'
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    id?: string
  }>(),
  { size: 'md', type: 'text', disabled: false, readonly: false, required: false },
)

const autoId = useId()
const inputId = computed(() => props.id ?? `mugen-input-${autoId}`)
const describedBy = computed(() => {
  const ids: string[] = []
  if (props.hint) ids.push(`${inputId.value}-hint`)
  if (props.error) ids.push(`${inputId.value}-error`)
  return ids.length > 0 ? ids.join(' ') : undefined
})
const sizeClass = computed(() => ({ sm: 'h-9 text-sm', md: 'h-11 text-sm' })[props.size])
</script>

<template>
  <div class="flex w-full flex-col gap-2">
    <label
      v-if="label"
      :for="inputId"
      class="text-[0.78rem] font-medium tracking-[0.08em] text-foreground"
    >
      {{ label }}
      <span v-if="required" class="text-seal" aria-hidden="true">*</span>
    </label>

    <div
      :class="
        cn(
          'flex items-center gap-2 rounded-sm border bg-card px-3.5 transition-colors duration-200',
          'focus-within:border-seal/60 focus-within:ring-1 focus-within:ring-seal/20',
          error ? 'border-cinnabar-500/70' : 'border-input',
          disabled && 'cursor-not-allowed opacity-60',
        )
      "
    >
      <slot name="prefix" />
      <input
        :id="inputId"
        v-model="model"
        :type="type"
        :name="name"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="describedBy"
        :class="
          cn(
            'w-full min-w-0 bg-transparent text-foreground outline-none placeholder:text-muted-foreground/70',
            sizeClass,
          )
        "
      />
      <slot name="suffix" />
    </div>

    <p
      v-if="error"
      :id="`${inputId}-error`"
      class="text-xs text-cinnabar-700 dark:text-cinnabar-300"
    >
      {{ error }}
    </p>
    <p v-else-if="hint" :id="`${inputId}-hint`" class="text-xs text-muted-foreground">
      {{ hint }}
    </p>
  </div>
</template>
