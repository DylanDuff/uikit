<script setup lang="ts">
import { ref, watch } from "vue"
import { useSectionControl } from "../canvas/sectionState"
import SampleApp from "./SampleApp.vue"

/*
 * App shell presets in a small app frame (SampleApp): a flush sidebar
 * beside the page, or the page as a rounded card on the sidebar's
 * backdrop. The width picker sets the sidebar's starting width.
 */
const layout = useSectionControl("layout", "sidebar")
const width = useSectionControl("width", "expanded")

const collapsed = ref(width.value === "collapsed")
watch(width, (value) => (collapsed.value = value === "collapsed"))
</script>

<template>
  <SampleApp v-model:collapsed="collapsed" :shell="layout === 'inset content' ? 'inset' : 'sidebar'" />
</template>
