<script setup lang="ts">
import { computed, ref, useAttrs, type PropType } from "vue"
import { Field, FieldLabel } from "@ui-sdk/vue/field"
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@ui-sdk/vue/slider"
import UiNumber from "./UiNumber.vue"
import { sliderMeta, type SliderSize, type SliderVariant } from "./slider.meta"
import { useSway } from "./sway"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/slider.css"
import "../css/components/tooltip.css"

/*
 * Wraps UI SDK's Slider parts into one component. Pass a number for one
 * thumb or an array for a range (one thumb per value). The default slot is
 * the visible label; it names a single thumb via Field/FieldLabel. Range
 * thumbs are named by `thumbLabels`. The shown value rolls to its new
 * digits (UiNumber) on keyboard steps and drags alike. `tooltip` hangs
 * each thumb's value in a tooltip bubble below it (UiTooltip's look, arrow
 * up), always shown; it sways against the thumb's motion and springs
 * upright when the thumb stops (sway.ts, the `sway` preset). Other attrs (min, max, step, disabled,
 * readOnly, format, name, @value-commit, v-model:value…) go to Slider.
 */
defineOptions({ inheritAttrs: false })

type Value = number | number[]

const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<SliderVariant>, default: sliderMeta.defaults.variant },
  size: { type: String as PropType<SliderSize>, default: sliderMeta.defaults.size },
  value: { type: [Number, Array] as PropType<Value>, default: undefined },
  defaultValue: { type: [Number, Array] as PropType<Value>, default: undefined },
  /** Show the formatted value beside the label. */
  showValue: { type: Boolean, default: true },
  /** Hang each thumb's value in a tooltip below it that sways as it moves. */
  tooltip: { type: Boolean, default: false },
  /** Accessible names for range thumbs, in order. */
  thumbLabels: { type: Array as PropType<string[]>, default: () => ["Minimum", "Maximum"] },
})

// Only forward the value prop that was actually given, so an absent
// `value` doesn't make the slider controlled.
const valueBinding = computed(() => {
  if (props.value !== undefined) {
    return { value: props.value }
  }
  return props.defaultValue !== undefined ? { defaultValue: props.defaultValue } : {}
})

// The shown value formats like the slider's own: same Intl options and locale.
const attrs = useAttrs()
const format = computed(() => attrs.format as Intl.NumberFormatOptions | undefined)
const locale = computed(() => attrs.locale as string | undefined)
const values = (value: number | number[]) => (Array.isArray(value) ? value : [value])

// The value tooltips sway: one rAF loop over every thumb, kicked by value changes and presses.
const field = ref<{ $el: HTMLElement }>()
const root = () => field.value?.$el
const kick = useSway(
  () =>
    [...(root()?.querySelectorAll<HTMLElement>(".ui-slider-tooltip") ?? [])].map((label) => ({
      anchor: label.parentElement!,
      label,
    })),
  () => props.tooltip
)

const thumbCount = computed(() => {
  const current = props.value ?? props.defaultValue
  return Array.isArray(current) ? current.length : 1
})
</script>

<template>
  <Field ref="field" class="ui-field ui-slider-field" :data-size="size" :data-theme="theme">
    <Slider
      v-bind="{ ...$attrs, ...valueBinding }"
      class="ui-slider"
      :data-variant="variant"
      :data-size="size"
      :data-tooltip="tooltip || undefined"
      @value-change="kick"
      @pointerdown="kick"
    >
      <div v-if="$slots.default || showValue" class="ui-slider-header">
        <FieldLabel v-if="$slots.default"><slot /></FieldLabel>
        <SliderValue v-if="showValue" v-slot="{ state }">
          <template v-for="(number, index) in values(state.value)" :key="index">
            <template v-if="index > 0"> – </template>
            <UiNumber :value="number" :format="format" :locale="locale" />
          </template>
        </SliderValue>
      </div>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb
            v-for="index in thumbCount"
            :key="index"
            v-slot="{ state }"
            :index="index - 1"
            :aria-label="thumbCount > 1 ? thumbLabels[index - 1] : undefined"
          >
            <!-- The input announces the value; the bubble is for the eye. -->
            <div v-if="tooltip" class="ui-tooltip ui-slider-tooltip" data-static data-side="bottom" aria-hidden="true">
              <div class="ui-tooltip-arrow" data-side="bottom" />
              <UiNumber :value="state.thumbValue" :format="format" :locale="locale" />
            </div>
          </SliderThumb>
        </SliderTrack>
      </SliderControl>
    </Slider>
  </Field>
</template>
