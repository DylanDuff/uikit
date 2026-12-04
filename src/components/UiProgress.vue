<script setup lang="ts">
import { computed, useAttrs, useId, type PropType } from "vue"
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@ui-sdk/vue/meter"
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/vue/progress"
import UiNumber from "./UiNumber.vue"
import { progressMeta, type ProgressSize, type ProgressVariant } from "./progress.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/progress.css"

/*
 * A labelled bar in two modes on one look (progress.css):
 *   progress (default)  UI SDK's Progress (role progressbar): a task
 *                       heading to done. A null value is indeterminate.
 *   meter               UI SDK's Meter (role meter): a reading in a known
 *                       range, like storage used or a quota.
 * `warning` / `critical` are thresholds in the value's units that colour
 * the fill (warning: yellow, critical: danger). They rise by default (at
 * or above = worse); set critical below warning for readings where low is
 * bad, like a battery. The default slot is the label; `#value` replaces
 * the visible value text. The default value text rolls to its new digits
 * (UiNumber) unless `format` is a function, whose text shows as is. Other attrs (min, max, format, locale,
 * getValueLabel…) go to the root.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  value: { type: Number as PropType<number | null>, default: null },
  meter: { type: Boolean, default: false },
  variant: { type: String as PropType<ProgressVariant>, default: progressMeta.defaults.variant },
  size: { type: String as PropType<ProgressSize>, default: progressMeta.defaults.size },
  warning: { type: Number, default: undefined },
  critical: { type: Number, default: undefined },
  /** Show the formatted value beside the label. */
  showValue: { type: Boolean, default: true },
  description: { type: String, default: undefined },
})

const parts = computed(() =>
  props.meter
    ? { root: Meter, label: MeterLabel, value: MeterValue, track: MeterTrack, indicator: MeterIndicator }
    : { root: Progress, label: ProgressLabel, value: ProgressValue, track: ProgressTrack, indicator: ProgressIndicator }
)

/** A meter always has a reading; only progress can be indeterminate. */
const rootValue = computed(() => (props.meter ? (props.value ?? 0) : props.value))

const level = computed(() => {
  const { value, warning, critical } = props
  if (value == null) {
    return undefined
  }
  const rising = warning == null || critical == null || critical >= warning
  const past = (threshold?: number) => threshold != null && (rising ? value >= threshold : value <= threshold)
  return past(critical) ? "critical" : past(warning) ? "warning" : undefined
})

const descriptionId = useId()

/*
 * The value as UiNumber shows it, formatted like UI SDK's own text: a
 * percent format (the default) shows where the value sits between min and
 * max; any other Intl format shows the value itself. Null when there's no
 * number to roll (indeterminate) or `format` is a function.
 */
const attrs = useAttrs()
const locale = computed(() => attrs.locale as string | undefined)
function shownNumber(state: { value: number | null; percent: number | null }) {
  const format = (attrs.format ?? { style: "percent" }) as Intl.NumberFormatOptions | ((value: number) => string)
  if (typeof format === "function" || state.value == null || state.percent == null) {
    return null
  }
  return format.style === "percent" ? { value: state.percent / 100, format } : { value: state.value, format }
}
</script>

<template>
  <component
    :data-theme="theme"
    :is="parts.root"
    v-bind="$attrs"
    :value="rootValue"
    class="ui-progress"
    :data-variant="variant"
    :data-size="size"
    :data-level="level"
    :aria-describedby="description ? descriptionId : undefined"
  >
    <div v-if="$slots.default || showValue" class="ui-progress-header">
      <component :is="parts.label" v-if="$slots.default" class="ui-progress-label"><slot /></component>
      <template v-if="showValue">
        <component :is="parts.value" v-if="$slots.value" class="ui-progress-value"><slot name="value" /></component>
        <component :is="parts.value" v-else v-slot="{ state }" class="ui-progress-value">
          <UiNumber v-if="shownNumber(state)" v-bind="shownNumber(state)!" :locale="locale" />
          <template v-else>{{ state.text }}</template>
        </component>
      </template>
    </div>
    <component :is="parts.track" class="ui-progress-track">
      <component :is="parts.indicator" class="ui-progress-indicator" />
    </component>
    <p v-if="description" :id="descriptionId" class="ui-progress-description">{{ description }}</p>
  </component>
</template>
