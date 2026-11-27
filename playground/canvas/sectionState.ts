import { computed, inject, type InjectionKey } from "vue"

/** Named dropdown controls a section offers, e.g. { state: [...] } or { weight: [...], font: [...] }. */
export type SectionControls = Readonly<Record<string, readonly string[]>>

/** Current value of each of a section's controls. */
export const sectionControlsKey: InjectionKey<Readonly<Record<string, string>>> = Symbol("section-controls")

/** Each control at its first option: how a section starts out. */
export const defaultControlValues = (controls: SectionControls = {}): Record<string, string> =>
  Object.fromEntries(Object.entries(controls).map(([name, options]) => [name, options[0]]))

/**
 * Current value of one of the enclosing section's controls (reactive).
 * Falls back to `fallback` outside a section or when the control is absent.
 */
export function useSectionControl(name: string, fallback = "default") {
  const values = inject(sectionControlsKey, {})
  return computed(() => values[name] ?? fallback)
}

/** The component preview state picked in the section header. */
export const useSectionState = () => useSectionControl("state")
