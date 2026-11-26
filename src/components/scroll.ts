import { onBeforeUnmount, onMounted, ref, watch, type Ref } from "vue"

/** The nearest ancestor that scrolls vertically, or the document's scroller. */
export function scrollParent(element: Element): Element {
  for (let node = element.parentElement; node; node = node.parentElement) {
    if (/auto|scroll|overlay/.test(getComputedStyle(node).overflowY)) {
      return node
    }
  }
  return document.scrollingElement ?? document.documentElement
}

/*
 * Tracks a sticky bar against the content scrolling under it:
 * - `scrolled`: its scroller has moved off the top.
 * - `passed`: `target()` has scrolled up under the bar (its bottom edge is
 *   at or above the bar's), e.g. a hero CTA the bar should take over.
 * It compares bounding rects, so it holds inside scaled frames too. Updates
 * at most once a frame, on the scroller's scroll and on resize.
 */
export function useScrollPast(bar: Ref<HTMLElement | null>, target: () => HTMLElement | null | undefined) {
  const scrolled = ref(false)
  const passed = ref(false)
  let scroller: Element | null = null
  let frame = 0

  function update() {
    frame = 0
    if (!bar.value || !scroller) {
      return
    }
    scrolled.value = scroller.scrollTop > 0
    const element = target()
    passed.value = !!element && element.getBoundingClientRect().bottom <= bar.value.getBoundingClientRect().bottom
  }

  function schedule() {
    frame ||= requestAnimationFrame(update)
  }

  // The document's scroller reports its scroll on window.
  const eventTarget = () => (scroller === document.scrollingElement ? window : scroller)

  onMounted(() => {
    scroller = scrollParent(bar.value!)
    eventTarget()?.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    update()
  })

  onBeforeUnmount(() => {
    eventTarget()?.removeEventListener("scroll", schedule)
    window.removeEventListener("resize", schedule)
    cancelAnimationFrame(frame)
  })

  watch(target, schedule, { flush: "post" })

  return { scrolled, passed }
}
