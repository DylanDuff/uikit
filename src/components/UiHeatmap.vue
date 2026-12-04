<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch, type PropType } from "vue"
import VisSingleContainer from "@unovis/vue/containers/single-container"
import VisHeatmap from "@unovis/vue/components/heatmap"
import VisTooltip from "@unovis/vue/components/tooltip"
import { Heatmap } from "@unovis/ts/components/heatmap"
import type { HeatmapCellDatum } from "@unovis/ts/components/heatmap/types"
import ChartFrame from "./ChartFrame.vue"
import { chartColor, formatNumber, tooltipHtml, type ChartNumberFormat, type ChartRow } from "./chart"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/chart.css"
import "../css/components/tooltip.css"
import "../css/components/scrollbar.css"

/*
 * A calendar heatmap (Unovis Heatmap): one rounded square per day in
 * week columns, seven rows, months along the top and alternate weekdays
 * down the side, like a contributions graph. Colour is sequential: zero
 * is the empty cell, then `levels` steps of one hue mixed into it
 * (chart.css), so it follows the theme and any `color`. Missing days
 * count as zero. A year doesn't fit a phone: the grid scrolls sideways,
 * starting at the latest week. See docs/components/chart.md.
 */
const props = defineProps({
  ...themeProps,
  data: { type: Array as PropType<ChartRow[]>, required: true },
  /** Row field holding each day's Date. */
  date: { type: String, required: true },
  /** Row field holding each day's number. */
  value: { type: String, required: true },
  /** What a value counts, for the tooltip and the table ("Contributions"). */
  valueLabel: { type: String, default: "Value" },
  title: { type: String, default: undefined },
  description: { type: String, default: undefined },
  label: { type: String, default: undefined },
  variant: { type: String as PropType<"plain" | "card">, default: "card" },
  /** Any CSS colour for the top step; defaults to the first chart slot (the accent). */
  color: { type: String, default: () => chartColor(0) },
  /** First row of each column: 0 Sunday, 1 Monday. */
  weekStart: { type: Number as PropType<0 | 1>, default: 0 },
  /** Cell side, px. */
  cellSize: { type: Number, default: 12 },
  format: { type: Function as PropType<ChartNumberFormat>, default: formatNumber },
})

/** Colour steps above empty; chart.css defines --ui-heatmap-level-1…4. */
const levels = 4
const levelColor = (level: number) => (level ? `var(--ui-heatmap-level-${level})` : "var(--ui-heatmap-empty)")

interface Day {
  date: Date
  value: number
}

const dayKey = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
const addDays = (date: Date, count: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + count)

/** Every day from the first row's to the last's, in order; days without a row are 0. */
const days = computed<Day[]>(() => {
  const dates = props.data.map((row) => row[props.date] as Date).filter((date) => date instanceof Date)
  if (!dates.length) {
    return []
  }
  const values = new Map(props.data.map((row) => [dayKey(row[props.date] as Date), Number(row[props.value] ?? 0)]))
  const first = new Date(Math.min(...dates.map(Number)))
  const last = new Date(Math.max(...dates.map(Number)))
  const result: Day[] = []
  for (let date = addDays(first, 0); date <= last; date = addDays(date, 1)) {
    result.push({ date, value: values.get(dayKey(date)) ?? 0 })
  }
  return result
})

/** Empty cells before the first day, so each row is one weekday. */
const offset = computed(() => (days.value.length ? (days.value[0].date.getDay() - props.weekStart + 7) % 7 : 0))
const max = computed(() => Math.max(0, ...days.value.map((day) => day.value)))

/** Zero is the empty cell; other values split (0, max] into `levels` equal steps. */
const level = (value: number) =>
  value > 0 && max.value ? Math.min(levels, Math.ceil((value / max.value) * levels)) : 0
const cellValue = (day: Day) => (day.value > 0 ? day.value : null)
const cellColor = (day: Day) => levelColor(level(day.value))

const monthName = new Intl.DateTimeFormat(undefined, { month: "short" })
const weekdayName = new Intl.DateTimeFormat(undefined, { weekday: "short" })
const longDate = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric"
})

