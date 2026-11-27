<script setup lang="ts">
import type { PropType } from "vue"
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/vue/dialog"
import type { ListEntry } from "./options"
import UiCommand from "./UiCommand.vue"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"

/*
 * A command palette: UiCommand in UI SDK's Dialog. The trigger is a
 * secondary button showing its shortcut (default ⌘K / Ctrl+K, which opens
 * it from anywhere while mounted). Running a command emits `action` with
 * its value and closes the palette; the dialog handles Escape, outside
 * presses and returning focus. `v-model:open` controls it. `title` names
 * the dialog for screen readers (visually hidden).
 */
const props = defineProps({
  ...themeProps,
  items: { type: Array as PropType<ListEntry[]>, required: true },
  shortcut: { type: String, default: "mod+k" },
  triggerText: { type: String, default: "Search…" },
  title: { type: String, default: "Command palette" },
  placeholder: { type: String, default: undefined },
  emptyText: { type: String, default: undefined },
})

const emit = defineEmits<{ action: [value: string] }>()
const open = defineModel<boolean>("open", { default: false })

function run(value: string) {
  open.value = false
  emit("action", value)
}

const commandProps = () => ({
  items: props.items,
  ...(props.placeholder ? { placeholder: props.placeholder } : {}),
  ...(props.emptyText ? { emptyText: props.emptyText } : {}),
})
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger
      :shortcut="shortcut"
      class="ui-button ui-command-trigger"
      data-variant="secondary"
      data-size="md"
      :data-theme="theme"
    >
      <UiIcon name="search" />
      <span class="ui-command-trigger-text">{{ triggerText }}</span>
      <DialogShortcut class="ui-command-trigger-shortcut" />
    </DialogTrigger>
    <DialogBackdrop class="ui-dialog-backdrop" />
    <DialogContent class="ui-command-dialog" :data-theme="theme">
      <DialogTitle class="ui-command-dialog-title">{{ title }}</DialogTitle>
      <UiCommand v-bind="commandProps()" class="ui-command-in-dialog" @action="run" />
    </DialogContent>
  </Dialog>
</template>
