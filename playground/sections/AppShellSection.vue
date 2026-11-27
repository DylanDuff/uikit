<script setup lang="ts">
import { ref, watch } from "vue"
import { useSectionControl } from "../canvas/sectionState"
import SampleApp from "./SampleApp.vue"

/*
 * App shell presets in a small app frame (SampleApp): a flush sidebar
 * beside the page, or the page as a rounded card on the sidebar's
 * backdrop. The width picker sets the sidebar's starting width, and the
 * theme picker pins the sidebar to dark or glass tokens whatever the page's.
 */
const layout = useSectionControl("layout", "sidebar")
const width = useSectionControl("width", "expanded")
const theme = useSectionControl("theme", "page")

const collapsed = ref(width.value === "collapsed")
watch(width, (value) => (collapsed.value = value === "collapsed"))
</script>

<template>
  <SampleApp :sidebar-theme="theme" v-model:collapsed="collapsed" :shell="layout === 'inset content' ? 'inset' : 'sidebar'" />
</template>
