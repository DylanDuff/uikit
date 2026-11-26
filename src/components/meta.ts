/*
 * Per-component metadata: the single source of truth for which variants and
 * sizes a component offers. The Vue wrapper types its props from it and the
 * playground canvas renders every combination from it. Each listed value
 * must have a matching [data-variant] / [data-size] rule in the component's
 * CSS (the default needs none).
 */
export interface ComponentMeta<Variant extends string = string, Size extends string = string> {
  /** Matches the `ui-<name>` class and `src/css/components/<name>.css`. */
  name: string
  variants: readonly Variant[]
  sizes: readonly Size[]
  defaults: { variant: Variant; size: Size }
}

export const defineMeta = <const Variant extends string, const Size extends string>(
  meta: ComponentMeta<Variant, Size>
) => meta
