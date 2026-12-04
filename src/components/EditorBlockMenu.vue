<script setup lang="ts">
import { computed } from "vue"
import type { Editor } from "@tiptap/core"
import {
  Menu,
  MenuContent,
  MenuItemIcon,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@ui-sdk/vue/menu"
import { ToolbarButton } from "@ui-sdk/vue/toolbar"
import { activeBlock, blockTools, runTool } from "./editor"
import type { EditorSize } from "./editor.meta"
import PopupItemContent from "./PopupItemContent.vue"
import UiIcon from "./UiIcon.vue"
import UiTooltip from "./UiTooltip.vue"
import type { Theme } from "./theme"
import "../css/layers.css"
import "../css/components/editor.css"
import "../css/components/popup.css"

/*
 * The text block picker (Text, Heading 1 to 3, Code block): UI SDK's
 * Menu with one radio group, its trigger joining the editor's Toolbar
 * through ToolbarButton (Down opens it; Left and Right keep moving). The
 * trigger names the block at the selection; choosing an item converts it
 * and puts focus back in the text. Items use the shared popup list.
 */
const props = defineProps<{ editor: Editor; size: EditorSize; theme?: Theme }>()

const parts = { icon: MenuItemIcon, text: "span", indicator: MenuItemIndicator }
const current = computed(() => activeBlock(props.editor))

function choose(value: unknown) {
  const tool = blockTools.find((entry) => entry.value === value)
  if (tool) {
    runTool(props.editor, tool)
  }
}
</script>

<template>
  <Menu>
    <ToolbarButton>
      <template #render="{ props: toolbarProps }">
        <UiTooltip content="Text style" touch="none">
          <MenuTrigger v-bind="toolbarProps" class="ui-editor-tool ui-editor-block-trigger">
            <span class="ui-editor-block-label">{{ current.label }}</span>
            <UiIcon name="chevron-down" class="ui-editor-block-chevron" />
          </MenuTrigger>
        </UiTooltip>
      </template>
    </ToolbarButton>
    <MenuContent
      class="ui-popup ui-popup-list ui-editor-block-menu"
      align="start"
      :side-offset="6"
      :data-size="size"
      :data-theme="theme"
    >
      <MenuRadioGroup :value="current.value" @value-change="choose">
        <MenuRadioItem
          v-for="tool in blockTools"
          :key="tool.value"
          :value="tool.value"
          :label="tool.label"
          close-on-select
          class="ui-popup-item"
          :data-block="tool.value"
        >
          <PopupItemContent :option="{ value: tool.value, label: tool.label, icon: tool.icon, disabled: false }" :parts="parts" />
        </MenuRadioItem>
      </MenuRadioGroup>
    </MenuContent>
  </Menu>
</template>
