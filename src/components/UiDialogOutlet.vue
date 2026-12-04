<script setup lang="ts">
import type { PropType } from "vue"
import { DrawerOutlet, type DrawerController } from "@ui-sdk/vue/drawer"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/dialog.css"

/*
 * The page behind a sheet, stepping back as the sheet rises (iOS style):
 * it scales down and rounds its corners with the sheet's progress, on the
 * compositor, following the finger while it drags. Pass the same
 * `controller` (createDrawerController) to the UiDialog as
 * `sheetController`. A centred dialog leaves it alone.
 */
defineProps({
  ...themeProps,
  controller: { type: Object as PropType<DrawerController<any, any>>, required: true },
})

const keyframes = { scale: [1, 0.94], borderRadius: ["0px", "var(--ui-dialog-outlet-radius)"] }
</script>

<template>
  <DrawerOutlet class="ui-dialog-outlet" :controller="controller" :keyframes="keyframes" :data-theme="theme">
    <slot />
  </DrawerOutlet>
</template>
