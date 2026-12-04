<script setup lang="ts">
import { computed, ref, useId, watch, type PropType } from "vue"
import { FieldDescription, FieldLegend, FieldSet } from "@ui-sdk/vue/field"
import {
  clampDate,
  dateParts,
  datePattern,
  daysInMonth,
  formatDate,
  isoDate,
  monthNames,
  todayDate,
  type DateField,
} from "@ui-sdk/core/date"
import { dateWheelMeta, type DateWheelSize, type DateWheelVariant } from "./date-wheel.meta"
import WheelColumn, { type WheelOption } from "./WheelColumn.vue"
import type { WheelProjection } from "./wheel"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/wheel.css"

/*
 * An iOS-style date picker: month, day and year drums (WheelColumn, a
 * Listbox picking by scroll) in the locale's order, behind one centre band.
 * The value is an ISO date ("2026-11-27"), like Calendar's. Days the month
 * lacks, and dates outside min / max, show greyed: a scroll that stops on
 * one settles on the nearest real date, and a month or year change clamps
 * the day (Jan 31 → Feb 28). The default slot is the legend; without one,
 * pass aria-label. With `name`, a hidden input submits the value.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<DateWheelVariant>, default: dateWheelMeta.defaults.variant },
  size: { type: String as PropType<DateWheelSize>, default: dateWheelMeta.defaults.size },
  /** The selected ISO date. Pass it (or v-model:value) to control the picker. */
  value: { type: String, default: undefined },
  defaultValue: { type: String, default: undefined },
  /** Earliest date; defaults to January 1st, 100 years ago. */
  min: { type: String, default: undefined },
  /** Latest date; defaults to December 31st, 100 years ahead. */
  max: { type: String, default: undefined },
  /** Month names, digits and column order. Defaults to the browser's. */
  locale: { type: String, default: undefined },
  disabled: { type: Boolean, default: false },
  readOnly: { type: Boolean, default: false },
  name: { type: String, default: undefined },
  description: { type: String, default: undefined },
  /** Real 3D (default) or flat drums, see wheel.ts. Unset follows provideWheelProjection. */
  projection: { type: String as PropType<WheelProjection>, default: undefined },
})

const emit = defineEmits<{ "update:value": [value: string]; "value-change": [value: string] }>()

const id = useId()
const thisYear = dateParts(todayDate())!.year
const bounds = computed(() => ({
  min: props.min ?? isoDate(thisYear - 100, 1, 1)!,
  max: props.max ?? isoDate(thisYear + 100, 12, 31)!,
}))

const clamp = (date: string) => clampDate(date, bounds.value.min, bounds.value.max)
const internal = ref(clamp(props.value ?? props.defaultValue ?? todayDate()))
watch(
  () => props.value,
  (value) => value && (internal.value = clamp(value))
)
const parts = computed(() => dateParts(internal.value)!)

/** Picks one field; the day clamps to the month, the date to min / max. */
function choose(field: DateField, next: string) {
  const { year, month, day } = { ...parts.value, [field]: Number(next) }
  const date = clamp(isoDate(year, month, Math.min(day, daysInMonth(year, month)))!)
  if (date === internal.value) {
    return
  }
  internal.value = date
  emit("update:value", date)
  emit("value-change", date)
}

/** Whether a date (by its parts) falls outside min / max. */
function outside(year: number, month: number, day: number) {
  const date = isoDate(year, month, day)!
  return date < bounds.value.min || date > bounds.value.max
}

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index)
const label = (date: string, options: Intl.DateTimeFormatOptions) =>
  formatDate(date, props.locale, { ...options, timeZone: "UTC" })

const columns = computed(() => {
  const { year, month } = parts.value
  const min = dateParts(bounds.value.min)!
  const max = dateParts(bounds.value.max)!
  const names = monthNames(props.locale, "long")
  const options: Record<DateField, { label: string; items: WheelOption[] }> = {
    month: {
      label: "Month",
      items: range(1, 12).map((value) => ({
        value: String(value),
        label: names[value - 1],
        disabled:
          isoDate(year, value, daysInMonth(year, value))! < bounds.value.min ||
          isoDate(year, value, 1)! > bounds.value.max,
      })),
    },
    day: {
      label: "Day",
      items: range(1, 31).map((value) => ({
        value: String(value),
        label: label(isoDate(2000, 1, value)!, { day: "numeric" }),
        disabled: value > daysInMonth(year, month) || outside(year, month, value),
      })),
    },
    year: {
      label: "Year",
      items: range(min.year, max.year).map((value) => ({
        value: String(value),
        label: label(isoDate(value, 1, 1)!, { year: "numeric" }),
      })),
    },
  }
  return datePattern(props.locale).fields.map((field) => ({ field, ...options[field] }))
})
</script>

<template>
  <FieldSet class="ui-field ui-date-wheel-field" :data-size="size" :data-theme="theme">
    <FieldLegend v-if="$slots.default" :id="`${id}-legend`"><slot /></FieldLegend>
    <div
      v-bind="$attrs"
      role="group"
      class="ui-date-wheel"
      :data-variant="variant"
      :data-size="size"
      :data-disabled="disabled ? '' : undefined"
      :data-readonly="readOnly ? '' : undefined"
      :aria-labelledby="$slots.default ? `${id}-legend` : undefined"
    >
      <WheelColumn
        v-for="column in columns"
        :key="column.field"
        :items="column.items"
        :value="String(parts[column.field])"
        :disabled="disabled"
        :read-only="readOnly"
        :projection="projection"
        :aria-label="column.label"
        :data-column="column.field"
        @update:value="(next: string) => choose(column.field, next)"
      />
    </div>
    <input v-if="name" type="hidden" :name="name" :value="internal" />
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
  </FieldSet>
</template>
