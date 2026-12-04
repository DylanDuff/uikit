<script setup lang="ts">
import type { PropType } from "vue"
import type { MenuToggleVariant } from "./menu-toggle.meta"
import "../css/layers.css"
import "../css/components/icon.css"
import "../css/components/menu-toggle.css"

/*
 * The menu toggle's drawing: three lines (Solar's menu icon) that
 * menu-toggle.css animates into a close mark or an arrow while the button
 * holding it has [aria-expanded="true"]. The button carries the hooks:
 * `.ui-menu-toggle` plus `data-animation` (= `variant` here, which adds
 * the draw animation's cross). Used by UiMenuToggle and by any trigger
 * that opens a menu (UiOffCanvas), so every hamburger is the same one.
 */
defineProps({
  variant: { type: String as PropType<MenuToggleVariant>, required: true },
})
</script>

<template>
  <svg class="ui-icon ui-menu-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <g class="ui-menu-toggle-lines" stroke-linecap="round">
      <path class="ui-menu-toggle-line" data-line="top" d="M4 7H20" pathLength="1" />
      <path class="ui-menu-toggle-line" data-line="middle" d="M4 12H20" pathLength="1" />
      <path class="ui-menu-toggle-line" data-line="bottom" d="M4 17H20" pathLength="1" />
      <!-- Only the draw animation shows these: the close mark it draws in. -->
      <template v-if="variant === 'draw'">
        <path class="ui-menu-toggle-cross" d="M5 5L19 19" pathLength="1" />
        <path class="ui-menu-toggle-cross" d="M19 5L5 19" pathLength="1" />
      </template>
    </g>
  </svg>
</template>
