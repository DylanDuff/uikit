import { defineMeta } from "./meta"

/*
 * Loader looks (each one SVG whose own shapes animate), sizes and the
 * colours previews can show. `tone` picks the colour: currentColor by
 * default so a loader takes the colour of the text or button it sits in.
 */
export const loaderMeta = defineMeta({
  name: "loader",
  label: "Loading",
  labelled: false,
  variants: ["ring", "arc", "spokes", "dots", "bars", "pulse", "matrix", "sweep", "spiral"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "ring", size: "md" },
  states: {
    current: {},
    accent: { props: { tone: "accent" } },
    muted: { props: { tone: "muted" } },
  },
})

export type LoaderVariant = (typeof loaderMeta.variants)[number]
export type LoaderSize = (typeof loaderMeta.sizes)[number]
export const loaderTones = ["current", "accent", "muted"] as const
export type LoaderTone = (typeof loaderTones)[number]

/*
 * Where a loader ends up. The spinners (ring, arc, spokes) resolve: they
 * close into a full ring and draw a mark (success: a check, warning: an
 * exclamation, error: a cross) in its status colour. Other variants only
 * show loading.
 */
export const loaderStates = ["loading", "success", "warning", "error"] as const
export type LoaderState = (typeof loaderStates)[number]
export const resolvingLoaders: readonly LoaderVariant[] = ["ring", "arc", "spokes"]

/** Accessible names per state, used when no `label` is given. */
export const loaderLabels: Record<LoaderState, string> = {
  loading: "Loading",
  success: "Done",
  warning: "Warning",
  error: "Failed",
}

/** How long a resolved loader holds its mark before its owner moves on (ms): closing, drawing, a beat to read it. */
export const loaderResultHold = 1500
