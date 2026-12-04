<script setup lang="ts">
import { computed } from "vue"
import type { Editor } from "@tiptap/core"
import { Toggle, ToggleGroup } from "@ui-sdk/vue/toggle"
import { activeValues, runTool, type EditorTool } from "./editor"
import UiIcon from "./UiIcon.vue"
import UiTooltip from "./UiTooltip.vue"
import "../css/layers.css"
import "../css/components/editor.css"

/*
 * A set of editor tools as UI SDK's ToggleGroup, inside the editor's
 * Toolbar (it joins the toolbar's arrow keys). The pressed toggles always
 * mirror the editor's selection: a press runs the tool that changed and
 * the editor's new state, not the toggle, decides what shows pressed.
 * `multiple` for marks (several at once); without it, one wrapper at a
 * time, where pressing the pressed one unwraps.
 */
const props = defineProps<{ editor: Editor; tools: EditorTool[]; label: string; multiple?: boolean }>()

const value = computed(() => activeValues(props.editor, props.tools))

function press(next: string[]) {
  const changed = props.tools.find((tool) => next.includes(tool.value) !== value.value.includes(tool.value))
  if (changed) {
    runTool(props.editor, changed)
  }
}
</script>

<template>
  <ToggleGroup :value="value" :multiple="multiple" :aria-label="label" class="ui-editor-group" @value-change="press">
    <UiTooltip v-for="tool in tools" :key="tool.value" :content="tool.label" :shortcut="tool.shortcut" type="label">
      <Toggle :value="tool.value" class="ui-editor-tool">
        <UiIcon :name="tool.icon" />
      </Toggle>
    </UiTooltip>
  </ToggleGroup>
</template>
