<script setup lang="ts">
import { computed } from "vue"
import UiIcon from "./UiIcon.vue"

/*
 * A browser window drawn around content, for showing pages in docs and
 * marketing: a toolbar with traffic lights, back / forward / reload and a
 * centred address bar (a lock, the host, the path muted), over the page
 * in the default slot. The chrome is a picture, not controls: it's hidden
 * from assistive tech and nothing in it is interactive. `title` names the
 * figure for screen readers (defaults to the address). It follows the
 * theme through the kit's surfaces.
 */
const props = defineProps({
  /** The address shown, e.g. "https://acme.com/projects". */
  url: { type: String, default: "https://example.com" },
  /** Accessible name for the framed content; defaults to the address. */
  title: { type: String, default: undefined },
  /** Hide back / forward / reload, leaving the lights and the address. */
  minimal: { type: Boolean, default: false },
})

const address = computed(() => {
  try {
    const parsed = new URL(props.url)
    const path = `${parsed.pathname === "/" ? "" : parsed.pathname}${parsed.search}${parsed.hash}`
    return { secure: parsed.protocol === "https:", host: parsed.host, path }
  } catch {
    return { secure: false, host: props.url, path: "" }
  }
})
</script>

<template>
  <figure class="ui-browser" :aria-label="title ?? url">
    <div class="ui-browser-toolbar" aria-hidden="true">
      <span class="ui-browser-controls">
        <span class="ui-browser-lights">
          <span class="ui-browser-light" data-light="close" />
          <span class="ui-browser-light" data-light="minimize" />
          <span class="ui-browser-light" data-light="zoom" />
        </span>
        <span v-if="!minimal" class="ui-browser-nav">
          <UiIcon name="chevron-left" />
          <UiIcon name="chevron-right" />
          <UiIcon name="refresh" />
        </span>
      </span>
      <span class="ui-browser-address">
        <UiIcon v-if="address.secure" name="lock" class="ui-browser-lock" />
        <span class="ui-browser-host">{{ address.host }}</span><span class="ui-browser-path">{{ address.path }}</span>
      </span>
    </div>
    <div class="ui-browser-page">
      <slot />
    </div>
  </figure>
</template>
