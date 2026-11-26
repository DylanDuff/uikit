<script setup lang="ts">
import { useSectionControl } from "../canvas/sectionState"
import SampleSite from "./SampleSite.vue"

/*
 * The off-canvas menu, opened from the site header's Menu button on a
 * sample page (SampleSite), kept inside the frame. Pickers set the edge
 * it slides from and whether it's flush or floating.
 */
const side = useSectionControl("side", "end")
const variant = useSectionControl("variant", "panel")
</script>

<template>
  <SampleSite cta="menu" :side="side as 'start' | 'end'" :variant="variant as 'panel' | 'floating'" />
</template>
