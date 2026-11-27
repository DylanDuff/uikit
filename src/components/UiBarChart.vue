<script setup lang="ts">
import { computed } from "vue"
import VisGroupedBar from "@unovis/vue/components/grouped-bar"
import VisStackedBar from "@unovis/vue/components/stacked-bar"
import { GroupedBar } from "@unovis/ts/components/grouped-bar"
import { StackedBar } from "@unovis/ts/components/stacked-bar"
import ChartFrame from "./ChartFrame.vue"
import ChartXY from "./ChartXY.vue"
import { chartMarks, barChartProps, useSeriesChart } from "./chart"
import { themeProps } from "./theme"

/*
 * A bar chart (Unovis GroupedBar / StackedBar): one bar per series in each
 * x group, side by side, or `stacked` into one bar split by surface gaps.
 * `horizontal` lays the bars along the y axis (long category names read
 * better). Bars have 4px rounded ends; hovering (or touching) a bar shows
 * its whole group. See docs/components/chart.md.
 */
const props = defineProps({ ...barChartProps, ...themeProps })

const { keys, hidden, toggle, visible, showLegend, table } = useSeriesChart(props)
const orientation = computed(() => (props.horizontal ? "horizontal" : "vertical"))
const trigger = computed(() => (props.stacked ? StackedBar.selectors.bar : GroupedBar.selectors.bar))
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
    data-chart="bar"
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
        :horizontal="horizontal"
        :stacked="stacked"
        :y-domain="[0, undefined]"
        :crosshair="false"
        :trigger="trigger"
        :duration="duration"
      >
        <VisStackedBar
          v-if="stacked"
          :x="x"
          :y="y"
          :color="color"
          :orientation="orientation"
          :rounded-corners="chartMarks.cornerRadius"
          :bar-padding="0.35"
        />
        <VisGroupedBar
          v-else
          :x="x"
          :y="y"
          :color="color"
          :orientation="orientation"
          :rounded-corners="chartMarks.cornerRadius"
          :group-padding="0.3"
          :bar-padding="0.08"
        />
      </ChartXY>
    </template>
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
  </ChartFrame>
</template>
