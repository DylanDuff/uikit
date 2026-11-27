import type { Component } from "vue"
import { toast, createToaster, type ToastOptions, type Toaster, type ToastType } from "@ui-sdk/vue/toast"
import type { IconName } from "./icons"

/*
 * Toasts: the programmatic API is UI SDK's toaster, used as is. `toast()`
 * works from anywhere (not only components) and returns the toast's id:
 *
 *   toast("Event created", { description: "Friday at 10:00" })
 *   toast.success / .info / .warning / .error / .loading(message, options)
 *   toast.promise(save, { loading, success, error })
 *   toast.update(id, options)   toast.dismiss(id?)
 *
 * Render one UiToaster near the app root to show them. `createToaster()`
 * makes a second, separate queue for a second UiToaster (`:toaster`).
 * The kit adds only what its toaster reads from a toast's `data`
 * (`ToastData`) and `customToast()` for fully custom content.
 */
export { toast, createToaster }
export type { Toaster, ToastOptions, ToastType }

/** Extras UiToaster reads from a toast's `data`. */
export interface ToastData {
  /** Replaces the type's icon; `false` hides it. */
  icon?: IconName | false
  /** Rendered instead of the icon, title, description and buttons. Gets `toast` (the toast) as a prop. */
  component?: Component
  /** Props for `component`. */
  props?: Record<string, unknown>
}

/** The icon each type shows; default toasts have none, loading shows UiLoader. */
export const toastIcons: Partial<Record<ToastType, IconName>> = {
  success: "check-circle",
  info: "info-circle",
  warning: "danger-triangle",
  error: "danger-circle",
}

/**
 * Shows a toast whose content is `component`, still stacked, timed,
 * swipeable and announced like any other. Give it a `title` (and a
 * `description`) in `options` for screen readers: they're announced,
 * though the component draws what's seen. Returns the id.
 */
export function customToast(
  component: Component,
  props: Record<string, unknown> = {},
  options: ToastOptions = {},
  toaster: Toaster<any> = toast
): string {
  const data: ToastData = { ...(options.data as ToastData | undefined), component, props }
  return toaster({ ...options, data })
}