/** The 1st of a month, if one falls in a column. */
const monthStartIn = (column: number) => {
  const start = addDays(days.value[0].date, column * 7 - offset.value)
  return Array.from({ length: 7 }, (_, row) => addDays(start, row)).find((date) => date.getDate() === 1)
}
/**
 * Month names over the column holding each month's 1st. The first column
 * names its own month too, unless the next name follows too closely.
 */
const columnLabel = (column: number) => {
  const month = monthStartIn(column)
  if (month) {
    return monthName.format(month)
  }
  if (column === 0 && ![1, 2].some(monthStartIn)) {
    return monthName.format(days.value[0].date)
  }
  return undefined
}
/** Mon, Wed and Fri, whichever day the week starts on (2026-01-04 is a Sunday). */
const rowLabel = (row: number) => {
  const weekday = (row + props.weekStart) % 7
  return weekday % 2 ? weekdayName.format(addDays(new Date(2026, 0, 4), weekday)) : undefined
}

const template = (cell: HeatmapCellDatum<Day>) =>
  tooltipHtml(longDate.format(cell.datum.date), [
    { key: "value", label: props.valueLabel, color: cellColor(cell.datum), value: props.format(cell.datum.value) },
  ])
const triggers = { [Heatmap.selectors.cell]: template }

/** Screen readers get a month-by-month summary: 365 rows would bury it. */
const table = computed(() => {
  const months = new Map<string, Day[]>()
  for (const day of days.value) {
    const key = `${monthName.format(day.date)} ${day.date.getFullYear()}`
    months.set(key, [...(months.get(key) ?? []), day])
  }
  return {
    columns: ["Month", props.valueLabel, "Active days", "Busiest day"],
    rows: [...months].map(([month, entries]) => {
      const busiest = entries.reduce((top, day) => (day.value > top.value ? day : top))
      return [
        month,
        props.format(entries.reduce((sum, day) => sum + day.value, 0)),
        String(entries.filter((day) => day.value > 0).length),
        busiest.value ? `${longDate.format(busiest.date)} (${props.format(busiest.value)})` : "None",
      ]
    }),
  }
})

/** The tooltip lives outside the scroller, so it isn't clipped by it. */
const frame = ref<HTMLElement>()
const scroller = ref<HTMLElement>()
const showLatest = () => scroller.value?.scrollTo({ left: scroller.value.scrollWidth })
/**
 * Unovis sizes the weekday column from a text measurement taken at first
 * render, often in the fallback font. It clears its measurements when a
 * webfont finishes loading (its listener runs first); remount to remeasure.
 */
const fontLoads = ref(0)
const remeasure = () => fontLoads.value++
onMounted(() => {
  showLatest()
  document.fonts.addEventListener("loadingdone", remeasure)
})
onBeforeUnmount(() => document.fonts.removeEventListener("loadingdone", remeasure))
watch([days, fontLoads], () => requestAnimationFrame(showLatest))
</script>

<template>
  <ChartFrame
    :data-theme="theme"
    :title="title"
    :description="description"
    :label="label"
    :variant="variant"
    :table="table"
    class="ui-heatmap"
    :style="{ '--ui-heatmap-color': color }"
    data-chart="heatmap"
  >
    <template #default="{ duration }">
      <div ref="frame" class="ui-heatmap-frame">
        <div ref="scroller" class="ui-heatmap-scroll ui-scrollbar">
          <VisSingleContainer :key="fontLoads" :data="days" sizing="extend" :duration="duration">
            <VisHeatmap
              :value="cellValue"
              :color="cellColor"
              :offset="offset"
              :num-rows="7"
              :cell-size="cellSize"
              :cell-padding="3"
              :cell-corner-radius="3"
              :column-label="columnLabel"
              :row-label="rowLabel"
            />
            <VisTooltip
              v-if="frame"
              :container="frame"
              :triggers="triggers"
              class-name="ui-chart-tooltip"
              :horizontal-shift="12"
              :vertical-shift="12"
            />
          </VisSingleContainer>
        </div>
      </div>
    </template>
    <template #legend>
      <div class="ui-heatmap-scale" aria-hidden="true">
        <span>Less</span>
        <span
          v-for="step in levels + 1"
          :key="step"
          class="ui-heatmap-swatch"
          :style="{ background: levelColor(step - 1) }"
        />
        <span>More</span>
      </div>
    </template>
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
  </ChartFrame>
</template>
