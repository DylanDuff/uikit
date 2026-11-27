<script setup lang="ts">
import Panzoom, { type PanzoomEventDetail, type PanzoomObject } from "@panzoom/panzoom"
import { onBeforeUnmount, onMounted, provide, readonly, ref } from "vue"
import { canvasKey, narrowQuery, type CanvasCamera } from "./controller"
import { readMotionTiming } from "@uikit/components/motion"
import { bindGestures, type CanvasGestures } from "./gestures"

/*
 * Pseudo-infinite canvas. Panzoom transforms the world layer
 * (`scale(s) translate(x, y)`, origin 0 0, so x/y are world units).
 * Input follows Figma:
 *   trackpad scroll / mouse wheel  pan
 *   pinch, ctrl/cmd + wheel        zoom toward the cursor
 *   drag on empty canvas           pan
 *   two-finger touch               pinch zoom + pan (anywhere, see gestures.ts)
 *   Shift+1 fit, Shift+0 100%, = / - zoom in/out
 * Anything inside `.canvas-no-pan` (section bodies, overlays) never starts a
 * one-pointer pan.
 * Inside `.canvas-scroll`, the wheel scrolls content natively (along its
 * main axis, so horizontal swipes scroll carousels) until it
 * reaches its end, then pans again (scroll chaining).
 */
const minScale = 0.1
const maxScale = 4
// Zoom to fit stops here on wide screens (text stays legible); phones fit
// the whole page, down to minScale.
const fitFloor = 0.4
const zoomStep = 1.25
// Space around the fitted page: roomier on wide screens.
const fitPadding = { wide: 64, narrow: 24 }

const root = ref<HTMLElement>()
const grid = ref<HTMLElement>()
const viewport = ref<HTMLElement>()
const world = ref<HTMLElement>()
/*
 * The zoom as the camera stands (per frame), and as shown: the toolbar's
 * percentage only follows once the camera rests, so a pinch doesn't
 * re-run its rolling digits every frame.
 */
let currentScale = 1
const scale = ref(1)

let panzoom: PanzoomObject | undefined
let gestures: CanvasGestures | undefined

// Dot grid: 24 world px apart, doubling when zoomed far out so the dots
// stay at least 12 screen px apart instead of blurring into a tone.
const gridSpacing = 24
const minDotSpacing = 12

function gridSize(zoom: number) {
  const spacing = gridSpacing * zoom
  return spacing * 2 ** Math.max(0, Math.ceil(Math.log2(minDotSpacing / spacing)))
}

/*
 * Every camera change must stay cheap: thousands of live components sit
 * in the world, and an inherited custom property changed on an ancestor
 * restyles every one of them (~75ms per frame on the Inputs page). So:
 *   - the dot grid is its own leaf element, slid by a transform (a pan never
 *     repaints it, which was a full-screen repaint and raster per frame);
 *   - --canvas-scale is set by one rule matching only the elements that read
 *     it (section headers, live popups and tooltips), so a zoom restyles just those.
 */
const zoomSheet = new CSSStyleSheet()
zoomSheet.replaceSync(
  ".canvas-section-header, .canvas .ui-popup:not([data-static]), .canvas-world .ui-tooltip:not([data-static]), .canvas-section[data-spotlight] { --canvas-scale: 1; }"
)
const zoomRule = zoomSheet.cssRules[0] as CSSStyleRule

/** Remainder in [0, size), also for negative values. */
const wrap = (value: number, size: number) => ((value % size) + size) % size

function applyCamera(zoom: number, x: number, y: number) {
  const style = grid.value!.style
  const cell = gridSize(zoom)
  if (zoom !== currentScale || !style.backgroundSize) {
    currentScale = zoom
    zoomRule.style.setProperty("--canvas-scale", `${zoom}`)
    style.backgroundSize = `${cell}px ${cell}px`
    style.width = `calc(100% + ${cell}px)`
    style.height = `calc(100% + ${cell}px)`
  }
  // Pans only move the grid's layer (see .canvas-grid in playground.css).
  style.transform = `translate(${wrap(x * zoom, cell) - cell}px, ${wrap(y * zoom, cell) - cell}px)`
}

const clampScale = (value: number) => Math.min(maxScale, Math.max(minScale, value))

function viewportCentre() {
  const rect = viewport.value!.getBoundingClientRect()
  return { clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 }
}

