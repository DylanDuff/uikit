<script setup lang="ts">
import type { PropType } from "vue"
import UiIcon from "./UiIcon.vue"
import "../css/layers.css"
import "../css/components/prose.css"

/*
 * A prose heading that links to itself: <h{level} id> with a trailing
 * .ui-prose-anchor shown on hover or focus (always on touch screens).
 * The anchor holds only an icon, so the heading's text (what
 * UiTableOfContents lists) stays the heading's own. `anchor: false`
 * renders the bare heading.
 *
 * Inside UiProse, pressing it scrolls only the article's own scroller
 * (see UiProse); elsewhere it's an ordinary in-page link.
 */
const props = defineProps({
  level: { type: Number as PropType<1 | 2 | 3 | 4 | 5 | 6>, default: 2 },
  id: { type: String, required: true },
  anchor: { type: Boolean, default: true },
  /** The anchor's accessible name. */
  anchorLabel: { type: String, default: "Link to this section" },
})
</script>

<template>
  <component :is="`h${props.level}`" :id="id">
    <slot />
    <a v-if="anchor" class="ui-prose-anchor" :href="`#${id}`" :aria-label="anchorLabel">
      <UiIcon name="link" />
    </a>
  </component>
</template>
