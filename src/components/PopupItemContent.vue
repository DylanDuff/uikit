<script setup lang="ts">
import type { Component } from "vue"
import type { NormalizedOption } from "./options"
import UiIcon from "./UiIcon.vue"
import "../css/layers.css"
import "../css/components/popup.css"

/*
 * The inside of a popup list item, shared by every list (select, combobox,
 * listbox, token suggestions, commands): icon → label → description →
 * shortcut → selected check. `parts` are the list's own UI SDK parts (e.g.
 * SelectItemIcon, SelectItemText, SelectItemIndicator) so state and ARIA
 * stay wired; `text` may be a plain tag when the list has no text part.
 * `shortcut` (e.g. CommandShortcut) shows the item's own keys for the
 * platform; without it the option's shortcut text shows in a <kbd>.
 * `indicator` is left out by lists without a selection. The default slot
 * overrides the label (e.g. to mark matched search text). With
 * `labelledText`, the text part gets no content and writes the label
 * itself (CommandItemText does, with matched letters in <mark>).
 */
defineProps<{
  option: NormalizedOption
  parts: { icon: Component; text: Component | string; indicator?: Component; shortcut?: Component }
  labelledText?: boolean
}>()
</script>

<template>
  <component :is="parts.icon" v-if="option.icon" class="ui-popup-item-icon"><UiIcon :name="option.icon" /></component>
  <component :is="parts.text" v-if="labelledText" class="ui-popup-item-text" />
  <component :is="parts.text" v-else class="ui-popup-item-text"><slot>{{ option.label }}</slot></component>
  <span v-if="option.description" class="ui-popup-item-description">{{ option.description }}</span>
  <template v-if="option.shortcut">
    <component :is="parts.shortcut" v-if="parts.shortcut" class="ui-popup-item-shortcut" />
    <kbd v-else class="ui-popup-item-shortcut">{{ option.shortcut }}</kbd>
  </template>
  <component :is="parts.indicator" v-if="parts.indicator" class="ui-popup-item-indicator"><UiIcon name="check" /></component>
</template>
