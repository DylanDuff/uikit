<script setup lang="ts">
import { computed, onMounted, ref, shallowRef, type PropType } from "vue"
import NumberFlow, { type Format, type Trend } from "@number-flow/vue"
import { readMotionTiming } from "./motion"
import "../css/layers.css"
import "../css/components/number.css"

/*
 * An animated number: NumberFlow's rolling digits, timed by a motion
 * preset (`--ui-motion-count` by default, read from the element so
 * subtree overrides apply). It formats with Intl.NumberFormat like every
 * kit number (`format`, `locale`; the locale defaults to the page's
 * `lang`, as UI SDK's inputs do). Digits are tabular so they don't
 * jitter. NumberFlow skips animation under prefers-reduced-motion.
 * Display only: inputs pair it with their real <input> through
 * AnimatedNumberField.
 */
const props = defineProps({
  value: { type: Number, required: true },
  format: { type: Object as PropType<Intl.NumberFormatOptions>, default: undefined },
  locale: { type: String, default: undefined },
  prefix: { type: String, default: undefined },
  suffix: { type: String, default: undefined },
  /** False jumps straight to the value, e.g. while a drag drives it. */
  animated: { type: Boolean, default: true },
  /** Which way digits spin: 1 up, -1 down, 0 each digit its shortest way. Default: by the value's direction. */
  trend: { type: [Number, Function] as PropType<Trend>, default: undefined },
  /** The motion preset that times it: `--ui-motion-<motion>`. */
  motion: { type: String, default: "count" },
})

const flow = ref<{ el?: HTMLElement }>()
const timing = shallowRef<EffectTiming>()

onMounted(() => {
  const element = flow.value?.el
  if (element) {
    timing.value = readMotionTiming(element, props.motion)
  }
})

const locales = computed(() => props.locale ?? (document.documentElement.lang || undefined))
</script>

<template>
  <NumberFlow
    ref="flow"
    class="ui-number"
    :value="value"
    :format="format as Format"
    :locales="locales"
    :prefix="prefix"
    :suffix="suffix"
    :animated="animated && !!timing"
    :trend="trend"
    :transform-timing="timing"
    :spin-timing="timing"
    :opacity-timing="timing"
  />
</template>
