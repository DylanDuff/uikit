<script setup lang="ts">
import type { PropType } from "vue"
import { TocLink, tocContains, type TocItem } from "./table-of-contents"
import "../css/layers.css"
import "../css/components/toc.css"

/*
 * One level of UiTableOfContents: an ordered list of links, each nesting
 * its own entries' list. `depth` (1 at the top) goes to --ui-toc-depth so
 * the CSS can indent each level. Levels deeper than `maxDepth` aren't
 * rendered. With `collapse`, an entry's sub-list is open only while the
 * current heading (`active`) is that entry or inside it; closed lists stay
 * rendered (so they animate, and the spy still tracks their headings) but
 * are inert, out of the tab order and the accessibility tree.
 */
const props = defineProps({
  items: { type: Array as PropType<TocItem[]>, required: true },
  depth: { type: Number, default: 1 },
  maxDepth: { type: Number, default: Infinity },
  collapse: { type: Boolean, default: false },
  active: { type: String as PropType<string | null>, default: null },
})

const isOpen = (item: TocItem) => !props.collapse || tocContains(item, props.active)
</script>

<template>
  <ol class="ui-toc-list" :style="{ '--ui-toc-depth': depth }">
    <li v-for="item in items" :key="item.id" class="ui-toc-item">
      <TocLink :value="item.id" class="ui-toc-link">{{ item.label }}</TocLink>
      <div
        v-if="item.items?.length && depth < maxDepth"
        class="ui-toc-group"
        :data-collapsed="isOpen(item) ? undefined : ''"
        :inert="!isOpen(item)"
      >
        <TocList
          :items="item.items"
          :depth="depth + 1"
          :max-depth="maxDepth"
          :collapse="collapse"
          :active="active"
        />
      </div>
    </li>
  </ol>
</template>
