import { defineNuxtPlugin } from '#imports'
import { reveal } from '~/reveal'

export default defineNuxtPlugin((nuxt) => void nuxt.vueApp.directive('reveal', reveal))
