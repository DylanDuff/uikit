<script setup lang="ts">
import { ref } from "vue"
import type { Editor } from "@tiptap/core"
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@ui-sdk/vue/toolbar"
import { historyTools, markTools, runTool, wrapTools } from "./editor"
import type { EditorSize } from "./editor.meta"
import EditorBlockMenu from "./EditorBlockMenu.vue"
import EditorLinkPopover from "./EditorLinkPopover.vue"
import EditorToolGroup from "./EditorToolGroup.vue"
import UiIcon from "./UiIcon.vue"
import UiTooltip from "./UiTooltip.vue"
import type { Theme } from "./theme"
import "../css/layers.css"
import "../css/components/editor.css"

/*
 * UiEditor's formatting bar: UI SDK's Toolbar (one tab stop, arrow keys
 * between items) holding the block menu, the mark toggles, the link
 * editor, the list and quote toggles and, at the end, undo and redo.
 * Every control reads its state from the editor and gives focus back to
 * the text when it runs. `disabled` keeps the bar reachable but inert.
 */
defineProps<{ editor: Editor; size: EditorSize; disabled?: boolean; theme?: Theme }>()

const link = ref<InstanceType<typeof EditorLinkPopover>>()

defineExpose({ openLink: () => link.value?.open() ?? false })
</script>

<template>
  <Toolbar class="ui-editor-toolbar" aria-label="Formatting" :disabled="disabled">
    <EditorBlockMenu :editor="editor" :size="size" :theme="theme" />
    <ToolbarSeparator class="ui-editor-separator" />
    <EditorToolGroup :editor="editor" :tools="markTools" label="Text style" multiple />
    <EditorLinkPopover ref="link" :editor="editor" :size="size" :theme="theme" />
    <ToolbarSeparator class="ui-editor-separator" />
    <EditorToolGroup :editor="editor" :tools="wrapTools" label="Lists and quote" />
    <div class="ui-editor-history">
      <UiTooltip v-for="tool in historyTools" :key="tool.value" :content="tool.label" :shortcut="tool.shortcut" type="label">
        <ToolbarButton
          class="ui-editor-tool"
          :disabled="!tool.can?.(editor)"
          @click="runTool(editor, tool)"
        >
          <UiIcon :name="tool.icon" />
        </ToolbarButton>
      </UiTooltip>
    </div>
  </Toolbar>
</template>
