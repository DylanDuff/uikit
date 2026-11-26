<script setup lang="ts">
import type { MenuToggleVariant } from "@uikit/components/menu-toggle.meta"
import { useSectionControl } from "../canvas/sectionState"
import SampleSite from "./SampleSite.vue"

/*
 * The morph menu docked over the sample page (SampleSite): press its
 * toggle to watch the pill spring open into the menu. Pickers set the edge
 * it's docked to, its theme and the toggle's animation.
 */
const side = useSectionControl("side", "bottom")
const theme = useSectionControl("theme", "dark")
const toggle = useSectionControl("toggle", "squeeze")
</script>

<template>
  <SampleSite
    :dock="{
      side: side as 'bottom' | 'top',
      theme: theme === 'dark' ? 'dark' : undefined,
      toggle: toggle as MenuToggleVariant,
    }"
  />
</template>
