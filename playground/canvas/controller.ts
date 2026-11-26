import { inject, type InjectionKey, type Ref } from "vue"

/** What the canvas viewport exposes to overlays such as the toolbar. */
export interface CanvasController {
  scale: Readonly<Ref<number>>
  zoomIn: () => void
  zoomOut: () => void
  /** Zoom to an absolute scale around the viewport centre. */
  zoomTo: (scale: number) => void
  /** Fit every section into view. */
  fit: (animate?: boolean) => void
}

export const canvasKey: InjectionKey<CanvasController> = Symbol("canvas")

export function useCanvas(): CanvasController {
  const controller = inject(canvasKey)
  if (!controller) {
    throw new Error("useCanvas() must be used inside <CanvasViewport>")
  }
  return controller
}
