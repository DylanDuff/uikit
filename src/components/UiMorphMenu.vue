<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch, type PropType } from "vue"
import { Collapsible, CollapsiblePanel } from "@ui-sdk/vue/collapsible"
import LinkOrButton from "./LinkOrButton.vue"
import type { MenuToggleVariant } from "./menu-toggle.meta"
import type { NavLink } from "./navigation"
import UiMenuToggle from "./UiMenuToggle.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/morph-menu.css"

/*
 * A floating pill (a dock of round buttons ending in a menu toggle) that
 * morphs into the menu's panel: the surface springs from the pill's size
 * to the panel's, the dock blurs away and the links rise in one after
 * another from the edge it's anchored to. Closing collapses it back.
 *
 * It's UI SDK's Collapsible (the panel stays mounted while it animates
 * out) with a UiMenuToggle as its disclosure button, which stays put at
 * the pill's end corner and rides the growing edge. Escape and a press
 * outside close it; Escape returns focus to the toggle.
 * - `items`: the panel's links (`NavLink`); choosing one emits `select`
 *   and closes the menu. `current` marks one; `numbered` counts them.
 * - `side`: the edge it's docked to (bottom: grows up; top: grows down).
 *   Position the component itself (e.g. sticky at the bottom of a page):
 *   it takes the pill's space and the panel overflows it.
 * - `theme`: pin light, dark or glass tokens whatever the page's (theme.ts).
 * - #start: more round buttons before the toggle (they fade when open).
 * `v-model:open` controls it. The sizes are measured (ResizeObserver) and
 * handed to CSS, which runs the motion (morph-menu.css).
 */
const props = defineProps({
  ...themeProps,
  items: { type: Array as PropType<NavLink[]>, default: () => [] },
  current: { type: String, default: undefined },
  /** The toggle's label, the panel's visible title and the navigation's name. */
  title: { type: String, default: "Menu" },
  side: { type: String as PropType<"bottom" | "top">, default: "bottom" },
  numbered: { type: Boolean, default: false },
  toggleVariant: { type: String as PropType<MenuToggleVariant>, default: "squeeze" },
})

const emit = defineEmits<{ select: [value: string] }>()
const open = defineModel<boolean>("open", { default: false })

const panelId = useId()
const root = ref<HTMLElement | null>(null)
/* Collapsible, its panel and the toggle are components: their elements are $el. */
type Rendered = { $el: HTMLElement } | null
const surfaceRef = ref<Rendered>(null)
const dock = ref<HTMLElement | null>(null)
const panelRef = ref<Rendered>(null)
const toggle = ref<Rendered>(null)
const surface = computed(() => surfaceRef.value?.$el ?? null)
const panel = computed(() => panelRef.value?.$el ?? null)

/* Hand the pill's and panel's sizes to CSS (the panel only while shown). */
function measure() {
  const style = root.value?.style
  if (!style || !dock.value) {
    return
  }
  style.setProperty("--ui-morph-menu-dock-width", `${dock.value.offsetWidth}px`)
  style.setProperty("--ui-morph-menu-dock-height", `${dock.value.offsetHeight}px`)
  if (panel.value?.offsetHeight) {
    style.setProperty("--ui-morph-menu-panel-width", `${panel.value.offsetWidth}px`)
    style.setProperty("--ui-morph-menu-panel-height", `${panel.value.offsetHeight}px`)
  }
}

/*
 * Each toggle starts with a short press: [data-morph="press"] squeezes the
 * surface to a slightly shorter pill (CSS sets how far and how fast), then
 * releasing it lets the spring carry the surface to its new size.
 */
let pressTimer: ReturnType<typeof setTimeout> | undefined

function press() {
  const element = surface.value
  if (!element) {
    return
  }
  clearTimeout(pressTimer)
  element.dataset.morph = "press"
  const duration = longestTransition(getComputedStyle(element).transitionDuration)
  pressTimer = setTimeout(() => delete element.dataset.morph, duration)
}

/** The longest of a computed transition-duration list, in ms. */
function longestTransition(durations: string) {
  return Math.max(...durations.split(",").map((duration) => parseFloat(duration) * (duration.trim().endsWith("ms") ? 1 : 1000)))
}

watch(
  open,
  async () => {
    await nextTick()
    measure()
    press()
  },
  { flush: "post" }
)

function choose(item: NavLink) {
  emit("select", item.value)
  open.value = false
}

function close(returnFocus: boolean) {
  open.value = false
  if (returnFocus) {
    toggle.value?.$el.focus({ preventScroll: true })
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation()
    close(true)
  }
}

function onPointerdown(event: PointerEvent) {
  if (open.value && event.target instanceof Node && !root.value?.contains(event.target)) {
    close(false)
  }
}

let observer: ResizeObserver | undefined

onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  for (const element of [dock.value, panel.value]) {
    if (element) {
      observer.observe(element)
    }
  }
  document.addEventListener("pointerdown", onPointerdown)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  clearTimeout(pressTimer)
  document.removeEventListener("pointerdown", onPointerdown)
})

/* The links rise in from the anchored edge: the nearest goes first. */
function order(index: number) {
  return props.side === "bottom" ? props.items.length - index : index + 1
}
</script>

<template>
  <nav
    ref="root"
    class="ui-morph-menu"
    :data-side="side"
    :data-theme="theme"
    :aria-label="title"
    @keydown="onKeydown"
  >
    <Collapsible ref="surfaceRef" v-model:open="open" class="ui-morph-menu-surface">
      <div ref="dock" class="ui-morph-menu-dock" :inert="open || undefined">
        <slot name="start" />
        <span class="ui-morph-menu-toggle-space" />
      </div>
      <UiMenuToggle
        ref="toggle"
        v-model:expanded="open"
        class="ui-morph-menu-toggle"
        :variant="toggleVariant"
        size="lg"
        :aria-controls="panelId"
      >
        {{ title }}
      </UiMenuToggle>
      <CollapsiblePanel :id="panelId" ref="panelRef" keep-mounted class="ui-morph-menu-panel">
        <ul class="ui-morph-menu-links">
          <li
            v-for="(item, index) in items"
            :key="item.value"
            class="ui-morph-menu-item"
            :style="{ '--ui-morph-menu-order': order(index) }"
          >
            <LinkOrButton
              :href="item.href"
              class="ui-morph-menu-link"
              :current="item.value === current"
              @click="choose(item)"
            >
              <span v-if="numbered" class="ui-morph-menu-number">{{ index + 1 }}</span>
              {{ item.label }}
            </LinkOrButton>
          </li>
        </ul>
        <p class="ui-morph-menu-title ui-morph-menu-item" aria-hidden="true">{{ title }}</p>
      </CollapsiblePanel>
    </Collapsible>
  </nav>
</template>
