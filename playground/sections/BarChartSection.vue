<script setup lang="ts">
import UiBarChart from "@uikit/components/UiBarChart.vue"
import { useSectionControl } from "../canvas/sectionState"
import { revenue, revenueSeries } from "../charts/sampleData"

/* Categories on x: grouped or stacked, vertical or horizontal. */
const layout = useSectionControl("layout", "grouped")
const orientation = useSectionControl("orientation", "vertical")
const millions = (value: number) => `$${value}M`
</script>

<template>
  <div class="chart-specimen">
    <UiBarChart
      title="Revenue by region"
      description="2026 against 2025, in millions"
      :data="revenue"
      x="region"
      x-label="Region"
      :series="revenueSeries"
      :stacked="layout === 'stacked'"
      :horizontal="orientation === 'horizontal'"
      :height="orientation === 'horizontal' ? 280 : 240"
      :y-format="millions"
    />
  </div>
</template>
