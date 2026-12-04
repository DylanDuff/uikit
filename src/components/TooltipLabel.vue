<script setup lang="ts">
import { nextTick, ref, watch } from "vue"
import "../css/layers.css"
import "../css/components/tooltip.css"

/*
 * A tooltip's plain-text label that animates when the text changes
 * ("Copy code" → "Copied"): the old text slides up and out while the new
 * one slides in from below, and the label's width springs from the old
 * text's to the new one's, so the bubble grows or shrinks to fit (UI SDK
 * keeps it placed while it resizes). Timed by the `swap` motion preset.
 *
 * The width is measured, not transitioned from `auto`: the outgoing text
 * leaves the flow (absolute) as soon as it starts leaving, the new natural
 * width is read, and the label is pinned at the old width for one frame
 * before transitioning to the new. Each text is held at its own exact
 * width meanwhile (with fractions: a rounded width wraps), centred, so
 * neither rewraps as the label passes through and any clipping is even
 * on both sides. The old text leaves on the quicker exit timing, so it's
 * gone before a shrinking label cuts into it. offsetWidth is layout size, so canvas
 * zoom doesn't skew it. Reduced motion, or a closed (unmeasurable)
 * tooltip, swaps the text at once.
 */
const props = defineProps({
  text: { type: String, default: "" },
})

const label = ref<HTMLElement>()
const shown = ref(props.text)
/** Bumped per change, so the old and new text are separate elements for the Transition. */
const version = ref(0)

/**
 * Layout width with its fraction (offsetWidth rounds, and a text pinned a
 * fraction narrower than it needs wraps); unscaled by canvas zoom.
 */
const layoutWidth = (element: Element) => parseFloat(getComputedStyle(element).inlineSize) || 0

const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches

/** Drops the pinned widths: the label's, and the incoming text's. */
function settle(element: HTMLElement) {
  element.style.removeProperty("inline-size")
  delete element.dataset.swapping
  for (const text of element.children) {
    ;(text as HTMLElement).style.removeProperty("inline-size")
  }
}

watch(
  () => props.text,
  async (next) => {
    const element = label.value
    const from = element ? layoutWidth(element) : 0
    shown.value = next
    version.value++
    if (!element || !from || reduced()) {
      return
    }
    settle(element)
    // The leaving text is out of the flow by now (its leave classes are set during the patch).
    await nextTick()
    const to = layoutWidth(element)
    if (Math.abs(to - from) < 0.5) {
      return
    }
    // Both texts keep their final wrapping while the label resizes between them.
    ;(element.lastElementChild as HTMLElement | null)?.style.setProperty("inline-size", `${to}px`)
    element.style.inlineSize = `${from}px`
    element.dataset.swapping = to > from ? "grow" : "shrink"
    void element.offsetWidth // Commit the old width so the transition starts from it.
    element.style.inlineSize = `${to}px`
  }
)

/**
 * The leaving text keeps its width once out of the flow, so it doesn't
 * rewrap, and is decoration: the trigger's name is the new text alone.
 */
function hide(element: Element) {
  const text = element as HTMLElement
  text.style.inlineSize = `${layoutWidth(text)}px`
  text.setAttribute("aria-hidden", "true")
}

function onTransitionEnd(event: TransitionEvent) {
  if (event.target === label.value && /^(inline-size|width)$/.test(event.propertyName)) {
    settle(label.value)
  }
}
</script>

<template>
  <span ref="label" class="ui-tooltip-label" @transitionend="onTransitionEnd">
    <Transition name="ui-tooltip-swap" :css="!reduced()" @before-leave="hide">
      <span :key="version" class="ui-tooltip-label-text">{{ shown }}</span>
    </Transition>
  </span>
</template>
