<script setup lang="ts">
import { mergeProps, onBeforeUnmount, type PropType } from "vue"
import {
  createTooltipController,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@ui-sdk/vue/tooltip"
import { AsChild } from "./AsChild"
import TooltipLabel from "./TooltipLabel.vue"
import "../css/layers.css"
import "../css/components/tooltip.css"

/*
 * A short hint for the control in the default slot: UI SDK's Tooltip,
 * with the child itself as the trigger (no wrapper element; its props,
 * listeners and ref are merged on, so pass one element or a component
 * with one root). `content` is plain text; the `#content` slot takes rich
 * content instead (`.ui-tooltip-title` / `.ui-tooltip-description`).
 * A change to `content` animates (TooltipLabel: the old text slides up
 * and out, the new slides in, and the bubble resizes to fit).
 * `shortcut` ("mod+s") is shown for the platform (⌘S / Ctrl+S) and set as
 * aria-keyshortcuts; it doesn't bind the keys.
 *
 * Opens on hover after a delay, and at once on keyboard focus or when
 * another tooltip was just open (UI SDK groups them without a provider).
 * Flips and shifts to stay on screen; Escape closes it. `touch` picks what
 * a finger does: `long-press` (hold to show, hides 1.5s after release; the
 * press that showed it doesn't click), `tap` (UI SDK's toggleable: every
 * press toggles, for info buttons whose only job is the tip) or `none`.
 * `disabled` drops the tooltip entirely, so the trigger isn't named or
 * described by hidden text. Other attrs (delay, closeDelay, type,
 * closeOnPress, v-model:open, @open-change…) go to Tooltip.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  content: { type: String, default: undefined },
  shortcut: { type: String, default: undefined },
  side: { type: String as PropType<"top" | "right" | "bottom" | "left">, default: "top" },
  align: { type: String as PropType<"start" | "center" | "end">, default: "center" },
  /** Gap to the trigger in px; defaults to 6, or 8 with an arrow. */
  sideOffset: { type: Number, default: undefined },
  arrow: { type: Boolean, default: false },
  touch: { type: String as PropType<"long-press" | "tap" | "none">, default: "long-press" },
  disabled: { type: Boolean, default: false },
})

/* Touch long-press ------------------------------------------------------ */
const holdDelay = 500
const hideDelay = 1500
const slop = 10

const controller = createTooltipController()
let holdTimer: ReturnType<typeof setTimeout> | undefined
let hideTimer: ReturnType<typeof setTimeout> | undefined
let origin: { x: number; y: number } | undefined
/** The current touch has shown the tooltip: its click and context menu are swallowed. */
let held = false

function cancelHold() {
  clearTimeout(holdTimer)
  holdTimer = undefined
  origin = undefined
}

const longPress = {
  onPointerdown(event: PointerEvent) {
    if (event.pointerType !== "touch") {
      return
    }
    cancelHold()
    clearTimeout(hideTimer)
    held = false
    origin = { x: event.clientX, y: event.clientY }
    holdTimer = setTimeout(() => {
      held = true
      void controller.open()
    }, holdDelay)
  },
  onPointermove(event: PointerEvent) {
    if (origin && Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > slop) {
      cancelHold()
    }
  },
  onPointerup: release,
  onPointercancel: release,
  onClickCapture(event: MouseEvent) {
    if (held) {
      held = false
      event.preventDefault()
      event.stopImmediatePropagation()
    }
  },
  onContextmenu(event: Event) {
    if (held || holdTimer) {
      event.preventDefault()
    }
  },
  "data-long-press": "",
}

function release() {
  cancelHold()
  if (held) {
    hideTimer = setTimeout(() => controller.close(), hideDelay)
  }
}

onBeforeUnmount(() => {
  cancelHold()
  clearTimeout(hideTimer)
})
</script>

<template>
  <slot v-if="disabled" />
  <Tooltip
    v-else
    :controller="controller"
    :shortcut="shortcut"
    :toggleable="touch === 'tap' || undefined"
    v-bind="$attrs"
  >
    <TooltipTrigger>
      <template #render="{ props: triggerProps }">
        <AsChild :props="touch === 'long-press' ? mergeProps(triggerProps, longPress) : triggerProps">
          <slot />
        </AsChild>
      </template>
    </TooltipTrigger>
    <TooltipContent
      class="ui-tooltip"
      :side="side"
      :align="align"
      :side-offset="sideOffset ?? (arrow ? 8 : 6)"
      :collision-padding="8"
      :data-rich="$slots.content ? '' : undefined"
    >
      <TooltipArrow v-if="arrow" class="ui-tooltip-arrow" />
      <slot name="content"><TooltipLabel v-if="content" :text="content" /></slot>
      <TooltipShortcut v-if="shortcut" class="ui-tooltip-shortcut" />
    </TooltipContent>
  </Tooltip>
</template>
