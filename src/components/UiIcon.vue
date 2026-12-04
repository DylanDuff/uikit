<script setup lang="ts">
import { icons, type IconName } from "./icons"
import "../css/layers.css"
import "../css/components/icon.css"

/*
 * Decorative icon (aria-hidden) from the kit's set; label its control
 * instead. Size with --ui-icon-size, weight with --ui-icon-stroke.
 * The markup is the kit's own (icons.ts), never user input.
 */
defineProps<{ name: IconName }>()
</script>

<template>
  <svg
    class="ui-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    aria-hidden="true"
    v-html="icons[name]"
  />
</template>
