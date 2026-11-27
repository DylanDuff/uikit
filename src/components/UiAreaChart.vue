<script setup lang="ts">
import VisArea from "@unovis/vue/components/area"
import ChartFrame from "./ChartFrame.vue"
import ChartXY from "./ChartXY.vue"
import { chartMarks, curveTypes, areaChartProps, useSeriesChart } from "./chart"
import { themeProps } from "./theme"

/*
 * An area chart (Unovis Area): each series a translucent band under a 2px
 * line. `stacked` piles the series into a total (one Area with every y,
 * opaque bands split by surface gaps); otherwise each series is its own
 * Area from zero, overlapping. The crosshair snaps to the nearest x. See
 * docs/components/chart.md.
 */
const props = defineProps({ ...areaChartProps, ...themeProps })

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
    data-chart="area"
    :data-stacked="stacked || undefined"
    @toggle="toggle"
  >
    <template #default="{ duration }">
      <ChartXY
        v-slot="{ x, y, colors, color }"
        :data="data"
        :x="props.x"
        :keys="visible"
        :height="height"
        :x-format="xFormat"
        :y-format="yFormat"
        :stacked="stacked"
        :y-domain="[0, undefined]"
        :duration="duration"
      >
        <VisArea
          v-if="stacked"
          :x="x"
          :y="y"
          :color="color"
          :curve-type="curveTypes[curve]"
          :line="true"
          :line-color="color"
          :line-width="chartMarks.lineWidth"
        />
        <template v-else>
          <VisArea
            v-for="(accessor, index) in y"
            :key="visible[index].key"
            :x="x"
            :y="accessor"
            :color="colors[index]"
            :curve-type="curveTypes[curve]"
            :line="true"
            :line-color="colors[index]"
            :line-width="chartMarks.lineWidth"
          />
        </template>
      </ChartXY>
    </template>
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
  </ChartFrame>
</template>
