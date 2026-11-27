import { onBeforeUnmount, onMounted, ref, type Ref } from "vue"

/**
 * Below this width the kit treats the screen as a phone: text entry grows
 * to 16px (text-entry.css) and dialogs present as bottom sheets. Keep it
 * in step with the `48rem` media queries in the CSS.
 */
export const compactQuery = "(max-width: 48rem)"

/**
 * Whether a media query matches, kept up to date. False until mounted, so
 * server-rendered HTML and the first client render agree.
 */
export function useMediaQuery(query: string): Ref<boolean> {
  const matches = ref(false)
  let list: MediaQueryList | undefined
  const update = () => {
    matches.value = list?.matches ?? false
  }

  onMounted(() => {
    list = window.matchMedia(query)
    update()
    list.addEventListener("change", update)
  })
  onBeforeUnmount(() => list?.removeEventListener("change", update))

  return matches
}
