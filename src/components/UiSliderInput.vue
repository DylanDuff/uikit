<script setup lang="ts">
import { computed, nextTick, onMounted, ref, useAttrs, watch, type ComponentPublicInstance, type PropType } from "vue"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import {
  createNumberInputController,
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
} from "@ui-sdk/vue/number-input"
import AnimatedNumberField from "./AnimatedNumberField.vue"
import { sliderInputMeta, type SliderInputSize, type SliderInputVariant } from "./slider-input.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/control.css"
import "../css/components/slider-input.css"

/*
 * A number field that is also a slider: UI SDK's NumberInput with the label
 * inside the frame and a fill showing the value between min and max.
 * Pressing and dragging anywhere in the frame sets the value from the
 * pointer's position (snapped to `step`); a click without a drag focuses
 * the input to type. Keyboard steps, typing, clamping and formatting are
 * NumberInput's. Steps and drags roll the digits (UiNumber via
 * AnimatedNumberField); typing shows the plain input. The default slot is the label. Other attrs (largeStep, smallStep,
 * format, locale, wheel, name, required, @value-change…) go to NumberInput.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<SliderInputVariant>, default: sliderInputMeta.defaults.variant },
  size: { type: String as PropType<SliderInputSize>, default: sliderInputMeta.defaults.size },
  defaultValue: { type: Number as PropType<number | null>, default: null },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  step: { type: Number, default: 1 },
  disabled: { type: Boolean, default: false },
  readOnly: { type: Boolean, default: false },
  placeholder: { type: String, default: undefined },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
})

const emit = defineEmits<{ "value-commit": [value: number | null, details: { reason: string; event?: Event }] }>()

const value = defineModel<number | null>("value")
if (value.value === undefined) {
  value.value = props.defaultValue
}

/** 0–1 position of the value between min and max, for the fill. */
const ratio = computed(() => {
  const span = props.max - props.min
  return value.value == null || span <= 0 ? 0 : Math.min(1, Math.max(0, (value.value - props.min) / span))
})

const attrs = useAttrs()
const controller = createNumberInputController()
const group = ref<ComponentPublicInstance>()
const dragging = ref(false)
/** The user is typing: shared by the input and the fill's copy of it. */
const editing = ref(false)
const format = computed(() => attrs.format as Intl.NumberFormatOptions | undefined)
const locale = computed(() => attrs.locale as string | undefined)

/** Pixels the pointer must travel before a press counts as a drag, not a click. */
const dragThreshold = 3
let press: { pointerId: number; startX: number } | null = null

const frame = () => group.value?.$el as HTMLElement
const input = () => frame().querySelector("input")!

/** The input's shown text (formatted, or as typed), mirrored into the fill. */
const display = ref("")
const syncDisplay = () => {
  display.value = input().value
}
onMounted(syncDisplay)
watch(value, () => nextTick(syncDisplay), { flush: "post" })

// Committing typed text can reformat it ("95" → "95%") without changing the value.
function onCommit(committed: number | null, details: { reason: string; event?: Event }) {
  nextTick(syncDisplay)
  emit("value-commit", committed, details)
}

function setFromPointer(event: PointerEvent) {
  const rect = frame().getBoundingClientRect()
  let position = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
  if (getComputedStyle(frame()).direction === "rtl") {
    position = 1 - position
  }
  controller.setValue(props.min + position * (props.max - props.min), { reason: "scrub", event })
}

function onPointerDown(event: PointerEvent) {
  const editing = document.activeElement === input() && event.target === input()
  if (event.button !== 0 || props.disabled || props.readOnly || editing) {
    return
  }
  // Hold focus and text selection until we know whether this is a click.
  event.preventDefault()
  press = { pointerId: event.pointerId, startX: event.clientX }
  frame().setPointerCapture(event.pointerId)
}

function onPointerMove(event: PointerEvent) {
  if (!press || event.pointerId !== press.pointerId) {
    return
  }
  if (!dragging.value && Math.abs(event.clientX - press.startX) < dragThreshold) {
    return
  }
  dragging.value = true
  setFromPointer(event)
}

function onPointerUp(event: PointerEvent) {
  if (!press || event.pointerId !== press.pointerId) {
    return
  }
  press = null
  if (dragging.value) {
    dragging.value = false
    emit("value-commit", value.value, { reason: "scrub", event })
    return
  }
  input().focus()
  input().select()
}

function onPointerCancel() {
  press = null
  dragging.value = false
}

/** Mouse focus/selection is mousedown's default; hold it while a press is pending. */
function onMouseDown(event: MouseEvent) {
  if (press) {
    event.preventDefault()
  }
}
</script>

<template>
  <Field class="ui-field ui-control-field" :data-size="size" :invalid="invalid" :data-theme="theme">
    <NumberInput
      v-bind="$attrs"
      v-model:value="value"
      :controller="controller"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      :read-only="readOnly"
      @value-commit="onCommit"
    >
      <NumberInputGroup
        ref="group"
        class="ui-control ui-slider-input"
        :data-variant="variant"
        :data-size="size"
        :data-dragging="dragging || undefined"
        :data-readonly="readOnly || undefined"
        :style="{ '--ui-slider-input-ratio': ratio }"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerCancel"
        @mousedown="onMouseDown"
      >
        <FieldLabel v-if="$slots.default" class="ui-slider-input-label"><slot /></FieldLabel>
        <AnimatedNumberField
          v-model:editing="editing"
          class="ui-slider-input-value"
          align="end"
          :value="value"
          :format="format"
          :locale="locale"
        >
          <NumberInputControl class="ui-control-input" :placeholder="placeholder" @input="syncDisplay" />
        </AnimatedNumberField>
        <!-- The fill spans the frame, clipped to the value, and repeats the
             label and value in the fill's own text colour on top. -->
        <span class="ui-slider-input-fill" aria-hidden="true">
          <span v-if="$slots.default" class="ui-field-label ui-slider-input-label"><slot /></span>
          <AnimatedNumberField
            :editing="editing"
            class="ui-slider-input-value"
            align="end"
            :value="value"
            :format="format"
            :locale="locale"
          >
            <span class="ui-control-input">{{ display }}</span>
          </AnimatedNumberField>
        </span>
      </NumberInputGroup>
    </NumberInput>
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
