<script setup lang="ts">
import UiChip from "@uikit/components/UiChip.vue"
import UiSparkline from "@uikit/components/UiSparkline.vue"
import { chartColor } from "@uikit/components/chart"
import { stats } from "../charts/sampleData"

/*
 * Stat tiles: a headline number, its change (a chip: colour plus a sign,
 * never colour alone) and a sparkline of the last 30 days. Churn falling
 * is good, so its chip reads by meaning, not by sign.
 */
const formats = {
  currency: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format,
  number: new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format,
  percent: (value: number) => `${value.toFixed(2)}%`,
}
const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" })
const good = (stat: (typeof stats)[number]) => (stat.title === "Churn" ? stat.delta < 0 : stat.delta > 0)
</script>

<template>
  <div class="chart-stats">
    <article v-for="(stat, index) in stats" :key="stat.title" class="chart-stat">
      <span class="chart-stat-title">{{ stat.title }}</span>
      <div class="chart-stat-row">
        <span class="chart-stat-value">{{ stat.value }}</span>
        <UiChip :variant="good(stat) ? 'lime' : 'rose'" size="sm">
          {{ stat.delta > 0 ? "+" : "" }}{{ stat.delta }}%
        </UiChip>
      </div>
      <UiSparkline
        :data="stat.data"
        x="day"
        y="value"
        :series-label="stat.title"
        :color="chartColor(index)"
        :x-format="(value) => day.format(value as Date)"
        :y-format="formats[stat.format]"
        :aria-label="`${stat.title}, last 30 days`"
      />
    </article>
  </div>
</template>
