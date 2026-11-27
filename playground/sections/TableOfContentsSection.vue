<script setup lang="ts">
import { ref, useTemplateRef, type ComponentPublicInstance } from "vue"
import UiBrowserFrame from "@uikit/components/UiBrowserFrame.vue"
import UiTableOfContents from "@uikit/components/UiTableOfContents.vue"
import type { TableOfContentsSize, TableOfContentsVariant } from "@uikit/components/table-of-contents.meta"
import { useSectionControl } from "../canvas/sectionState"
import SampleArticle from "./SampleArticle.vue"

/*
 * A docs page in a browser frame: the prose sample article (UiProse)
 * scrolling inside the frame, with a sticky UiTableOfContents read from
 * its h2/h3 headings.
 * The spy watches the frame's scroller (not the window); scroll the page
 * or press an entry. Pickers set the variant, size, how many levels show,
 * and whether sub-entries show only for the section being read.
 */
const variant = useSectionControl("variant", "rail")
const size = useSectionControl("size", "md")
const depth = useSectionControl("depth", "all levels")
const subItems = useSectionControl("sub-items", "always shown")

const page = ref<HTMLElement | null>(null)
const article = useTemplateRef<ComponentPublicInstance>("article")
</script>

<template>
  <UiBrowserFrame url="https://docs.acme.com/guides/tokens" title="Acme docs: design tokens" class="toc-demo canvas-scroll">
    <div ref="page" class="toc-demo-page ui-scrollbar">
      <SampleArticle ref="article" size="sm" class="toc-demo-article" />
      <aside class="toc-demo-aside">
        <UiTableOfContents
          :content="article?.$el"
          :container="page"
          :variant="variant as TableOfContentsVariant"
          :size="size as TableOfContentsSize"
          :depth="depth === 'top level' ? 1 : Infinity"
          :collapse="subItems === 'active section'"
        />
      </aside>
    </div>
  </UiBrowserFrame>
</template>
