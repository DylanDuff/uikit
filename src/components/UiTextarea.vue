<script setup lang="ts">
import { ref, type PropType } from "vue"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import { Textarea } from "@ui-sdk/vue/textarea"
import { textareaMeta, type TextareaSize, type TextareaVariant } from "./textarea.meta"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/control.css"
import "../css/components/scrollbar.css"

/*
 * UI SDK's Textarea (a native <textarea>) in a Field with label,
 * description and error, styled as the other text controls (.ui-control).
 * It resizes vertically only, by the kit's own grip (round-capped
 * diagonals) in the corner instead of the browser's: drag it to set the
 * height, never below --ui-textarea-min-height. `autoResize` grows it with
 * its text up to --ui-textarea-max-height (then it scrolls) and drops the
 * grip. The default slot is the label. Other attrs (rows, placeholder,
 * maxlength, value, defaultValue, v-model:value, name, disabled, readOnly,
 * required, @value-change…) go to Textarea.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<TextareaVariant>, default: textareaMeta.defaults.variant },
  size: { type: String as PropType<TextareaSize>, default: textareaMeta.defaults.size },
  autoResize: { type: Boolean, default: false },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
})

const frame = ref<HTMLElement>()
let drag: { pointerId: number; startY: number; startHeight: number; scale: number } | null = null

const field = () => frame.value?.querySelector("textarea")

function onGripDown(event: PointerEvent) {
  const textarea = field()
  if (!textarea || event.button !== 0 || props.autoResize || textarea.disabled) {
    return
  }
  event.preventDefault()
  // Pointer deltas are on screen; divide by any ancestor scale (zoomed canvases).
  const scale = textarea.getBoundingClientRect().height / textarea.offsetHeight || 1
  drag = { pointerId: event.pointerId, startY: event.clientY, startHeight: textarea.offsetHeight, scale }
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
}

function onGripMove(event: PointerEvent) {
  const textarea = field()
  if (!drag || !textarea || event.pointerId !== drag.pointerId) {
    return
  }
  // min-block-size in CSS keeps it from collapsing below the minimum.
  textarea.style.blockSize = `${drag.startHeight + (event.clientY - drag.startY) / drag.scale}px`
}

function onGripUp(event: PointerEvent) {
  if (drag?.pointerId === event.pointerId) {
    drag = null
  }
}
</script>

<template>
  <Field class="ui-field ui-control-field" :data-size="size" :invalid="invalid" :data-theme="theme">
    <FieldLabel v-if="$slots.default"><slot /></FieldLabel>
    <div ref="frame" class="ui-textarea-frame">
      <Textarea
        v-bind="$attrs"
        :auto-resize="autoResize"
        class="ui-control ui-textarea ui-scrollbar"
        :data-variant="variant"
        :data-size="size"
        :data-auto-resize="autoResize || undefined"
      />
      <span
        v-if="!autoResize"
        class="ui-textarea-grip"
        aria-hidden="true"
        @pointerdown="onGripDown"
        @pointermove="onGripMove"
        @pointerup="onGripUp"
        @pointercancel="onGripUp"
      >
        <UiIcon name="resize-grip" />
      </span>
    </div>
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
