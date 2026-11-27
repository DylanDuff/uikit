<script setup lang="ts">
import VisLine from "@unovis/vue/components/line"
import ChartFrame from "./ChartFrame.vue"
import ChartXY from "./ChartXY.vue"
import { chartMarks, curveTypes, lineChartProps, useSeriesChart } from "./chart"
import { themeProps } from "./theme"

/*
 * A line chart (Unovis Line): one 2px line per series over a shared x,
 * with a crosshair that snaps to the nearest x and lists every visible
 * series. Two or more series get a legend whose items toggle them. See
 * docs/components/chart.md.
 */
const props = defineProps({ ...lineChartProps, ...themeProps })

const { keys, hidden, toggle, visible, showLegend, table } = useSeriesChart(props)
</script>

<template>
  <ChartFrame
    :data-theme="theme"
    :title="title"
    :description="description"
    :label="label"
    :variant="variant"
    :keys="keys"
    :hidden="hidden"
    :legend="showLegend"
    :table="table"
    @toggle="toggle"
  >
    <template #default="{ duration }">
      <ChartXY
        v-slot="{ x, y, color }"
        :data="data"
        :x="props.x"
        :keys="visible"
        :height="height"
        :x-format="xFormat"
        :y-format="yFormat"
        :duration="duration"
      >
        <VisLine :x="x" :y="y" :color="color" :curve-type="curveTypes[curve]" :line-width="chartMarks.lineWidth" />
      </ChartXY>
    </template>
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
  </ChartFrame>
</template>
