import { onBeforeUnmount, ref, watch, type Ref, type WatchSource } from "vue"

/**
 * Whether an element's text is cut off (an ellipsis is showing), kept up
 * to date as it resizes. Pass `content` (e.g. the label) to re-measure when
 * the text changes inside a box already at its max width, which fires no
 * resize. The element may be swapped (a remount): it's re-observed.
 */
export function useTruncated(target: Ref<HTMLElement | undefined>, content?: WatchSource): Ref<boolean> {
  const truncated = ref(false)
  let observer: ResizeObserver | undefined
  const measure = () => {
    const element = target.value
    truncated.value = !!element && element.scrollWidth > element.clientWidth
  }

  watch(
    target,
    (element, previous) => {
      if (previous) {
        observer?.unobserve(previous)
      }
      if (element) {
        observer ??= new ResizeObserver(measure)
        observer.observe(element)
      }
      measure()
    },
    { flush: "post" }
  )
  if (content) {
    watch(content, measure, { flush: "post" })
  }
  onBeforeUnmount(() => observer?.disconnect())

  return truncated
}
