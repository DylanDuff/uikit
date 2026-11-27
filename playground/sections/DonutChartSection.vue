<script setup lang="ts">
import UiDonutChart from "@uikit/components/UiDonutChart.vue"
import { compact, devices } from "../charts/sampleData"

/* Parts of a whole; the legend lists each share and toggles parts off. */
</script>

<template>
  <div class="chart-specimen" data-size="sm">
    <UiDonutChart
      title="Sessions by device"
      description="Last 30 days"
      :data="devices"
      category="device"
      value="sessions"
      center-label="Sessions"
      :format="compact.format"
    />
  </div>
</template>
