import type { PropType } from "vue"

/*
 * Themes ("appearances"): which token set a subtree uses. Light is the
 * default, dark and glass are opt-in. [data-theme] on any element pins its
 * subtree to one (semantic.css); every component's `theme` prop sets it
 * on the component's root, so a component can load a different token set
 * from the rest of the interface (a dark sidebar on a light page, a glass
 * popover over a photo). Left out, a component follows its surroundings.
 * Parts a component renders outside its own subtree (a teleported
 * drawer) carry the attribute too.
 */
export const themes = ["light", "dark", "glass"] as const
export type Theme = (typeof themes)[number]

/** The `theme` prop shared by every component. */
export const themeProps = {
  /** Pin this component to a theme's tokens whatever its surroundings'. */
  theme: { type: String as PropType<Theme>, default: undefined },
}