function zoomTo(target: number) {
  panzoom?.zoomToPoint(clampScale(target), viewportCentre(), { animate: true })
}

interface Bounds {
  left: number
  top: number
  right: number
  bottom: number
}

/** World-space box around `elements` (sections are positioned in world px). */
function boundsOf(elements: HTMLElement[]): Bounds {
  return {
    left: Math.min(...elements.map((element) => element.offsetLeft)),
    top: Math.min(...elements.map((element) => element.offsetTop)),
    right: Math.max(...elements.map((element) => element.offsetLeft + element.offsetWidth)),
    bottom: Math.max(...elements.map((element) => element.offsetTop + element.offsetHeight)),
  }
}

/** The transform that centres `bounds` in view, as large as fits up to 100%. */
function transformFor({ left, top, right, bottom }: Bounds) {
  const { clientWidth, clientHeight } = viewport.value!
  const narrow = matchMedia(narrowQuery).matches
  const padding = narrow ? fitPadding.narrow : fitPadding.wide
  const fitted = Math.max(
    narrow ? minScale : fitFloor,
    Math.min((clientWidth - padding * 2) / (right - left), (clientHeight - padding * 2) / (bottom - top), 1)
  )
  // Screen = scale * (world + translate), so centre the bounds:
  return {
    scale: fitted,
    x: clientWidth / (2 * fitted) - (left + right) / 2,
    y: clientHeight / (2 * fitted) - (top + bottom) / 2,
  }
}

/** The transform that fits every section in view, or undefined if empty. */
function fitTransform() {
  const sections = [...world.value!.children] as HTMLElement[]
  return sections.length ? transformFor(boundsOf(sections)) : undefined
}

/**
 * Move the camera to `target`. Animated moves are timed by the `move`
 * motion preset (read from the world, so a retuned preset applies);
 * reduced motion always jumps.
 */
function moveTo(target: CanvasCamera, animate: boolean) {
  if (!panzoom) {
    return
  }
  const smooth = animate && !matchMedia("(prefers-reduced-motion: reduce)").matches
  const { duration, easing } = readMotionTiming(world.value!, "move")
  const options = { animate: smooth, duration: Number(duration), easing }
  panzoom.zoom(target.scale, options)
  panzoom.pan(target.x, target.y, { ...options, force: true })
}

function fit(animate = true) {
  const target = fitTransform()
  if (target) {
    moveTo(target, animate)
  }
}

/*
 * Centre a section ([data-section] = its id) and frame it, then spotlight
 * it: a ring that fades out (playground.css). The attribute is removed
 * and re-added so a second jump to the same section replays it.
 */
function focusSection(id: string, animate = true) {
  const section = world.value!.querySelector<HTMLElement>(`[data-section="${CSS.escape(id)}"]`)
  if (!section) {
    return
  }
  moveTo(transformFor(boundsOf([section])), animate)
  delete section.dataset.spotlight
  void section.offsetWidth
  section.dataset.spotlight = ""
  const clear = (event: AnimationEvent) => {
    // Children animate too (loaders, toasts); only the ring's own end counts.
    if (event.target === section) {
      delete section.dataset.spotlight
      section.removeEventListener("animationend", clear)
    }
  }
  section.addEventListener("animationend", clear)
}

function camera(): CanvasCamera {
  return { scale: panzoom?.getScale() ?? 1, ...(panzoom?.getPan() ?? { x: 0, y: 0 }) }
}

const setCamera = (target: CanvasCamera) => moveTo(target, false)

const controller = {
  scale: readonly(scale),
  zoomIn: () => zoomTo(currentScale * zoomStep),
  zoomOut: () => zoomTo(currentScale / zoomStep),
  zoomTo,
  fit,
  camera,
  setCamera,
  focusSection,
}
provide(canvasKey, controller)

