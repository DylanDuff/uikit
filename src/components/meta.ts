/*
 * Per-component metadata: the single source of truth for which variants,
 * sizes and states a component offers. The Vue wrapper types its props from
 * it and the playground canvas renders every combination from it. Each
 * listed variant/size must have a matching [data-variant] / [data-size]
 * rule in the component's CSS (the default needs none).
 */

/** How to put an instance into a given state for previewing. */
export interface StatePreset {
  /** Props/attrs applied to every instance (e.g. `{ disabled: true }`). */
  props?: Record<string, unknown>
  /** Render through the `#render` slot as an `<a>`. */
  asLink?: boolean
  /** Press each instance once after it mounts (e.g. to start a pending action). */
  press?: boolean
}

export interface ComponentMeta<Variant extends string = string, Size extends string = string> {
  /** Matches the `ui-<name>` class and `src/css/components/<name>.css`. */
  name: string
  /** Label text for playground previews; defaults to the capitalised name. */
  label?: string
  /**
   * Whether previews show the label (as the default slot). False names
   * them with `aria-label` instead, for controls usually shown bare.
   */
  labelled?: boolean
  variants: readonly Variant[]
  sizes: readonly Size[]
  defaults: { variant: Variant; size: Size }
  /** Previewable states; the first is the resting state. */
  states: Readonly<Record<string, StatePreset>>
}

export const defineMeta = <const Variant extends string, const Size extends string>(
  meta: ComponentMeta<Variant, Size>
) => meta

/** Never settles: keeps an async action (and its pending UI) running. */
export const pendingForever = () => new Promise<never>(() => {})

/** Settles after `ms`: a stand-in async action for previews. */
export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))
