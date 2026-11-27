import { createChange, definePrimitive, elements, selects, type ChangeDetails } from "@ui-sdk/core"
import { scrollParent } from "../components/scroll"

/*
 * Table of contents with scroll spy: links to headings (by id) in a
 * scrolling container, the current one tracked as the reader scrolls.
 * UI SDK has no component for it, so it's a primitive of our own.
 *
 * Parts:
 * - root: the <nav>. Binding it starts the spy.
 * - link: an <a href="#id"> per heading, keyed by `value` (the heading's
 *   id). Pressing it scrolls the container to the heading, smoothly unless
 *   the reader prefers reduced motion, and moves focus there.
 * - indicator: a marker measured onto the current link: the variables
 *   --toc-indicator-{top,left,width,height} hold its box, relative to the
 *   link's offset parent, --toc-indicator-from-* where the marker was when
 *   the value last changed, and --toc-indicator-progress steps 0 → 1 so CSS
 *   can slide from one to the other (see measure()).
 *
 * Which heading is current: the last one whose top has crossed the
 * activation `line` (a fraction of the container's height from its top),
 * or the last heading once the container is scrolled to its end (unless a
 * press chose an earlier heading the end stopped short of). An
 * IntersectionObserver rooted at the container, inset to the band above
 * the line, wakes the spy when a heading crosses it; positions come from
 * bounding rects, so it holds inside transformed (zoomed) frames.
 *
 * The container is `container` when given, else the nearest scrolling
 * ancestor of the first heading (the document's scroller at worst).
 */
type TableOfContentsOptions = {
  /** The element whose scrolling moves the headings. */
  container?: Element | null
  /** Where a heading becomes current: 0 (top) to 1 (bottom). */
  line?: number
  /** The current heading's id, for a controlled value. */
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null, details: ChangeDetails<"scroll" | "press">) => void
}

const defaultLine = 0.2
// A smooth scroll that never reports scrollend still unlocks the spy.
const scrollLockTimeout = 1200

/** Height of a box on screen over its layout height: the zoom it's drawn at. */
function scaleOf(element: Element): number {
  const height = (element as HTMLElement).offsetHeight || element.clientHeight
  return height ? element.getBoundingClientRect().height / height : 1
}

const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches

