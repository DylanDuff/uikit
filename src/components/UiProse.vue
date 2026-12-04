<script setup lang="ts">
import type { PropType } from "vue"
import { iconImage } from "./icons"
import { scrollParent, scrollToTarget } from "./scroll"
import { proseMeta, type ProseSize } from "./prose.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/scrollbar.css"
import "../css/components/prose.css"
import "../css/components/link.css"
import "../css/components/code.css"
import "../css/components/table.css"

/*
 * Long-form rich text: articles, docs pages, release notes, rendered
 * Markdown. A plain element (`as`, default div) with the .ui-prose class
 * (prose.css); write ordinary HTML inside, or pass rendered Markdown with
 * v-html. Kit components inside keep their own look and join the
 * vertical rhythm. The bare class works without this wrapper; the wrapper
 * adds the theme prop and the registry's icons (the <details> chevron and
 * the task-list tick), which CSS alone can't draw.
 *
 * In-page links (heading anchors, footnotes, "see below") whose target is
 * inside the prose scroll only its own scroller, smoothly unless reduced
 * motion is preferred, and focus the target: a native jump would also
 * scroll outer frames and rewrite the URL. Modified clicks stay native.
 */
const props = defineProps({
  ...themeProps,
  size: { type: String as PropType<ProseSize>, default: proseMeta.defaults.size },
  /** The element to render, e.g. "article" for a standalone document. */
  as: { type: String, default: "div" },
})

function followInPageLink(event: MouseEvent) {
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
  const root = event.currentTarget as HTMLElement
  if (
    !link ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return
  }
  const id = decodeURIComponent(link.hash.slice(1))
  const target = id ? root.querySelector<HTMLElement>(`#${CSS.escape(id)}`) : null
  if (target) {
    event.preventDefault()
    scrollToTarget(scrollParent(target), target)
  }
}

// Generated boxes can't hold an <svg>: icons reach CSS as images.
const icons = { "--ui-prose-chevron": iconImage("chevron-down"), "--ui-prose-check": iconImage("check", 2.5) }
</script>

<template>
  <component
    :is="props.as"
    :data-theme="theme"
    class="ui-prose"
    :data-size="size"
    :style="icons"
    @click="followInPageLink"
  >
    <slot />
  </component>
</template>
