<script setup lang="ts">
import { onBeforeUnmount, ref, watch, type PropType } from "vue"
import UiNumber from "./UiNumber.vue"
import "../css/layers.css"
import "../css/components/number.css"

/*
 * Pairs a real number <input> (the default slot, a .ui-control-input)
 * with a UiNumber laid over it, so values that change without typing
 * (steppers, arrow keys, the wheel, drags, code) roll to their new digits
 * while the input stays the focusable, editable, accessible control.
 *
 * Not editing: the input's text is transparent and the UiNumber shows the
 * value. Editing (typing, or a click into the input to place the caret):
 * the UiNumber steps aside and the plain input shows. Editing ends when
 * focus leaves, on Enter, or when the value changes to something the user
 * didn't type (a step rewrote the text). The copy keeps animating while
 * hidden, so the first step after typing rolls too. `v-model:editing` shares the
 * state, e.g. with a second, decorative copy (the slider input's fill),
 * which passes a plain text span as its slot instead of an input.
 * Used by UiNumberInput, UiSliderInput and the colour picker's fields.
 */
const props = defineProps({
  value: { type: Number as PropType<number | null>, default: null },
  format: { type: Object as PropType<Intl.NumberFormatOptions>, default: undefined },
  locale: { type: String, default: undefined },
  /** Where the text sits; the input and the animated copy follow it. */
  align: { type: String as PropType<"start" | "center" | "end">, default: "start" },
  animated: { type: Boolean, default: true },
})

const editing = defineModel<boolean>("editing", { default: false })

const root = ref<HTMLElement>()
const input = () => root.value?.querySelector("input") ?? null

/** The text the user last typed, to tell their changes from steps. */
let typed: string | null = null
/** A press on the input that may focus it (natively, or a slider input's click). */
let pointerPending = false

function stopEditing() {
  editing.value = false
  typed = null
}

function clearPointer() {
  pointerPending = false
}

function onPointerDown(event: PointerEvent) {
  if (event.target !== input()) {
    return
  }
  if (document.activeElement === input()) {
    editing.value = true
    return
  }
  // Focus may follow on mousedown, or on release (a slider input's click);
  // a drag never focuses. The window listener runs after both.
  pointerPending = true
  window.addEventListener("pointerup", clearPointer, { once: true })
  window.addEventListener("pointercancel", clearPointer, { once: true })
}

function onFocusIn() {
  if (pointerPending) {
    editing.value = true
    pointerPending = false
  }
}

function onInput(event: Event) {
  editing.value = true
  typed = (event.target as HTMLInputElement).value
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key === "Enter") {
    stopEditing()
  }
}

// A value change whose text the user didn't type came from a step: show it rolling.
watch(
  () => props.value,
  () => {
    const field = input()
    if (editing.value && field && field.value !== typed) {
      stopEditing()
    }
  },
  { flush: "post" }
)

onBeforeUnmount(() => {
  window.removeEventListener("pointerup", clearPointer)
  window.removeEventListener("pointercancel", clearPointer)
})
</script>

<template>
  <span
    ref="root"
    class="ui-number-field"
    :data-align="align"
    :data-editing="editing || undefined"
    :data-value="value == null ? undefined : ''"
    @pointerdown="onPointerDown"
    @focusin="onFocusIn"
    @focusout="stopEditing"
    @beforeinput="onInput"
    @input="onInput"
    @keydown="onKeyDown"
  >
    <slot />
    <UiNumber
      v-if="value != null"
      class="ui-number-field-display"
      :value="value"
      :format="format"
      :locale="locale"
      :animated="animated"
      aria-hidden="true"
    />
  </span>
</template>
