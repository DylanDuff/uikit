import { defineMeta } from "./meta"

/*
 * Menu toggle animations (three lines turning into a close mark or an
 * arrow, all within one SVG) and sizes. The button's look is separate:
 * `buttonVariant`, any button variant (ghost by default).
 */
export const menuToggleMeta = defineMeta({
  name: "menu-toggle",
  label: "Menu",
  variants: ["squeeze", "spin", "rotate", "arrow", "draw"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "squeeze", size: "md" },
  states: {
    closed: {},
    open: { props: { defaultExpanded: true } },
    secondary: { props: { buttonVariant: "secondary" } },
    disabled: { props: { disabled: true } },
  },
})

export type MenuToggleVariant = (typeof menuToggleMeta.variants)[number]
export type MenuToggleSize = (typeof menuToggleMeta.sizes)[number]
