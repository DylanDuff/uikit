import { inject, type InjectionKey, type Ref } from "vue"

/** A saved view: Panzoom scale and world-space pan. */
export interface CanvasCamera {
  scale: number
  x: number
  y: number
}

/** What the canvas viewport exposes to overlays such as the toolbar. */
export interface CanvasController {
  /** Zoom, updated once the camera rests (not every frame). */
  scale: Readonly<Ref<number>>
  zoomIn: () => void
  zoomOut: () => void
  /** Zoom to an absolute scale around the viewport centre. */
  zoomTo: (scale: number) => void
  /** Fit every section into view. */
  fit: (animate?: boolean) => void
  /** Current view, e.g. to restore when returning to a page. */
  camera: () => CanvasCamera
  setCamera: (camera: CanvasCamera) => void
  /** Centre and frame the section with this id on the current page, then spotlight it. */
  focusSection: (id: string, animate?: boolean) => void
}

/** Phone-width canvas: collapsed page list, compact toolbars. Matches the 40rem media queries in playground.css. */
export const narrowQuery = "(max-width: 40rem)"

export const canvasKey: InjectionKey<CanvasController> = Symbol("canvas")

export function useCanvas(): CanvasController {
  const controller = inject(canvasKey)
  if (!controller) {
    throw new Error("useCanvas() must be used inside <CanvasViewport>")
  }
  return controller
}
