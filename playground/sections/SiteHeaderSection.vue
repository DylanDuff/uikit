<script setup lang="ts">
import { useSectionControl } from "../canvas/sectionState"
import SampleSite from "./SampleSite.vue"

/*
 * The marketing site header over a sample page (SampleSite). The cta
 * picker: the header takes over the hero's CTA as it scrolls under the
 * bar, or always shows its own. Scroll the page to see the bar turn
 * translucent.
 */
const cta = useSectionControl("cta", "absorbed on scroll")
</script>

<template>
  <SampleSite :key="cta" :cta="cta === 'always' ? 'always' : 'absorb'" />
</template>
