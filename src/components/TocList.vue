<script setup lang="ts">
import type { PropType } from "vue"
import { TocLink, type TocItem } from "./table-of-contents"

/*
 * One level of UiTableOfContents: an ordered list of links, each nesting
 * its own entries' list. `depth` (1 at the top) goes to --ui-toc-depth so
 * the CSS can indent each level.
 */
defineProps({
  items: { type: Array as PropType<TocItem[]>, required: true },
  depth: { type: Number, default: 1 },
})
</script>

<template>
  <ol class="ui-toc-list" :style="{ '--ui-toc-depth': depth }">
    <li v-for="item in items" :key="item.id" class="ui-toc-item">
      <TocLink :value="item.id" class="ui-toc-link">{{ item.label }}</TocLink>
      <TocList v-if="item.items?.length" :items="item.items" :depth="depth + 1" />
    </li>
  </ol>
</template>
