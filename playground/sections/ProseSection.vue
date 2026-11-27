<script setup lang="ts">
import type { ProseSize } from "@uikit/components/prose.meta"
import { useSectionControl } from "../canvas/sectionState"
import SampleArticle from "./SampleArticle.vue"

/*
 * The prose layer on a full sample document (SampleArticle), at the size
 * and in the typeface picked in the section header. Hover a heading for
 * its anchor; in-page links and footnotes move focus to their target.
 */
const size = useSectionControl("size", "md")
const font = useSectionControl("font", "sans")
</script>

<template>
  <div class="prose-sample" :class="`ui-font-${font}`">
    <SampleArticle :size="size as ProseSize" />
  </div>
</template>
