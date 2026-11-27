import { computed, inject, provide, type InjectionKey } from "vue"

/*
 * How wheel pickers draw their drum (wheel.css, docs/components/date-wheel.md):
 *   3d    real 3D transforms (rotateX under a perspective). The default.
 *         Every option becomes its own GPU layer, so a page with many
 *         wheels pays for it on every frame it moves.
 *   flat  the same drum as a 2D projection: no extra layers. Looks the
 *         same; use it where wheels sit on a moving or busy surface.
 */
export const wheelProjections = ["3d", "flat"] as const
export type WheelProjection = (typeof wheelProjections)[number]

const projectionKey: InjectionKey<WheelProjection> = Symbol("wheel-projection")

/** Sets the projection for every wheel below that doesn't pick its own (e.g. a canvas full of them). */
export function provideWheelProjection(projection: WheelProjection) {
  provide(projectionKey, projection)
}

/** The projection a wheel draws with: its own prop, else the nearest provided one, else real 3D. */
export function useWheelProjection(own: () => WheelProjection | undefined) {
  const inherited = inject(projectionKey, "3d")
  return computed(() => own() ?? inherited)
}
