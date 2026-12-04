<script setup lang="ts">
import { computed, ref } from "vue"
import type { Editor } from "@tiptap/core"
import { createPopoverController, Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@ui-sdk/vue/popover"
import { ToolbarButton } from "@ui-sdk/vue/toolbar"
import { normalizeUrl } from "./editor"
import type { EditorSize } from "./editor.meta"
import UiButton from "./UiButton.vue"
import UiIcon from "./UiIcon.vue"
import UiInput from "./UiInput.vue"
import UiTooltip from "./UiTooltip.vue"
import type { Theme } from "./theme"
import "../css/layers.css"
import "../css/components/editor.css"
import "../css/components/popup.css"

/*
 * The link editor: a toolbar button (pressed inside a link) opening UI
 * SDK's Popover with a URL field. Apply wraps the selection in a link, or
 * updates the link at the caret (its whole range), or inserts the URL as
 * linked text when nothing is selected; Remove unlinks it. Bare domains
 * get https://. mod+k opens it from the text (`open()`, exposed for
 * UiEditor's shortcut). However it closes, focus goes back to the text.
 */
const props = defineProps<{ editor: Editor; size: EditorSize; theme?: Theme }>()

const popover = createPopoverController()
const url = ref("")
const active = computed(() => props.editor.isActive("link"))

function onOpenChange(open: boolean) {
  if (open) {
    url.value = props.editor.getAttributes("link").href ?? ""
  }
}

function apply() {
  const href = normalizeUrl(url.value)
  const chain = props.editor.chain()
  if (!href) {
    chain.extendMarkRange("link").unsetLink().run()
  } else if (props.editor.state.selection.empty && !active.value) {
    chain.insertContent({ type: "text", text: href, marks: [{ type: "link", attrs: { href } }] }).run()
  } else {
    chain.extendMarkRange("link").setLink({ href }).run()
  }
  popover.close()
}

function remove() {
  props.editor.chain().extendMarkRange("link").unsetLink().run()
  popover.close()
}

defineExpose({
  open: () => {
    void popover.open()
    return true
  },
})
</script>

<template>
  <Popover :controller="popover" @open-change="onOpenChange">
    <ToolbarButton>
      <template #render="{ props: toolbarProps }">
        <UiTooltip content="Link" shortcut="mod+k" type="label">
          <PopoverTrigger v-bind="toolbarProps" class="ui-editor-tool" :data-pressed="active || undefined">
            <UiIcon name="link" />
          </PopoverTrigger>
        </UiTooltip>
      </template>
    </ToolbarButton>
    <PopoverContent
      class="ui-popup ui-popup-panel ui-editor-link"
      align="start"
      :side-offset="8"
      :data-size="size"
      :data-theme="theme"
      :final-focus="() => editor.view.dom"
    >
      <PopoverTitle class="ui-visually-hidden">Link</PopoverTitle>
      <form class="ui-editor-link-form" @submit.prevent="apply">
        <UiInput
          v-model:value="url"
          :size="size"
          icon="link"
          type="text"
          inputmode="url"
          autocomplete="url"
          placeholder="Paste or type a link"
          aria-label="Link address"
        />
        <UiButton type="submit" variant="primary" :size="size">Apply</UiButton>
        <UiTooltip v-if="active" content="Remove link" type="label">
          <UiButton type="button" variant="ghost" :size="size" icon="unlink" @click="remove">Remove link</UiButton>
        </UiTooltip>
      </form>
    </PopoverContent>
  </Popover>
</template>
