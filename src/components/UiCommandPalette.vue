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
import { useShortcut } from "@ui-sdk/vue/shortcuts"
import type { ListEntry } from "./options"
import UiCommand from "./UiCommand.vue"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/button.css"
import "../css/components/command.css"
import "../css/components/dialog.css"

/*
 * A command palette: UiCommand in UI SDK's Dialog. The trigger is a
 * secondary button showing its shortcut (default ⌘K / Ctrl+K, which opens
 * it from anywhere while mounted). Running a command emits `action` with
 * its value and closes the palette; the dialog handles Escape, outside
 * presses and returning focus. `v-model:open` controls it. `title` names
 * the dialog for screen readers (visually hidden). `emptyItems` and the
 * `#preview` slot pass to UiCommand (recent commands; a pane showing the
 * highlighted one, which widens the palette). `:trigger="false"` drops
 * the button: the shortcut alone opens it (or `v-model:open`), e.g. for an
 * app-wide search that has no place on screen.
 */
const props = defineProps({
  ...themeProps,
  items: { type: Array as PropType<ListEntry[]>, required: true },
  emptyItems: { type: Array as PropType<ListEntry[]>, default: undefined },
  trigger: { type: Boolean, default: true },
  shortcut: { type: String, default: "mod+k" },
  triggerText: { type: String, default: "Search…" },
  title: { type: String, default: "Command palette" },
  placeholder: { type: String, default: undefined },
  emptyText: { type: String, default: undefined },
})

const emit = defineEmits<{ action: [value: string] }>()
const open = defineModel<boolean>("open", { default: false })

// The trigger carries the shortcut; without one, register it here.
useShortcut(
  () => (props.trigger ? null : props.shortcut),
  () => (open.value = true)
)

function run(value: string) {
  open.value = false
  emit("action", value)
}

const commandProps = () => ({
  items: props.items,
  emptyItems: props.emptyItems,
  ...(props.placeholder ? { placeholder: props.placeholder } : {}),
  ...(props.emptyText ? { emptyText: props.emptyText } : {}),
})
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger
      v-if="trigger"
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
      <UiCommand v-bind="commandProps()" class="ui-command-in-dialog" @action="run">
        <template v-if="$slots.preview" #preview="preview">
          <slot name="preview" v-bind="preview" />
        </template>
      </UiCommand>
    </DialogContent>
  </Dialog>
</template>
