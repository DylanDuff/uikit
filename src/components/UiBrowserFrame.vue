<script setup lang="ts">
import { computed } from "vue"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/browser.css"
import "../css/components/scrollbar.css"

/*
 * A browser window drawn around content, for showing pages in docs and
 * marketing: a toolbar with traffic lights, back / forward in a capsule, a
 * centred address capsule (list icon, the host, reload) and a capsule of
 * share / new tab / tabs, over the page in the default slot. The chrome is
 * a picture, not controls: it's hidden from assistive tech and nothing in
 * it is interactive. `title` names the figure for screen readers (defaults
 * to the address). It follows the theme through the kit's surfaces.
 */
const props = defineProps({
  ...themeProps,
  /** The address; the bar shows its host, e.g. "https://app.acme.com/projects" → app.acme.com. */
  url: { type: String, default: "https://example.com" },
  /** Accessible name for the framed content; defaults to the address. */
  title: { type: String, default: undefined },
  /** Only the traffic lights and the address. */
  minimal: { type: Boolean, default: false },
})

const host = computed(() => {
  try {
    return new URL(props.url).host
  } catch {
    return props.url
  }
})
</script>

<template>
  <figure class="ui-browser" :aria-label="title ?? url" :data-minimal="minimal || undefined" :data-theme="theme">
    <div class="ui-browser-toolbar" aria-hidden="true">
      <span class="ui-browser-start">
        <span class="ui-browser-lights">
          <span class="ui-browser-light" data-light="close" />
          <span class="ui-browser-light" data-light="minimize" />
          <span class="ui-browser-light" data-light="zoom" />
        </span>
        <span v-if="!minimal" class="ui-browser-capsule ui-browser-nav">
          <UiIcon name="chevron-left" />
          <span class="ui-browser-divider" />
          <UiIcon name="chevron-right" class="ui-browser-dim" />
        </span>
      </span>
      <span class="ui-browser-capsule ui-browser-address">
        <UiIcon name="list" class="ui-browser-dim" />
        <span class="ui-browser-host">{{ host }}</span>
        <UiIcon name="refresh" class="ui-browser-dim" />
      </span>
      <span class="ui-browser-end">
        <span v-if="!minimal" class="ui-browser-capsule ui-browser-actions">
          <UiIcon name="share" />
          <UiIcon name="plus" />
          <UiIcon name="copy" />
        </span>
      </span>
    </div>
    <div class="ui-browser-page ui-scrollbar">
      <slot />
    </div>
  </figure>
</template>
