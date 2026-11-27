import type { InjectionKey, Ref } from "vue"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/vue/dialog"
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@ui-sdk/vue/drawer"

/*
 * UiDialog renders one of two UI SDK trees with the same shape: Dialog
 * (centred) or Drawer (bottom sheet). Each part is looked up here, so the
 * template is written once and parts inside it (UiDialogClose) render the
 * matching close part.
 */
export type DialogPresentation = "dialog" | "sheet"

export const dialogParts = {
  dialog: {
    Root: Dialog,
    Trigger: DialogTrigger,
    Backdrop: DialogBackdrop,
    Content: DialogContent,
    Title: DialogTitle,
    Description: DialogDescription,
    Close: DialogClose,
  },
  sheet: {
    Root: Drawer,
    Trigger: DrawerTrigger,
    Backdrop: DrawerBackdrop,
    Content: DrawerContent,
    Title: DrawerTitle,
    Description: DrawerDescription,
    Close: DrawerClose,
  },
} as const

/** How the enclosing UiDialog presents right now. */
export const dialogPresentationKey: InjectionKey<Readonly<Ref<DialogPresentation>>> = Symbol("ui-dialog-presentation")
