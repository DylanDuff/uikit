<script setup lang="ts">
import Panzoom, { type PanzoomEventDetail, type PanzoomObject } from "@panzoom/panzoom"
import { onBeforeUnmount, onMounted, provide, readonly, ref } from "vue"
import { canvasKey, type CanvasCamera } from "./controller"

/*
 * Pseudo-infinite canvas. Panzoom transforms the world layer
 * (`scale(s) translate(x, y)`, origin 0 0, so x/y are world units).
 * Input follows Figma:
 *   trackpad scroll / mouse wheel  pan
 *   pinch, ctrl/cmd + wheel        zoom toward the cursor
 *   drag on empty canvas           pan
 *   Shift+1 fit, Shift+0 100%, = / - zoom in/out
 * Anything inside `.canvas-no-pan` (section bodies, overlays) never starts a pan.
 * Inside `.canvas-scroll`, the wheel scrolls content natively until it
 * reaches its end, then pans again (scroll chaining).
 */
const minScale = 0.4
const maxScale = 4
const zoomStep = 1.25
const fitPadding = 64

const viewport = ref<HTMLElement>()
const world = ref<HTMLElement>()
const scale = ref(1)
const offset = ref({ x: 0, y: 0 })

let panzoom: PanzoomObject | undefined

const clampScale = (value: number) => Math.min(maxScale, Math.max(minScale, value))

function viewportCentre() {
  const rect = viewport.value!.getBoundingClientRect()
  return { clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 }
}

function zoomTo(target: number) {
  panzoom?.zoomToPoint(clampScale(target), viewportCentre(), { animate: true })
}

/** The transform that fits every section in view, or undefined if empty. */
function fitTransform() {
  const sections = [...world.value!.children] as HTMLElement[]
  if (sections.length === 0) {
    return undefined
  }
  const left = Math.min(...sections.map((section) => section.offsetLeft))
  const top = Math.min(...sections.map((section) => section.offsetTop))
  const right = Math.max(...sections.map((section) => section.offsetLeft + section.offsetWidth))
  const bottom = Math.max(...sections.map((section) => section.offsetTop + section.offsetHeight))
  const { clientWidth, clientHeight } = viewport.value!

  const fitted = clampScale(
    Math.min(
      (clientWidth - fitPadding * 2) / (right - left),
      (clientHeight - fitPadding * 2) / (bottom - top),
      1
    )
  )
  // Screen = scale * (world + translate), so centre the bounds:
  return {
    scale: fitted,
    x: clientWidth / (2 * fitted) - (left + right) / 2,
    y: clientHeight / (2 * fitted) - (top + bottom) / 2,
  }
}

function fit(animate = true) {
  const target = fitTransform()
  if (!panzoom || !target) {
    return
  }
  panzoom.zoom(target.scale, { animate })
  panzoom.pan(target.x, target.y, { animate, force: true })
}

function camera(): CanvasCamera {
  return { scale: panzoom?.getScale() ?? 1, ...(panzoom?.getPan() ?? { x: 0, y: 0 }) }
}

function setCamera(target: CanvasCamera) {
  panzoom?.zoom(target.scale, { animate: false })
  panzoom?.pan(target.x, target.y, { animate: false, force: true })
}

const controller = {
  scale: readonly(scale),
  zoomIn: () => zoomTo(scale.value * zoomStep),
  zoomOut: () => zoomTo(scale.value / zoomStep),
  zoomTo,
  fit,
  camera,
  setCamera,
}
provide(canvasKey, controller)

/** Whether the wheel should scroll content inside a `.canvas-scroll` area rather than pan. */
function scrollsContent(event: WheelEvent) {
  const target = event.target as Element
  const area = target.closest?.(".canvas-scroll")
  for (let node: Element | null = target; area && node && area.contains(node); node = node.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(node).overflowY) && node.scrollHeight > node.clientHeight) {
      return event.deltaY < 0 ? node.scrollTop > 0 : Math.ceil(node.scrollTop + node.clientHeight) < node.scrollHeight
    }
  }
  return false
}

function onWheel(event: WheelEvent) {
  if (!event.ctrlKey && !event.metaKey && scrollsContent(event)) {
    return
  }
  event.preventDefault()
  if (!panzoom) {
    return
  }
  if (event.ctrlKey || event.metaKey) {
    // Trackpad pinch arrives as ctrl+wheel with small deltas; clamp so a
    // mouse wheel notch doesn't jump too far.
    const delta = Math.max(-25, Math.min(25, event.deltaY))
    panzoom.zoomToPoint(clampScale(panzoom.getScale() * Math.exp(-delta * 0.01)), event)
    return
  }
  const current = panzoom.getScale()
  panzoom.pan(-event.deltaX / current, -event.deltaY / current, { relative: true })
}

