import { ref, watchEffect } from "vue"
import tokens from "@uikit/tokens/tokens.json"

/*
 * Which palette scale the --ui-accent-* aliases reference. One shared ref,
 * so the inkwell toolbar and the Colour section's "Accent From" select
 * stay in sync. Blue matches primitives.css, so it needs no overrides.
 */
const { palette } = tokens

export const accentHues = Object.keys(palette.hues)
export const defaultAccentHue = "blue"
export const accentHue = ref(defaultAccentHue)

/** The --ui-accent-{stop} declarations that point the ramp at `hue`. */
export function accentDeclarations(hue: string): Record<string, string> {
  return Object.fromEntries(palette.stops.map((stop) => [`--ui-accent-${stop}`, `var(--ui-${hue}-${stop})`]))
}

watchEffect(() => {
  const style = document.documentElement.style
  for (const [name, value] of Object.entries(accentDeclarations(accentHue.value))) {
    if (accentHue.value === defaultAccentHue) {
      style.removeProperty(name)
    } else {
      style.setProperty(name, value)
    }
  }
})
