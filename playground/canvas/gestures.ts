import type { PanzoomObject } from "@panzoom/panzoom"

/*
 * Pointer input for the canvas, replacing Panzoom's own (it runs with
 * `noBind`): one pointer drags the canvas from empty space, two touches
 * pinch-zoom around their midpoint and pan with it.
 *
 * Unlike Panzoom's pinch, a second finger counts wherever it lands, even on
 * a section body (`.canvas-no-pan`), so phones can always zoom; and the
 * zoom follows the ratio of finger distances, so the content stays under
 * the fingers.
 */
interface Point {
  x: number
  y: number
}

interface Gesture {
  /** Camera when the gesture (or its latest phase) began. */
  scale: number
  pan: Point
  /** Screen midpoint and finger distance at that moment. */
  centre: Point
  distance: number
}

export interface CanvasGestures {
  /** True while two touches are pinching (Safari also fires gesture events then). */
  pinching: () => boolean
  destroy: () => void
}

const panButtons = new Set([0, 1])

export function bindGestures(
  stage: HTMLElement,
  panzoom: PanzoomObject,
  clampScale: (scale: number) => number
): CanvasGestures {
  // Every pointer down in the stage, and whether it may pan (it started on
  // empty canvas). Tracked even on controls so a second touch can pinch.
  const pointers = new Map<number, { point: Point; pans: boolean; touch: boolean }>()
  let gesture: Gesture | undefined

  const touches = () => [...pointers.values()].filter((pointer) => pointer.touch)
  const pinching = () => touches().length >= 2

  /** Screen point relative to the stage (Panzoom's origin is its top-left). */
  function local(event: PointerEvent): Point {
    const rect = stage.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  /** The points that drive the gesture: two touches when pinching, else the panning pointer. */
  function active() {
    if (pinching()) {
      return touches()
        .slice(0, 2)
        .map((pointer) => pointer.point)
    }
    return [...pointers.values()].filter((pointer) => pointer.pans).map((pointer) => pointer.point)
  }

  function measure(points: Point[]) {
    const [first, second = first] = points
    return {
      centre: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
      distance: Math.hypot(second.x - first.x, second.y - first.y),
    }
  }

  /** (Re)start from the current camera, so adding or lifting a finger never jumps. */
  function begin() {
    const points = active()
    gesture = points.length > 0 ? { scale: panzoom.getScale(), pan: panzoom.getPan(), ...measure(points) } : undefined
    stage.toggleAttribute("data-panning", gesture !== undefined)
  }

  function onPointerDown(event: PointerEvent) {
    const touch = event.pointerType !== "mouse"
    const onControl = event.target instanceof Element && event.target.closest(".canvas-no-pan") !== null
    const pans = !onControl && (touch || panButtons.has(event.button))
    if (!pans && !touch) {
      return
    }
    pointers.set(event.pointerId, { point: local(event), pans, touch })
    if (pans || pinching()) {
      // Keep the browser from selecting text or starting its own gestures.
      event.preventDefault()
      if (pans) {
        // Capture the panning pointer: content sliding under it would
        // otherwise change :hover (restyle + repaint) and hit-test every frame.
        stage.setPointerCapture(event.pointerId)
      }
      begin()
    }
  }

  function onPointerMove(event: PointerEvent) {
    const pointer = pointers.get(event.pointerId)
    if (!pointer) {
      return
    }
    pointer.point = local(event)
    if (!gesture) {
      return
    }
    const { centre, distance } = measure(active())
    const scale = pinching() && gesture.distance > 0 ? clampScale(gesture.scale * (distance / gesture.distance)) : gesture.scale
    // Keep the world point that was under the start centre under the current one:
    // screen = scale * (world + pan).
    const world = { x: gesture.centre.x / gesture.scale - gesture.pan.x, y: gesture.centre.y / gesture.scale - gesture.pan.y }
    if (scale !== panzoom.getScale()) {
      panzoom.zoom(scale, { animate: false })
    }
    panzoom.pan(centre.x / scale - world.x, centre.y / scale - world.y, { animate: false, force: true })
  }

  function onPointerUp(event: PointerEvent) {
    if (pointers.delete(event.pointerId)) {
      begin()
    }
  }

  stage.addEventListener("pointerdown", onPointerDown, { capture: true })
  window.addEventListener("pointermove", onPointerMove, { passive: true })
  window.addEventListener("pointerup", onPointerUp, { passive: true })
  window.addEventListener("pointercancel", onPointerUp, { passive: true })

  return {
    pinching,
    destroy() {
      stage.removeEventListener("pointerdown", onPointerDown, { capture: true })
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
      window.removeEventListener("pointercancel", onPointerUp)
    },
  }
}
