<script setup lang="ts">
import UiHeatmap from "@uikit/components/UiHeatmap.vue"
import { chartColor } from "@uikit/components/chart"
import { useSectionControl } from "../canvas/sectionState"
import { chartHues, contributions } from "../charts/sampleData"

/*
 * A year of days, like a contributions graph. The pickers set the hue
 * (any chart slot; the steps follow it) and the first weekday.
 */
const hue = useSectionControl("colour", "accent")
const start = useSectionControl("week", "sunday")
const total = contributions.reduce((sum, day) => sum + day.count, 0)
</script>

<template>
  <div class="chart-specimen" data-size="lg">
    <UiHeatmap
      title="Contributions"
      :description="`${total.toLocaleString('en-US')} in the last year`"
      :data="contributions"
      date="date"
      value="count"
      value-label="Contributions"
      :color="chartColor(chartHues.indexOf(hue))"
      :week-start="start === 'monday' ? 1 : 0"
    />
  </div>
</template>
