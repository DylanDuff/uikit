<script setup lang="ts">
import { computed, onBeforeUnmount, ref, shallowRef, useAttrs, useId, watch, type PropType } from "vue"
import { TocIndicator, TocRoot, itemsFromHeadings, type TocItem } from "./table-of-contents"
import { tableOfContentsMeta, type TableOfContentsSize, type TableOfContentsVariant } from "./table-of-contents.meta"
import TocList from "./TocList.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/toc.css"
import "../css/components/scrollbar.css"

/*
 * "On this page" navigation with scroll spy (the table-of-contents
 * primitive in src/behaviours). Entries come from `items`, or from the
 * headings matching `headings` inside `content` (an element or a
 * selector), re-read when that content changes. The current entry follows
 * the reader through the scrolling `container` (default: the headings'
 * nearest scrolling ancestor) and is marked by a sliding indicator; a link
 * scrolls there, smoothly unless reduced motion is preferred.
 *
 * `depth` limits how many levels show (1: top level only). `collapse`
 * shows an entry's sub-entries only while the reader is in its section,
 * opening and closing them on the `expand` motion preset.
 *
 * `title` labels the nav (pass "" to hide it; it's then named "Table of
 * contents"). `line` sets where a heading becomes current, as a fraction
 * of the container's height. Other attrs (v-model:value, defaultValue,
 * @value-change) go to the nav root.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<TableOfContentsVariant>, default: tableOfContentsMeta.defaults.variant },
  size: { type: String as PropType<TableOfContentsSize>, default: tableOfContentsMeta.defaults.size },
  items: { type: Array as PropType<TocItem[]>, default: undefined },
  content: { type: [String, Object] as PropType<string | HTMLElement | null>, default: undefined },
  headings: { type: String, default: "h2, h3" },
  container: { type: Object as PropType<HTMLElement | null>, default: undefined },
  line: { type: Number, default: undefined },
  title: { type: String, default: tableOfContentsMeta.label },
  /** How many levels to show: 1 is top-level entries only. */
  depth: { type: Number, default: Infinity },
  /** Show an entry's sub-entries only while the reader is in its section. */
  collapse: { type: Boolean, default: false },
})

const attrs = useAttrs()
const titleId = useId()
// The current heading, for collapsing: the controlled value, else the last change.
const changed = ref<string | null>(null)
const active = computed(() => (attrs.value as string | null | undefined) ?? changed.value)
const generated = shallowRef<TocItem[]>([])
let observer: MutationObserver | null = null

function read(element: HTMLElement) {
  generated.value = itemsFromHeadings(element, props.headings)
}

watch(
  () => [props.content, props.headings] as const,
  ([content]) => {
    observer?.disconnect()
    observer = null
    const element = typeof content === "string" ? document.querySelector<HTMLElement>(content) : content
    if (!element) {
      generated.value = []
      return
    }
    read(element)
    observer = new MutationObserver(() => read(element))
    observer.observe(element, { childList: true, subtree: true, characterData: true })
  },
  { immediate: true, flush: "post" }
)

const entries = computed(() => props.items ?? generated.value)

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <TocRoot
    v-bind="$attrs"
    class="ui-toc ui-scrollbar"
    :data-theme="theme"
    :data-variant="variant"
    :data-size="size"
    :container="container"
    :line="line"
    :aria-labelledby="title ? titleId : undefined"
    :aria-label="title ? undefined : 'Table of contents'"
    @value-change="(value: string | null) => (changed = value)"
  >
    <p v-if="title" :id="titleId" class="ui-toc-title">{{ title }}</p>
    <div class="ui-toc-body">
      <TocList :items="entries" :max-depth="depth" :collapse="collapse" :active="active" />
      <TocIndicator class="ui-toc-indicator" />
    </div>
  </TocRoot>
</template>
