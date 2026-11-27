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

const isDocumentScroller = (scroller: Element) =>
  scroller === document.scrollingElement || scroller === document.documentElement

/** Height of a box on screen over its layout height: the zoom it's drawn at. */
export function scaleOf(element: Element): number {
  const height = (element as HTMLElement).offsetHeight || element.clientHeight
  return height ? element.getBoundingClientRect().height / height : 1
}

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * The scrollTop that brings `target`'s top to the top of `scroller`, less
 * the target's scroll-margin-top. Measured from bounding rects and divided
 * by the scroller's zoom, so it holds inside transformed (zoomed) frames.
 */
export function scrollTopFor(scroller: Element, target: Element): number {
  const isDocument = isDocumentScroller(scroller)
  const scale = isDocument ? 1 : scaleOf(scroller)
  const viewportTop = isDocument ? 0 : scroller.getBoundingClientRect().top
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  return scroller.scrollTop + (target.getBoundingClientRect().top - viewportTop) / scale - margin
}

/**
 * Follows an in-page link inside its own scroller: scrolls only that
 * scroller (smoothly unless reduced motion is preferred) and moves focus
 * to the target without a jump. Unlike a native jump it leaves outer
 * scrollers and the URL alone. Returns whether the scroller moves.
 */
export function scrollToTarget(scroller: Element, target: HTMLElement): boolean {
  const top = scrollTopFor(scroller, target)
  const moves = Math.abs(top - scroller.scrollTop) > 1
  scroller.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" })
  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1")
  }
  target.focus({ preventScroll: true })
  return moves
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
