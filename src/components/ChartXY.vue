<script setup lang="ts">
import { computed, type PropType } from "vue"
import VisXYContainer from "@unovis/vue/containers/xy-container"
import VisAxis from "@unovis/vue/components/axis"
import VisCrosshair from "@unovis/vue/components/crosshair"
import VisTooltip from "@unovis/vue/components/tooltip"
import {
  chartMarks,
  formatNumber,
  tooltipHtml,
  valueTicks,
  xAccessor,
  xFormatter,
  xKind,
  type ChartKey,
  type ChartLabelFormat,
  type ChartNumberFormat,
  type ChartRow,
} from "./chart"
import "../css/layers.css"
import "../css/components/chart.css"
import "../css/components/tooltip.css"

/*
 * The XY plot shared by line, area, bar and sparkline charts: Unovis's
 * XY container with the kit's axes (a recessive value grid, a category
 * baseline, muted caption ticks), and either a crosshair (lines, areas)
 * or per-mark tooltips (`triggers`, bars). Marks go in the default slot,
 * which gets the x accessor, one y accessor per visible series and their
 * colours. Everything visual is in chart.css.
 */
const props = defineProps({
  data: { type: Array as PropType<ChartRow[]>, required: true },
  x: { type: String, required: true },
  /** Visible series, in their original order and colours. */
  keys: { type: Array as PropType<ChartKey[]>, required: true },
  height: { type: Number, default: 240 },
  xFormat: { type: Function as PropType<ChartLabelFormat>, default: undefined },
  yFormat: { type: Function as PropType<ChartNumberFormat>, default: formatNumber },
  axes: { type: Boolean, default: true },
  /** Bars along the y axis: categories on y, values on x. */
  horizontal: { type: Boolean, default: false },
  /** Series pile up: crosshair dots and the value axis follow the totals. */
  stacked: { type: Boolean, default: false },
  /** Lines and areas: a crosshair that snaps to the nearest x. Off for bars. */
  crosshair: { type: Boolean, default: true },
  /** Bars: the mark selector whose hover shows a row's tooltip. */
  trigger: { type: String, default: undefined },
  yDomain: { type: Array as unknown as PropType<[number | undefined, number | undefined]>, default: undefined },
  yTicks: { type: Number, default: 4 },
  /** About how many date or number ticks on x; categories get one each. */
  xTicks: { type: Number, default: 6 },
  duration: { type: Number, default: 0 },
})

/** Horizontal bars list the first row at the top (Unovis counts up from the bottom). */
const rows = computed(() => (props.horizontal ? [...props.data].reverse() : props.data))
const x = computed(() => xAccessor(props.x))
const y = computed(() => props.keys.map((entry) => (row: ChartRow) => Number(row[entry.key] ?? 0)))
const colors = computed(() => props.keys.map((entry) => entry.color))
const color = (_: unknown, index: number) => colors.value[index]

const formatX = computed(() => xFormatter(() => rows.value, props.x, props.xFormat))
/**
 * Ticks on the x (category) axis sit on rows: every category, or for dates
 * every nth row so about `xTicks` show (Unovis's own ticks on a numeric
 * time axis land mid-month). Numbers let Unovis choose.
 */
const categoryTicks = computed(() => {
  const kind = xKind(rows.value, props.x)
  if (kind === "number") {
    return undefined
  }
  const step = kind === "date" ? Math.max(1, Math.ceil(rows.value.length / props.xTicks)) : 1
  return rows.value.flatMap((row, index) => (index % step === 0 ? [x.value(row, index)] : []))
})
/** Labelled value ticks over what's drawn: every value, or each row's total when stacked; 0 when the domain starts there. */
const ticks = computed(() => {
  const values = props.data.flatMap((row) => {
    const each = y.value.map((accessor) => accessor(row))
    return props.stacked ? [each.reduce((sum, value) => sum + value, 0)] : each
  })
  return valueTicks(props.yDomain?.[0] === 0 ? [0, ...values] : values, props.yTicks)
})
const formatValue = (tick: number | Date) => props.yFormat(Number(tick))
const formatCategory = (tick: number | Date) => formatX.value(Number(tick))

function template(row: ChartRow) {
  const index = rows.value.indexOf(row)
  return tooltipHtml(
    formatX.value(x.value(row, index)),
    props.keys.map((entry) => ({ ...entry, value: props.yFormat(Number(row[entry.key] ?? 0)) }))
  )
}

/*
 * VisCrosshair declares no props and forwards its attrs as-is, so its
 * config is bound as one camelCase object (kebab-case keys would be ignored).
 */
const crosshairConfig = computed(() => ({
  x: x.value,
  [props.stacked ? "yStacked" : "y"]: y.value,
  color,
  circleRadius: chartMarks.pointRadius,
  template,
}))

const triggers = computed(() => (props.trigger ? { [props.trigger]: template } : {}))
</script>

<template>
  <VisXYContainer
    :data="rows"
    :height="height"
    :duration="duration"
    :y-domain="yDomain"
    :padding="axes ? { top: 8 } : { top: 4 }"
    :bleed="axes ? undefined : { top: 0, right: 0, bottom: 0, left: 0 }"
    :prevent-empty-domain="true"
  >
    <slot :x="x" :y="y" :colors="colors" :color="color" />
    <template v-if="axes">
      <VisAxis
        type="x"
        :tick-format="horizontal ? formatValue : formatCategory"
        :tick-values="horizontal ? ticks : categoryTicks"
        :num-ticks="horizontal ? undefined : xTicks"
        :grid-line="horizontal"
        :domain-line="!horizontal"
        :tick-line="false"
        :tick-text-hide-overlapping="true"
        :tick-padding="8"
      />
      <VisAxis
        type="y"
        :tick-format="horizontal ? formatCategory : formatValue"
        :tick-values="horizontal ? categoryTicks : ticks"
        :grid-line="!horizontal"
        :domain-line="horizontal"
        :tick-line="false"
        :tick-padding="8"
      />
    </template>
    <VisCrosshair v-if="crosshair" v-bind="crosshairConfig" />
    <VisTooltip :triggers="triggers" class-name="ui-chart-tooltip" :horizontal-shift="12" :vertical-shift="12" />
  </VisXYContainer>
</template>
