<script setup lang="ts">
import type { Component } from "vue"
import type { NormalizedOption } from "./options"
import UiIcon from "./UiIcon.vue"

/*
 * The inside of a popup list item, shared by every list (select, combobox,
 * listbox, menus): icon → label → shortcut → selected check. `parts` are
 * the list's own UI SDK parts (e.g. SelectItemIcon, SelectItemText,
 * SelectItemIndicator) so state and ARIA stay wired; `text` may be a plain
 * tag when the list has no text part. The default slot overrides the label
 * (e.g. to mark matched search text).
 */
defineProps<{
  option: NormalizedOption
  parts: { icon: Component; text: Component | string; indicator: Component }
}>()
</script>

<template>
  <component :is="parts.icon" v-if="option.icon" class="ui-popup-item-icon"><UiIcon :name="option.icon" /></component>
  <component :is="parts.text" class="ui-popup-item-text"><slot>{{ option.label }}</slot></component>
  <kbd v-if="option.shortcut" class="ui-popup-item-shortcut">{{ option.shortcut }}</kbd>
  <component :is="parts.indicator" class="ui-popup-item-indicator"><UiIcon name="check" /></component>
</template>
