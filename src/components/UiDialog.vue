<script setup lang="ts">
import { computed, provide, type PropType } from "vue"
import { DrawerHandle, type DrawerController, type SnapPoint } from "@ui-sdk/vue/drawer"
import type { ButtonSize, ButtonVariant } from "./button.meta"
import { dialogMeta, type DialogPresentationSetting, type DialogSize } from "./dialog.meta"
import { dialogParts, dialogPresentationKey, type DialogPresentation } from "./dialog"
import { compactQuery, useMediaQuery } from "./media"
import UiDialogClose from "./UiDialogClose.vue"
import UiTooltip from "./UiTooltip.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/button.css"
import "../css/components/dialog.css"
import "../css/components/scrollbar.css"

/*
 * An adaptive modal dialog: centred on wide screens, a bottom sheet below
 * 48rem (`compactQuery`). The centred one is UI SDK's Dialog, the sheet
 * its Drawer, so both trap focus, close on Escape and an outside press,
 * return focus to the trigger and label themselves by `title` and
 * `description`. The sheet follows the finger with iOS springs: a flick
 * down dismisses it, dragging up past its top rubber-bands, scrolled
 * content hands the drag over at its top, and the dim tracks the drag.
 * - `presentation`: auto, or force `dialog` / `sheet`.
 * - `size`: the centred dialog's width (sm, md, lg).
 * - `snapPoints` / `defaultSnapPoint`: where the sheet can rest (e.g.
 *   `[0.5, 1]`); with more than one, its grip is a handle you can press.
 *   `sheetController` (createDrawerController) links a UiDialogOutlet.
 * - Slots: #trigger (the content of a kit button that opens it; leave it
 *   out and use v-model:open), default (the body, which scrolls), #footer
 *   (actions: UiDialogClose, or UiButtons).
 * Switching presentation while open swaps the tree: it stays open, but
 * fields lose local state, so keep values in the parent.
 * Other attrs (dismissible, @open-change, @dismiss-attempt…) go to the
 * Dialog or Drawer.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  title: { type: String, required: true },
  description: { type: String, default: undefined },
  presentation: { type: String as PropType<DialogPresentationSetting>, default: "auto" },
  size: { type: String as PropType<DialogSize>, default: dialogMeta.defaults.size },
  snapPoints: { type: Array as PropType<SnapPoint[]>, default: undefined },
  defaultSnapPoint: { type: [Number, String] as PropType<SnapPoint>, default: undefined },
  sheetController: { type: Object as PropType<DrawerController<any, any>>, default: undefined },
  /** Shows a round close button in the header. */
  closeButton: { type: Boolean, default: true },
  closeLabel: { type: String, default: "Close" },
  /** Where focus starts (see UI SDK DialogContent); `"content"` reads from the top. */
  initialFocus: { type: [String, Object, Function] as PropType<any>, default: undefined },
  triggerVariant: { type: String as PropType<ButtonVariant>, default: "secondary" },
  triggerSize: { type: String as PropType<ButtonSize>, default: "md" },
})

const open = defineModel<boolean>("open", { default: false })

const compact = useMediaQuery(compactQuery)
const presentation = computed<DialogPresentation>(() =>
  props.presentation === "auto" ? (compact.value ? "sheet" : "dialog") : props.presentation
)
provide(dialogPresentationKey, presentation)

const parts = computed(() => dialogParts[presentation.value])
const sheet = computed(() => presentation.value === "sheet")
const resizable = computed(() => (props.snapPoints?.length ?? 0) > 1)

/** Props only the Drawer takes. */
const rootProps = computed(() =>
  sheet.value
    ? {
        snapPoints: props.snapPoints,
        defaultSnapPoint: props.defaultSnapPoint,
        controller: props.sheetController,
        expandOnScroll: true,
      }
    : {}
)
</script>

<template>
  <component :is="parts.Root" :key="presentation" v-bind="{ ...$attrs, ...rootProps }" v-model:open="open">
    <component
      :is="parts.Trigger"
      v-if="$slots.trigger"
      class="ui-button ui-dialog-trigger"
      :data-variant="triggerVariant"
      :data-size="triggerSize"
      :data-theme="theme"
    >
      <slot name="trigger" />
    </component>
    <component :is="parts.Backdrop" class="ui-dialog-backdrop" :data-presentation="presentation" />
    <component
      :is="parts.Content"
      class="ui-dialog"
      :data-presentation="presentation"
      :data-size="size"
      :data-resizable="snapPoints?.length ? '' : undefined"
      :initial-focus="initialFocus"
      :data-theme="theme"
    >
      <DrawerHandle v-if="sheet && resizable" class="ui-dialog-grip" aria-label="Resize" />
      <div v-else-if="sheet" class="ui-dialog-grip" aria-hidden="true" />
      <header class="ui-dialog-header" :data-dismissible="closeButton ? '' : undefined">
        <div class="ui-dialog-heading">
          <component :is="parts.Title" class="ui-dialog-title">{{ title }}</component>
          <component :is="parts.Description" v-if="description" class="ui-dialog-description">
            {{ description }}
          </component>
        </div>
      </header>
      <div v-if="$slots.default" class="ui-dialog-body ui-scrollbar">
        <slot />
      </div>
      <footer v-if="$slots.footer" class="ui-dialog-footer">
        <slot name="footer" />
      </footer>
      <!-- Last, so focus starts on the content; placed in the header's corner. -->
      <UiTooltip v-if="closeButton" :content="closeLabel" side="bottom" type="label">
        <UiDialogClose class="ui-dialog-dismiss" variant="ghost" size="sm" icon="x">
          {{ closeLabel }}
        </UiDialogClose>
      </UiTooltip>
    </component>
  </component>
</template>
