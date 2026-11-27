<script setup lang="ts">
import UiLineChart from "@uikit/components/UiLineChart.vue"
import type { ChartCurve } from "@uikit/components/chart"
import { useSectionControl } from "../canvas/sectionState"
import { compact, monthName, visitors, visitorSeries } from "../charts/sampleData"

/* Three series over dates; the picker sets the curve. Legend items toggle series. */
const curve = useSectionControl("curve", "smooth")
</script>

<template>
  <div class="chart-specimen">
    <UiLineChart
      title="Visitors"
      description="Monthly unique visitors by channel, 2026"
      :data="visitors"
      x="month"
      x-label="Month"
      :series="visitorSeries"
      :curve="curve as ChartCurve"
      :x-format="(value) => monthName.format(value as Date)"
      :y-format="compact.format"
    />
  </div>
</template>
