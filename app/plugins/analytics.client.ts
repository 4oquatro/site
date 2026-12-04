import { defineNuxtPlugin, useRouter } from '#imports'
import { startAnalytics } from '~/analytics'

export default defineNuxtPlugin(() => startAnalytics(useRouter()))
