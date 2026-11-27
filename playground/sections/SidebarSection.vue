<script setup lang="ts">
import { ref, watch } from "vue"
import { useSectionControl } from "../canvas/sectionState"
import SampleApp from "./SampleApp.vue"

/*
 * The sidebar in a small app frame (SampleApp). The pickers set the
 * sidebar's variant, its theme (page, or pinned dark or glass) and its starting width; the toggle and nested parents
 * change it live. The floating (inset) sidebar sits in an inset shell, so
 * the page is a card beside it.
 */
const variant = useSectionControl("variant", "sidebar")
const width = useSectionControl("width", "expanded")
const theme = useSectionControl("theme", "page")

const collapsed = ref(width.value === "collapsed")
watch(width, (value) => (collapsed.value = value === "collapsed"))
</script>

<template>
  <SampleApp
    :sidebar-theme="theme"
    v-model:collapsed="collapsed"
    :shell="variant === 'inset' ? 'inset' : 'sidebar'"
    :sidebar="variant as 'sidebar' | 'inset'"
  />
</template>
