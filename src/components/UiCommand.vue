<script setup lang="ts">
import { computed, type PropType } from "vue"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@ui-sdk/vue/command"
import { isSeparatorSegment, toSegments, type ListEntry, type ListSegment } from "./options"
import PopupItemContent from "./PopupItemContent.vue"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"

/*
 * A searchable list of commands: UI SDK's Command, drawn with the shared
 * popup layer (the same items as select, combobox and token suggestions).
 * A search field sits over the list; typing ranks and filters (fuzzy,
 * matched letters marked), arrows move, Enter runs. `items` takes list
 * entries: options with icon, description, keywords and a `shortcut` as
 * keys ("mod+k"), which runs the command while it's mounted and shows as
 * ⌘K or Ctrl+K; plus separators and groups. Inline as is; in a dialog via
 * UiCommandPalette. Other attrs (@action, query, v-model:query, filter,
 * loop, status, controller…) go to Command; @action receives the value.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  items: { type: Array as PropType<ListEntry[]>, required: true },
  placeholder: { type: String, default: "Type a command or search…" },
  /** Names the search field. */
  label: { type: String, default: "Search commands" },
  emptyText: { type: String, default: "No results" },
})

const segments = computed(() => toSegments(props.items))
const parts = { icon: CommandItemIcon, text: CommandItemText, shortcut: CommandShortcut }
</script>

<template>
  <Command auto-highlight v-bind="$attrs" :items="segments" class="ui-popup ui-command" :data-theme="theme">
    <div class="ui-command-search">
      <UiIcon name="search" />
      <CommandInput class="ui-command-input" :placeholder="placeholder" :aria-label="label" />
    </div>
    <CommandEmpty class="ui-popup-empty ui-command-empty">{{ emptyText }}</CommandEmpty>
    <!-- Render from the list's state so it follows the ranked, filtered collection. -->
    <CommandList v-slot="{ state }" class="ui-command-list">
      <template v-for="(segment, index) in state.items as ListSegment[]" :key="index">
        <CommandSeparator v-if="isSeparatorSegment(segment)" class="ui-popup-separator" />
        <CommandGroup v-else class="ui-popup-group">
          <CommandGroupLabel v-if="segment.label" class="ui-popup-group-label">{{ segment.label }}</CommandGroupLabel>
          <CommandItem
            v-for="option in segment.items"
            :key="option.value"
            :value="option.value"
            :label="option.label"
            :keywords="option.keywords"
            :disabled="option.disabled"
            :shortcut="option.shortcut"
            class="ui-popup-item"
          >
            <PopupItemContent :option="option" :parts="parts" labelled-text />
          </CommandItem>
        </CommandGroup>
      </template>
    </CommandList>
  </Command>
</template>