/** Whether the wheel should scroll content inside a `.canvas-scroll` area rather than pan. */
function scrollsContent(event: WheelEvent) {
  const target = event.target as Element
  const area = target.closest?.(".canvas-scroll")
  // The wheel's main axis: horizontal swipes scroll carousels and wide tracks.
  const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY)
  const delta = horizontal ? event.deltaX : event.deltaY
  for (let node: Element | null = target; area && node && area.contains(node); node = node.parentElement) {
    const style = getComputedStyle(node)
    const overflow = horizontal ? style.overflowX : style.overflowY
    const [offset, size, extent] = horizontal
      ? [Math.abs(node.scrollLeft), node.clientWidth, node.scrollWidth]
      : [node.scrollTop, node.clientHeight, node.scrollHeight]
    if (/auto|scroll/.test(overflow) && extent > size) {
      // Right-to-left scrollers count scrollLeft down from 0.
      const forward = horizontal && style.direction === "rtl" ? delta < 0 : delta > 0
      return forward ? Math.ceil(offset + size) < extent : offset > 0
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
// iOS fires them during a touch pinch too: gestures.ts handles that one, but
// they're still cancelled so the page itself never zooms.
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
  if (gestures?.pinching()) {
    return
  }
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

/*
 * [data-moving] on the canvas while the camera moves, cleared once it has
 * rested for movingRest ms. Glass pauses its section blur on it and
 * looping loaders pause (playground.css): re-blurring every section's
 * backdrop, or repainting a hundred loaders, each frame is what made pans
 * drop frames. Only the attribute toggles, once per gesture, and only the
 * few elements its rules name restyle. Resting also publishes the zoom.
 */
const movingRest = 160
let movingTimer: ReturnType<typeof setTimeout> | undefined

function markMoving() {
  const element = root.value!
  if (!("moving" in element.dataset)) {
    element.dataset.moving = ""
  }
  clearTimeout(movingTimer)
  movingTimer = setTimeout(() => {
    delete element.dataset.moving
    scale.value = currentScale
  }, movingRest)
}

function onChange(event: Event) {
  const { scale: zoom, x, y } = (event as CustomEvent<PanzoomEventDetail>).detail
  applyCamera(zoom, x, y)
  markMoving()
}

onMounted(() => {
  // Start already fitted: Panzoom applies its start pan in a setTimeout
  // after construction, so a fit() called here would be overwritten.
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, zoomSheet]
  const initial = fitTransform()
  applyCamera(initial?.scale ?? 1, initial?.x ?? 0, initial?.y ?? 0)
  scale.value = currentScale
  panzoom = Panzoom(world.value!, {
    startScale: initial?.scale ?? 1,
    startX: initial?.x ?? 0,
    startY: initial?.y ?? 0,
    canvas: true,
    origin: "0 0",
    minScale,
    maxScale,
    // Pointer input is ours (gestures.ts); the cursor is set in CSS.
    noBind: true,
    cursor: "",
  })
  gestures = bindGestures(viewport.value!, panzoom, clampScale)
  world.value!.addEventListener("panzoomchange", onChange)
  viewport.value!.addEventListener("wheel", onWheel, { passive: false })
  root.value!.addEventListener("gesturestart", onGestureStart)
  root.value!.addEventListener("gesturechange", onGestureChange)
  viewport.value!.addEventListener("focusin", onFocusIn)
  viewport.value!.addEventListener("scroll", onStageScroll)
  onStageScroll()
  window.addEventListener("keydown", onKeydown)
})

onBeforeUnmount(() => {
  clearTimeout(movingTimer)
  gestures?.destroy()
  panzoom?.destroy()
  world.value?.removeEventListener("panzoomchange", onChange)
  viewport.value?.removeEventListener("wheel", onWheel)
  root.value?.removeEventListener("gesturestart", onGestureStart)
  root.value?.removeEventListener("gesturechange", onGestureChange)
  viewport.value?.removeEventListener("focusin", onFocusIn)
  viewport.value?.removeEventListener("scroll", onStageScroll)
  window.removeEventListener("keydown", onKeydown)
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sheet) => sheet !== zoomSheet)
})
</script>

<template>
  <div ref="root" class="canvas">
    <!-- Behind everything: a backdrop (the glass theme's photo), then the dot grid. -->
    <slot name="backdrop" />
    <div ref="grid" class="canvas-grid" aria-hidden="true" />
    <!-- The stage is Panzoom's parent; overlays sit outside it so nothing
         that happens to the stage (e.g. a stray scroll) can move them. -->
    <div ref="viewport" class="canvas-stage">
      <div ref="world" class="canvas-world">
        <slot />
      </div>
    </div>
    <!-- Above the stage in its own layer (see playground.css). -->
    <div class="canvas-overlay">
      <slot name="overlay" />
    </div>
  </div>
</template>
