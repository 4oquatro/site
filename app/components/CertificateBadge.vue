<script setup lang="ts">
import { certificateTypes, type CertificateType } from '@/certificates'

/**
 * The badge of a certificate: an image file in public/selos, the same one holders embed and download.
 * Its finest detail is 1/76 of its width, so give it a width that is a multiple of 76px or the letters blur.
 * A certificate that no longer stands loses its colour.
 */
withDefaults(defineProps<{ type: CertificateType; standing?: boolean }>(), { standing: true })
</script>

<template>
  <img :src="`/selos/${type}.svg`" :alt="`Selo 4o4: ${certificateTypes[type].name}`" width="152" height="136" class="block h-auto shrink-0" :class="{ grayscale: !standing }" />
</template>
