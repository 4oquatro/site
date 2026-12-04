<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

/** A link that looks like a button, or a button. Same three looks as in Kevin. */
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    href?: string
  }>(),
  { variant: 'secondary', size: 'md' },
)

const variants = {
  primary: 'bg-brand text-on-brand hover:bg-brand-hover',
  secondary: 'border border-line-strong text-fg hover:border-fg hover:bg-fg hover:text-canvas',
  ghost: 'text-fg-muted underline decoration-line-strong underline-offset-4 hover:text-fg hover:decoration-fg',
}
const sizes = {
  sm: 'h-9 gap-2 px-3 text-sm pointer-coarse:h-11',
  md: 'h-11 gap-2 px-5 text-sm',
  lg: 'h-14 gap-3 px-7 text-base',
}
const classes = computed(() => [
  'inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap select-none',
  'transition duration-fast active:translate-y-px',
  variants[props.variant],
  props.variant === 'ghost' ? 'h-11' : sizes[props.size],
])
const external = computed(() => /^https?:/.test(props.href ?? ''))
/** A page of this site: goes through the router, so there is no full reload and the page transition plays. */
const internal = computed(() => props.href?.startsWith('/'))
</script>

<template>
  <RouterLink v-if="href && internal" :to="href" :class="classes"><slot /></RouterLink>
  <a v-else-if="href" :href="href" :class="classes" :target="external ? '_blank' : undefined" :rel="external ? 'noopener' : undefined"><slot /></a>
  <button v-else type="button" :class="classes"><slot /></button>
</template>
