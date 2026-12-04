<script setup lang="ts">
import { computed, ref, type PropType } from "vue"
import VisArea from "@unovis/vue/components/area"
import ChartXY from "./ChartXY.vue"
import {
  chartColor,
  chartMarks,
  curveTypes,
  formatNumber,
  useChartDuration,
  useTouchScrub,
  type ChartCurve,
  type ChartLabelFormat,
  type ChartNumberFormat,
  type ChartRow,
} from "./chart"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/chart.css"

/*
 * A sparkline: one series as a small line over a faint area, with no
 * axes, grid or legend, for stat tiles and table cells. It still scrubs
 * (crosshair + tooltip, touch too). Name it with aria-label; the trend's
 * meaning should also be in nearby text. See docs/components/chart.md.
 */
const props = defineProps({
  ...themeProps,
  data: { type: Array as PropType<ChartRow[]>, required: true },
  x: { type: String, required: true },
  y: { type: String, required: true },
  /** The series name in the tooltip. */
  seriesLabel: { type: String, default: "Value" },
  /** Any CSS colour; defaults to the first chart slot (the accent). */
  color: { type: String, default: () => chartColor(0) },
  height: { type: Number, default: 48 },
  curve: { type: String as PropType<ChartCurve>, default: "smooth" },
  xFormat: { type: Function as PropType<ChartLabelFormat>, default: undefined },
  yFormat: { type: Function as PropType<ChartNumberFormat>, default: formatNumber },
})

const keys = computed(() => [{ key: props.y, label: props.seriesLabel, color: props.color }])
/*
 * The band is an opaque mix of the colour into the surface behind it
 * (chart.css), not a translucent fill, so it can cover a card's border
 * when the sparkline bleeds over it and still look the same.
 */
const fill = computed(
  () => `color-mix(in oklab, ${props.color} calc(var(--ui-chart-area-opacity) * 100%), var(--ui-chart-surface))`
)
const element = ref<HTMLElement>()
const duration = useChartDuration(element)
useTouchScrub(element)
</script>

<template>
  <div ref="element" class="ui-chart ui-sparkline" data-chart="area" role="img" :data-theme="theme">
    <div class="ui-chart-plot">
      <ChartXY
        v-slot="{ x, y: ys }"
        :data="data"
        :x="props.x"
        :keys="keys"
        :height="height"
        :axes="false"
        :x-format="xFormat"
        :y-format="yFormat"
        :duration="duration"
      >
        <VisArea
          :x="x"
          :y="ys[0]"
          :color="fill"
          :curve-type="curveTypes[curve]"
          :line="true"
          :line-color="color"
          :line-width="chartMarks.lineWidth"
        />
      </ChartXY>
    </div>
  </div>
</template>
