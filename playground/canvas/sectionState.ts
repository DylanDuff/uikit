import { computed, inject, type InjectionKey, type Ref } from "vue"

/** The preview state a canvas section has selected for its components. */
export const sectionStateKey: InjectionKey<Readonly<Ref<string>>> = Symbol("section-state")

/** Selected state of the enclosing section, or "default" outside one. */
export function useSectionState(): Readonly<Ref<string>> {
  return inject(
    sectionStateKey,
    computed(() => "default")
  )
}
