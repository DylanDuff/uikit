<script setup lang="ts">
import { computed, type PropType } from "vue"
import VisSingleContainer from "@unovis/vue/containers/single-container"
import VisDonut from "@unovis/vue/components/donut"
import VisTooltip from "@unovis/vue/components/tooltip"
import { Donut } from "@unovis/ts/components/donut"
import ChartFrame from "./ChartFrame.vue"
import {
  chartColor,
  chartMarks,
  formatNumber,
  tooltipHtml,
  useHiddenKeys,
  type ChartNumberFormat,
  type ChartRow,
} from "./chart"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/chart.css"
import "../css/components/tooltip.css"

/*
 * A donut (Unovis Donut): parts of a whole, one segment per row, split by
 * surface gaps with rounded ends. The centre shows the visible total
 * (`centerLabel` beneath it); the legend lists every part with its share
 * and toggles it. Keep it to a handful of parts: fold the rest into
 * "Other". See docs/components/chart.md.
 */
const props = defineProps({
  ...themeProps,
  data: { type: Array as PropType<ChartRow[]>, required: true },
  /** Row field naming each part. */
  category: { type: String, required: true },
  /** Row field holding each part's number. */
  value: { type: String, required: true },
  /** Row field for a colour (any CSS colour); defaults to each row's slot. */
  color: { type: String, default: undefined },
  title: { type: String, default: undefined },
  description: { type: String, default: undefined },
  label: { type: String, default: undefined },
  variant: { type: String as PropType<"plain" | "card">, default: "card" },
  centerLabel: { type: String, default: "Total" },
  /** Plot height; the ring fits it. */
  height: { type: Number, default: 200 },
  /** Ring thickness, px. */
  arcWidth: { type: Number, default: 24 },
  format: { type: Function as PropType<ChartNumberFormat>, default: formatNumber },
})

const keyOf = (row: ChartRow) => String(row[props.category])
const keys = computed(() =>
  props.data.map((row, index) => ({
    key: keyOf(row),
    label: keyOf(row),
    color: props.color ? String(row[props.color]) : chartColor(index),
  }))
)
const colorOf = computed(() => new Map(keys.value.map((entry) => [entry.key, entry.color])))
const { hidden, toggle } = useHiddenKeys()
const shown = computed(() => props.data.filter((row) => !hidden.value.includes(keyOf(row))))

const amount = (row: ChartRow) => Number(row[props.value] ?? 0)
const total = computed(() => shown.value.reduce((sum, row) => sum + amount(row), 0))
const percent = new Intl.NumberFormat(undefined, { style: "percent", maximumFractionDigits: 0 })
const share = (row: ChartRow) => (total.value ? percent.format(amount(row) / total.value) : "")

const legendKeys = computed(() =>
  keys.value.map((entry, index) => ({
    ...entry,
    value: hidden.value.includes(entry.key) ? undefined : share(props.data[index]),
  }))
)
const table = computed(() => ({
  columns: [props.category, props.value, "Share"],
  rows: props.data.map((row) => [keyOf(row), props.format(amount(row)), share(row)]),
}))

const color = (row: ChartRow) => colorOf.value.get(keyOf(row))
const triggers = computed(() => ({
  [Donut.selectors.segment]: (arc: { data: ChartRow }) =>
    tooltipHtml(keyOf(arc.data), [
      { key: keyOf(arc.data), label: share(arc.data), color: color(arc.data) ?? "", value: props.format(amount(arc.data)) },
    ]),
}))
</script>

<template>
  <ChartFrame
    :data-theme="theme"
    :title="title"
    :description="description"
    :label="label"
    :variant="variant"
    :keys="legendKeys"
    :hidden="hidden"
    :table="table"
    data-chart="donut"
    @toggle="toggle"
  >
    <template #default="{ duration }">
      <VisSingleContainer :data="shown" :height="height" :duration="duration">
        <VisDonut
          :value="amount"
          :color="color"
          :arc-width="arcWidth"
          :corner-radius="chartMarks.cornerRadius"
          :pad-angle="0.02"
          :central-label="format(total)"
          :central-sub-label="centerLabel"
          :show-background="true"
          :id="keyOf"
        />
        <VisTooltip :triggers="triggers" class-name="ui-chart-tooltip" :horizontal-shift="12" :vertical-shift="12" />
      </VisSingleContainer>
    </template>
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
  </ChartFrame>
</template>
