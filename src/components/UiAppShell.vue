<script setup lang="ts">
import type { PropType } from "vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/app-shell.css"
import "../css/components/scrollbar.css"

/*
 * An app layout: a sidebar beside the page, which has an optional header
 * bar over content that scrolls on its own. Put a UiSidebar (or anything)
 * in #sidebar, a title and actions in #header, the page in the default
 * slot.
 * - sidebar: the sidebar sits flush at the edge with its rule, the page
 *   fills the rest.
 * - inset: the page is a rounded card on the sidebar's muted backdrop, and
 *   a flush sidebar drops its rule and background to sit on it.
 * Size it from outside (100dvh for a full app, or a frame). `framed`
 * gives it a border and corners concentric with the inset card (nested
 * radius: outer = inner + gap).
 */
defineProps({
  ...themeProps,
  variant: { type: String as PropType<"sidebar" | "inset">, default: "sidebar" },
  /** A border and rounded corners of its own (previews, embeds), concentric with the inset card. */
  framed: { type: Boolean, default: false },
})
</script>

<template>
  <div class="ui-app-shell" :data-variant="variant" :data-framed="framed || undefined" :data-theme="theme">
    <slot name="sidebar" />
    <div class="ui-app-shell-main">
      <header v-if="$slots.header" class="ui-app-shell-header">
        <slot name="header" />
      </header>
      <main class="ui-app-shell-content ui-scrollbar">
        <slot />
      </main>
    </div>
  </div>
</template>
