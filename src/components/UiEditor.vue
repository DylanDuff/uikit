<script setup lang="ts">
import { computed, ref, useId, watch, watchEffect, type PropType } from "vue"
import { EditorContent, useEditor } from "@tiptap/vue-3"
import { editorExtensions } from "./editor"
import { editorMeta, type EditorSize, type EditorVariant } from "./editor.meta"
import EditorToolbar from "./EditorToolbar.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/control.css"
import "../css/components/scrollbar.css"
import "../css/components/prose.css"
import "../css/components/link.css"
import "../css/components/code.css"
import "../css/components/table.css"
import "../css/components/editor.css"

/*
 * A rich-text (WYSIWYG) field: Tiptap (ProseMirror) edits the document,
 * UI SDK parts make every control (EditorToolbar), and the text is drawn
 * by the prose styles (.ui-prose on the editable element), so what you
 * write looks like where it's published. The frame is a kit text control
 * (.ui-control): rim, focus ring, invalid and disabled states, variants
 * and sizes as the input's. The value is HTML: `value` / `v-model:value`
 * or `defaultValue`; an empty document is "". Markdown-style shortcuts
 * (# heading, - list, > quote, ``` code) come from Tiptap.
 *
 * The default slot is the label; `description`, `invalid` and `error`
 * work as on every field. `toolbar: false` leaves only the keyboard
 * shortcuts. `disabled` dims it and stops editing; `readOnly` keeps it
 * readable and selectable. The editable element is a labelled
 * role="textbox" (aria-multiline), described by the description/error.
 */
const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<EditorVariant>, default: editorMeta.defaults.variant },
  size: { type: String as PropType<EditorSize>, default: editorMeta.defaults.size },
  value: { type: String, default: undefined },
  defaultValue: { type: String, default: "" },
  placeholder: { type: String, default: "" },
  toolbar: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  readOnly: { type: Boolean, default: false },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
  /** Accessible name when there's no visible label. */
  ariaLabel: { type: String, default: undefined },
})

const emit = defineEmits<{ "update:value": [value: string]; "value-change": [value: string] }>()

const id = useId()
const ids = { label: `${id}-label`, description: `${id}-description`, error: `${id}-error` }
const toolbarRef = ref<InstanceType<typeof EditorToolbar>>()
const editable = computed(() => !props.disabled && !props.readOnly)

/** The document as the value: "" when empty, so required checks and placeholders agree. */
const read = () => (editor.value?.isEmpty ? "" : (editor.value?.getHTML() ?? ""))

const editor = useEditor({
  content: props.value ?? props.defaultValue,
  editable: editable.value,
  extensions: editorExtensions({
    placeholder: () => props.placeholder,
    onLinkShortcut: () => (props.toolbar && editable.value ? (toolbarRef.value?.openLink() ?? false) : false),
  }),
  onUpdate: () => {
    const value = read()
    emit("update:value", value)
    emit("value-change", value)
  },
})

// The editable element's attributes follow the props (labels, state, prose size).
watchEffect(() => {
  editor.value?.setOptions({
    editorProps: {
      attributes: {
        class: "ui-prose ui-editor-content ui-control-surface",
        "data-size": props.size,
        role: "textbox",
        "aria-multiline": "true",
        ...(props.ariaLabel ? { "aria-label": props.ariaLabel } : { "aria-labelledby": ids.label }),
        "aria-describedby": [props.description && ids.description, props.invalid && props.error && ids.error]
          .filter(Boolean)
          .join(" "),
        ...(props.invalid ? { "aria-invalid": "true" } : {}),
        ...(props.readOnly ? { "aria-readonly": "true" } : {}),
        ...(props.disabled ? { "aria-disabled": "true" } : {}),
      },
    },
  })
})

watch(editable, (value) => editor.value?.setEditable(value, false))

// A controlled value replaces the document only when it differs (not on its own echo).
watch(
  () => props.value,
  (value) => {
    if (editor.value && value !== undefined && value !== read()) {
      editor.value.commands.setContent(value, { emitUpdate: false })
    }
  }
)

const focusText = () => editor.value?.commands.focus()

defineExpose({ editor })
</script>

<template>
  <div class="ui-field ui-editor-field" :data-size="size" :data-disabled="disabled || undefined" :data-theme="theme">
    <span v-if="$slots.default" :id="ids.label" class="ui-field-label" @click="focusText"><slot /></span>
    <div
      class="ui-control ui-editor"
      :data-variant="variant"
      :data-size="size"
      :data-disabled="disabled || undefined"
      :data-readonly="readOnly || undefined"
      :data-invalid="invalid || undefined"
    >
      <EditorToolbar
        v-if="editor && toolbar && !readOnly"
        ref="toolbarRef"
        :editor="editor"
        :size="size"
        :disabled="disabled"
        :theme="theme"
      />
      <EditorContent :editor="editor" class="ui-editor-body ui-scrollbar" />
    </div>
    <p v-if="description" :id="ids.description" class="ui-field-description">{{ description }}</p>
    <p v-if="invalid && error" :id="ids.error" class="ui-field-error">{{ error }}</p>
  </div>
</template>
