<script setup lang="ts">
import type { PropType } from "vue"
import { Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle } from "@ui-sdk/vue/toast"
import type { Toaster } from "@ui-sdk/vue/toast"
import ButtonContent from "./ButtonContent.vue"
import UiIcon from "./UiIcon.vue"
import UiLoader from "./UiLoader.vue"
import { buttonHooks } from "./button"
import { toastIcons, type ToastData } from "./toast"
import type { LoaderState } from "./loader.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/toast.css"
import "../css/components/button.css"

/*
 * Where toasts show: a thin wrapper over UI SDK's ToastRegion, which owns
 * the queue, timers (paused on hover, focus, a hidden tab or an inactive
 * window), swipe to dismiss (pointer and touch, with flick velocity, written
 * straight to --toast-swipe-x/y, never through Vue), stacking measurements,
 * live-region announcements and the focus shortcut (F6 by default). This
 * adds styling hooks and the kit's content: the type's icon (UiLoader while
 * loading, resolving into the result's mark), title, description, cancel and action buttons and an optional
 * close button. toast.css draws the stack. Render one near the app root and
 * call `toast()` (toast.ts) from anywhere.
 */
defineProps({
  ...themeProps,
  /** A queue from `createToaster()`; the shared `toast` by default. */
  toaster: { type: Function as unknown as PropType<Toaster<any>>, default: undefined },
  side: { type: String as PropType<"top" | "bottom">, default: "bottom" },
  /** Along the edge; start and end follow the writing direction. */
  align: { type: String as PropType<"start" | "center" | "end">, default: "end" },
  /** How many show at once; the rest wait, timers stopped. */
  maxVisible: { type: Number, default: 3 },
  /** Keep the stack fanned out; otherwise it expands on hover and focus. */
  expanded: { type: Boolean, default: undefined },
  /** The key that moves focus to the toasts and back (UI SDK's default is F6); null turns it off. */
  shortcut: { type: String as PropType<string | null>, default: undefined },
  /** A round close button on each dismissible toast's corner. */
  closeButton: { type: Boolean, default: false },
  /** Tint success, info, warning and error toasts with their status colours. */
  richColors: { type: Boolean, default: false },
})

const dataOf = (data: unknown) => (data ?? {}) as ToastData

/*
 * A toast that was loading and becomes success, warning or error (as
 * `toast.promise` and `toast.update` do) keeps its loader, which closes
 * into the result's mark instead of swapping to the type's icon. Ids seen
 * loading are remembered here (not reactive: it's only read while
 * rendering the same toast again).
 */
const seenLoading = new Set<string>()
const resultTypes = ["success", "warning", "error"] as const
type ResultType = (typeof resultTypes)[number]

function loaderStateOf(item: { id: string; type?: string }): LoaderState | undefined {
  if (item.type === "loading") {
    seenLoading.add(item.id)
    return "loading"
  }
  return seenLoading.has(item.id) && resultTypes.includes(item.type as ResultType) ? (item.type as ResultType) : undefined
}
</script>

<template>
  <ToastRegion
    class="ui-toaster"
    :data-theme="theme"
    :toaster="toaster"
    :side="side"
    :align="align"
    :max-visible="maxVisible"
    :expanded="expanded"
    :shortcut="shortcut"
    :data-rich-colors="richColors ? '' : undefined"
  >
    <template #default="{ toast: item }">
      <Toast class="ui-toast" :data-custom="dataOf(item.data).component ? '' : undefined">
        <template v-if="dataOf(item.data).component">
          <!-- Named and described for screen readers; the component draws what's seen. -->
          <ToastTitle class="ui-visually-hidden" />
          <ToastDescription class="ui-visually-hidden" />
          <component :is="dataOf(item.data).component" v-bind="dataOf(item.data).props" :toast="item" />
        </template>
        <template v-else>
          <span v-if="loaderStateOf(item)" class="ui-toast-icon">
            <UiLoader variant="arc" :state="loaderStateOf(item)" label="" />
          </span>
          <span
            v-else-if="dataOf(item.data).icon !== false && (dataOf(item.data).icon || toastIcons[item.type])"
            class="ui-toast-icon"
          >
            <UiIcon :name="(dataOf(item.data).icon || toastIcons[item.type])!" />
          </span>
          <div class="ui-toast-content">
            <ToastTitle class="ui-toast-title" />
            <ToastDescription v-if="item.description" class="ui-toast-description" />
          </div>
          <div v-if="item.cancel || item.action" class="ui-toast-actions">
            <ToastClose
              v-if="item.cancel"
              class="ui-button"
              v-bind="buttonHooks({ variant: 'secondary', size: 'sm' })"
              :action="item.cancel.onCancel"
            >
              <ButtonContent>{{ item.cancel.label }}</ButtonContent>
            </ToastClose>
            <ToastAction v-if="item.action" class="ui-button" v-bind="buttonHooks({ variant: 'primary', size: 'sm' })">
              <ButtonContent>{{ item.action.label }}</ButtonContent>
            </ToastAction>
          </div>
        </template>
        <ToastClose v-if="closeButton && item.dismissible !== false" class="ui-toast-close" aria-label="Close">
          <UiIcon name="x" />
        </ToastClose>
      </Toast>
    </template>
  </ToastRegion>
</template>
