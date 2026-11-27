<script setup lang="ts">
import { useSectionControl } from "../canvas/sectionState"
import ThemeStage from "./ThemeStage.vue"

/*
 * The kit's one scrollbar (.ui-scrollbar, scrollbar.css) on a stage pinned
 * to the picked theme. Hover a scroller to show its thumb, hover the thumb
 * to widen it; "always shown" pins the thumbs so the look reads at rest.
 */
const theme = useSectionControl("theme", "light")
const visibility = useSectionControl("thumbs", "on hover")

const rows = Array.from({ length: 24 }, (_, index) => `Row ${index + 1}`)
const specimens = [
  { axis: "vertical", title: "Vertical", note: "A list taller than its box" },
  { axis: "horizontal", title: "Horizontal", note: "A strip wider than its box" },
  { axis: "both", title: "Both axes", note: "A grid larger both ways" },
]
</script>

<template>
  <ThemeStage :theme="theme" class="scrollbar-stage">
    <div v-for="specimen in specimens" :key="specimen.axis" class="scrollbar-specimen">
      <div
        class="scrollbar-box ui-scrollbar canvas-scroll"
        :data-axis="specimen.axis"
        :data-scrollbar-visible="visibility === 'always shown' || undefined"
        tabindex="0"
        :aria-label="specimen.title"
      >
        <div class="scrollbar-content">
          <span v-for="row in rows" :key="row" class="scrollbar-row ui-text-body-2-regular">{{ row }}</span>
        </div>
      </div>
      <code class="ui-text-caption-1-medium">{{ specimen.title }}</code>
      <span class="scrollbar-note ui-text-caption-2-regular">{{ specimen.note }}</span>
    </div>
  </ThemeStage>
</template>