// Safari reports trackpad pinch as non-standard gesture events, not ctrl+wheel.
interface GestureEvent extends UIEvent {
  scale: number
  clientX: number
  clientY: number
}
let gestureStartScale = 1

function onGestureStart(event: Event) {
  event.preventDefault()
  gestureStartScale = panzoom?.getScale() ?? 1
}

function onGestureChange(event: Event) {
  event.preventDefault()
  const gesture = event as GestureEvent
  panzoom?.zoomToPoint(clampScale(gestureStartScale * gesture.scale), gesture)
}

function onKeydown(event: KeyboardEvent) {
  const typing = event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]")
  if (typing || event.metaKey || event.ctrlKey) {
    return
  }
  const shortcuts: Record<string, () => void> = {
    "Shift+Digit1": () => fit(),
    "Shift+Digit0": () => zoomTo(1),
    Equal: controller.zoomIn,
    Minus: controller.zoomOut,
  }
  const action = shortcuts[`${event.shiftKey ? "Shift+" : ""}${event.code}`]
  if (action) {
    event.preventDefault()
    action()
  }
}

// The stage must never scroll: browsers scroll overflow:hidden containers
// to reveal a focused child, and restore that offset on reload. Undo it.
function onStageScroll() {
  viewport.value!.scrollTop = 0
  viewport.value!.scrollLeft = 0
}

// Keyboard focus on an off-screen control pans the canvas to centre it.
// Not inside a dialog: it was opened from a visible trigger and moves focus
// in while it's still animating from off its edge, which would pan away.
const focusMargin = 48

function onFocusIn(event: FocusEvent) {
  const target = event.target
  if (!panzoom || !(target instanceof Element) || !world.value?.contains(target) || target.closest('[role="dialog"]')) {
    return
  }
  // The browser has already scrolled the stage to reveal the target; undo
  // that first so we measure (and pan from) the real position.
  onStageScroll()
  const view = viewport.value!.getBoundingClientRect()
  const rect = target.getBoundingClientRect()
  const visible =
    rect.left >= view.left + focusMargin &&
    rect.right <= view.right - focusMargin &&
    rect.top >= view.top + focusMargin &&
    rect.bottom <= view.bottom - focusMargin
  if (visible) {
    return
  }
  const current = panzoom.getScale()
  const deltaX = view.left + view.width / 2 - (rect.left + rect.width / 2)
  const deltaY = view.top + view.height / 2 - (rect.top + rect.height / 2)
  panzoom.pan(deltaX / current, deltaY / current, { relative: true, animate: true })
}

function onChange(event: Event) {
  const { scale: nextScale, x, y } = (event as CustomEvent<PanzoomEventDetail>).detail
  scale.value = nextScale
  offset.value = { x, y }
}

onMounted(() => {
  // Start already fitted: Panzoom applies its start pan in a setTimeout
  // after construction, so a fit() called here would be overwritten.
  const initial = fitTransform()
  panzoom = Panzoom(world.value!, {
    startScale: initial?.scale ?? 1,
    startX: initial?.x ?? 0,
    startY: initial?.y ?? 0,
    canvas: true,
    origin: "0 0",
    minScale,
    maxScale,
    cursor: "grab",
    excludeClass: "canvas-no-pan",
  })
  world.value!.addEventListener("panzoomchange", onChange)
  viewport.value!.addEventListener("wheel", onWheel, { passive: false })
  viewport.value!.addEventListener("gesturestart", onGestureStart)
  viewport.value!.addEventListener("gesturechange", onGestureChange)
  viewport.value!.addEventListener("focusin", onFocusIn)
  viewport.value!.addEventListener("scroll", onStageScroll)
  onStageScroll()
  window.addEventListener("keydown", onKeydown)
})

onBeforeUnmount(() => {
  panzoom?.destroy()
  world.value?.removeEventListener("panzoomchange", onChange)
  viewport.value?.removeEventListener("wheel", onWheel)
  viewport.value?.removeEventListener("gesturestart", onGestureStart)
  viewport.value?.removeEventListener("gesturechange", onGestureChange)
  viewport.value?.removeEventListener("focusin", onFocusIn)
  viewport.value?.removeEventListener("scroll", onStageScroll)
  window.removeEventListener("keydown", onKeydown)
})
</script>

<template>
  <div
    class="canvas"
    :style="{
      '--canvas-scale': scale,
      '--canvas-x': `${offset.x * scale}px`,
      '--canvas-y': `${offset.y * scale}px`,
    }"
  >
    <!-- The stage is Panzoom's parent; overlays sit outside it so nothing
         that happens to the stage (e.g. a stray scroll) can move them. -->
    <div ref="viewport" class="canvas-stage">
      <div ref="world" class="canvas-world">
        <slot />
      </div>
    </div>
    <slot name="overlay" />
  </div>
</template>
