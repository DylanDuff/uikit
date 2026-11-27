<script setup lang="ts">
import UiAreaChart from "@uikit/components/UiAreaChart.vue"
import type { ChartCurve } from "@uikit/components/chart"
import { useSectionControl } from "../canvas/sectionState"
import { compact, monthName, visitors, visitorSeries } from "../charts/sampleData"

/* The visitors data as areas: stacked into a total, or overlapping from zero. */
const layout = useSectionControl("layout", "stacked")
const curve = useSectionControl("curve", "smooth")
</script>

<template>
  <div class="chart-specimen">
    <UiAreaChart
      title="Traffic"
      :description="layout === 'stacked' ? 'Total visitors, stacked by channel' : 'Visitors per channel'"
      :data="visitors"
      x="month"
      x-label="Month"
      :series="visitorSeries"
      :stacked="layout === 'stacked'"
      :curve="curve as ChartCurve"
      :x-format="(value) => monthName.format(value as Date)"
      :y-format="compact.format"
    />
  </div>
</template>