export const tableOfContents = definePrimitive({
  name: "toc",
  options: { container: "value", line: "number", value: "string", defaultValue: "string", onValueChange: "callback" },
  state: (options: TableOfContentsOptions) => ({ value: options.value ?? options.defaultValue ?? null }),
  sync: (options: TableOfContentsOptions) => (options.value === undefined ? {} : { value: options.value }),
  controlled: ["value"],
  api: (context) => {
    const change = createChange(context)
    let root: HTMLElement | null = null
    let indicator: HTMLElement | null = null
    let scroller: Element | null = null
    let observer: IntersectionObserver | null = null
    let resizer: ResizeObserver | null = null
    const tracked = new Set<HTMLElement>()
    let targets: HTMLElement[] = []
    let frame = 0
    let locked = false
    let unlockTimer: ReturnType<typeof setTimeout> | undefined
    let releaseLock: (() => void) | null = null

    // The heading last pressed, kept current while the scroll rests at the end.
    let pinned: string | null = null

    const atEnd = () => !!scroller && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2
    const isDocument = () => scroller === document.scrollingElement || scroller === document.documentElement
    const eventTarget = () => (isDocument() ? window : scroller)
    const linkElement = (id: string | null) =>
      id ? elements(context, "link").find((link) => link.key === id)?.el ?? null : null

    function findTarget(id: string): HTMLElement | null {
      const { container } = context.options()
      const scope = container ?? root?.getRootNode()
      if (scope instanceof Document || scope instanceof ShadowRoot) {
        return scope.getElementById(id)
      }
      return (scope as Element | undefined)?.querySelector<HTMLElement>(`#${CSS.escape(id)}`) ?? null
    }

    /** The container's visible box on screen. */
    function viewport(): { top: number; height: number } {
      if (isDocument()) {
        return { top: 0, height: window.innerHeight }
      }
      const rect = scroller!.getBoundingClientRect()
      return { top: rect.top, height: rect.height }
    }

    const setValue = (value: string | null, reason: "scroll" | "press", event?: Event) =>
      change("value", value, { reason, event })

    /** The heading the reader is on, from where each heading sits now. */
    function current(): string | null {
      if (!scroller || !targets.length) {
        return null
      }
      if (scroller.scrollTop > 0 && atEnd()) {
        // A pressed heading the end stopped short of stays current.
        return pinned ?? targets[targets.length - 1].id
      }
      const box = viewport()
      const line = box.top + box.height * (context.options().line ?? defaultLine)
      let active = targets[0]
      for (const target of targets) {
        if (target.getBoundingClientRect().top > line + 1) {
          break
        }
        active = target
      }
      return active.id
    }

    function update() {
      frame = 0
      if (!locked) {
        setValue(current(), "scroll")
      }
    }

    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    // IntersectionObserver misses one change: reaching the end with the last
    // headings still below the line. The scroll listener only reads metrics.
    function onScroll() {
      if (atEnd()) {
        schedule()
      } else if (!locked) {
        pinned = null
      }
    }

    function observe() {
      observer?.disconnect()
      eventTarget()?.removeEventListener("scroll", onScroll)
      targets = elements<{ value: string }>(context, "link")
        .map((link) => findTarget(String(link.key)))
        .filter((target): target is HTMLElement => !!target)
      if (!root || !targets.length) {
        scroller = null
        return
      }
      scroller = context.options().container ?? scrollParent(targets[0])
      const line = context.options().line ?? defaultLine
      observer = new IntersectionObserver(schedule, {
        root: isDocument() ? null : scroller,
        rootMargin: `0px 0px -${Math.round((1 - line) * 100)}% 0px`,
      })
      targets.forEach((target) => observer!.observe(target))
      eventTarget()?.addEventListener("scroll", onScroll, { passive: true })
      schedule()
    }

    /** Keeps the current link inside the nav when the nav itself scrolls. */
    function reveal(link: HTMLElement) {
      if (!root || root.scrollHeight <= root.clientHeight) {
        return
      }
      const scale = scaleOf(root)
      const rootRect = root.getBoundingClientRect()
      const linkRect = link.getBoundingClientRect()
      const above = (linkRect.top - rootRect.top) / scale
      const below = (linkRect.bottom - rootRect.bottom) / scale
      if (above < 0) {
        root.scrollTop += above
      } else if (below > 0) {
        root.scrollTop += below
      }
    }

    type Box = { top: number; left: number; width: number; height: number }
    const edges = ["top", "left", "width", "height"] as const
    // The value the indicator last set out for (undefined while hidden).
    let drawn: string | null | undefined

    function write(element: HTMLElement, prefix: string, box: Box) {
      for (const edge of edges) {
        element.style.setProperty(`--toc-indicator-${prefix}${edge}`, `${box[edge]}px`)
      }
    }

    /** Where the indicator is drawn right now, mid-slide included. */
    function drawnBox(element: HTMLElement): Box {
      const parent = (element.offsetParent ?? element.parentElement)!
      const scale = scaleOf(parent)
      const rect = element.getBoundingClientRect()
      const origin = parent.getBoundingClientRect()
      return {
        top: (rect.top - origin.top) / scale,
        left: (rect.left - origin.left) / scale,
        width: rect.width / scale,
        height: rect.height / scale,
      }
    }

    /*
     * The indicator is drawn between two boxes, from → to, by
     * --toc-indicator-progress, which CSS transitions 0 → 1 on the move
     * preset. `to` is the current link, re-measured whenever the layout
     * moves (lists opening and closing), so the slide aims at where the
     * link is now rather than overshooting where it was; `from` is where
     * the indicator was drawn when the value changed, so an interrupted
     * slide carries on from mid-air.
     */
    function measure() {
      if (!indicator) {
        return
      }
      const value = context.store.get().value
      const link = linkElement(value)
      indicator.toggleAttribute("data-hidden", !link)
      if (!link) {
        drawn = undefined
        return
      }
      const box = { top: link.offsetTop, left: link.offsetLeft, width: link.offsetWidth, height: link.offsetHeight }
      if (value !== drawn) {
        // First placement (or after hiding) lands; later changes slide.
        write(indicator, "from-", drawn === undefined ? box : drawnBox(indicator))
        indicator.setAttribute("data-placing", "")
        indicator.style.setProperty("--toc-indicator-progress", "0")
        getComputedStyle(indicator).getPropertyValue("--toc-indicator-progress")
        indicator.removeAttribute("data-placing")
        indicator.style.setProperty("--toc-indicator-progress", "1")
        drawn = value
      }
      write(indicator, "", box)
      reveal(link)
    }

    function unlock() {
      locked = false
      clearTimeout(unlockTimer)
      releaseLock?.()
      releaseLock = null
      schedule()
    }

    let refreshFrame = 0
    context.onDestroy(() => {
      observer?.disconnect()
      resizer?.disconnect()
      eventTarget()?.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(refreshFrame)
      unlock()
    })

    return {
      /** Starts the spy on the bound root; returns the cleanup. */
      start(element: HTMLElement) {
        root = element
        // Each link's box too (see track): one list closing as another opens
        // moves the links without resizing the nav.
        resizer = new ResizeObserver(measure)
        for (const box of [element, ...tracked]) {
          resizer.observe(box)
        }
        const unsubscribe = context.store.subscribe(measure)
        observe()
        return () => {
          unsubscribe()
          resizer?.disconnect()
          observer?.disconnect()
          eventTarget()?.removeEventListener("scroll", onScroll)
          root = null
        }
      },
      /*
       * Watches a link's item (its parent), which grows and shrinks as the
       * list nested in it opens and closes, so the indicator re-aims at the
       * link every frame of that. Returns the cleanup.
       */
      track(element: HTMLElement) {
        tracked.add(element)
        resizer?.observe(element)
        return () => {
          tracked.delete(element)
          resizer?.unobserve(element)
        }
      },
      /** Re-reads the links and their headings (links came or went). */
      refresh() {
        cancelAnimationFrame(refreshFrame)
        refreshFrame = requestAnimationFrame(() => {
          observe()
          measure()
        })
      },
      attachIndicator(element: HTMLElement) {
        indicator = element
        measure()
        return () => {
          indicator = null
        }
      },
      /** Scrolls the container to a heading and makes it current. */
      scrollTo(id: string, event?: Event) {
        const target = findTarget(id)
        if (!target) {
          return
        }
        if (!scroller) {
          observe()
        }
        const view = scroller ?? document.scrollingElement!
        const scale = isDocument() ? 1 : scaleOf(view)
        const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
        const top = view.scrollTop + (target.getBoundingClientRect().top - viewport().top) / scale - margin
        const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth"

        // Hold the spy on the chosen heading until the scroll settles, so the
        // indicator moves once instead of stepping through every heading.
        unlock()
        pinned = id
        setValue(id, "press", event)
        if (Math.abs(top - view.scrollTop) > 1) {
          locked = true
          const settle = eventTarget()!
          settle.addEventListener("scrollend", unlock, { once: true })
          releaseLock = () => settle.removeEventListener("scrollend", unlock)
          unlockTimer = setTimeout(unlock, scrollLockTimeout)
        }
        view.scrollTo({ top, behavior })

        // Move focus too, as following an in-page link would, without a jump.
        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1")
        }
        target.focus({ preventScroll: true })
      },
    }
  },
  slots: (slot) => ({
    root: slot({
      bind: (el, part) => part.api.start(el),
    }),
    link: slot<{ value: string }, { active: boolean }>({
      props: { value: "string" },
      selects: selects({ value: ({ key }) => [key] }),
      state: (state, part) => ({ active: state.value === part.key }),
      attrs: (state, part) => ({
        href: `#${part.key}`,
        "aria-current": state.value === part.key ? "location" : undefined,
        "data-active": state.value === part.key ? "" : undefined,
      }),
      on: {
        click: (event, { api, key }) => {
          event.preventDefault()
          api.scrollTo(String(key), event)
        },
      },
      bind: (el, part) => {
        part.api.refresh()
        const untrack = part.api.track(el.parentElement ?? el)
        return () => {
          untrack()
          part.api.refresh()
        }
      },
    }),
    indicator: slot({
      attrs: () => ({ "aria-hidden": "true" }),
      bind: (el, part) => part.api.attachIndicator(el),
    }),
  }),
})
