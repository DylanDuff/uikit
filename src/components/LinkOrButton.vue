<script setup lang="ts">
/*
 * A navigation target: an <a> when it has `href`, otherwise a button.
 * `current` marks the page (aria-current="page"); `disabled` sets
 * aria-disabled so it stays focusable. Used by the sidebar, site header
 * and off-canvas menu; attrs and listeners fall through.
 */
defineProps<{ href?: string; current?: boolean; disabled?: boolean }>()
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : 'button'"
    :aria-current="current ? 'page' : undefined"
    :aria-disabled="disabled || undefined"
  >
    <slot />
  </component>
</template>
