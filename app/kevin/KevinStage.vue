<script setup lang="ts">
import BigPixels from '@/components/BigPixels.vue'
import MiniKevin from './MiniKevin.vue'
import type { suggestions } from './demo'
import { marks } from './pixels'

defineProps<{ questions?: typeof suggestions }>()

/** How Kevin is shown on the site: the product on a white sheet, with a very large red K behind it. */
</script>

<template>
  <div class="relative pt-16 lg:pt-28">
    <BigPixels :rows="marks.k.rows" class="top-0 -right-[12%] h-[85%] text-brand lg:-right-[5%]" />
    <MiniKevin :questions="questions" class="relative lg:mr-24" />
  </div>
</template>
