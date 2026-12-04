<script setup lang="ts">
import type { PropType } from "vue"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@ui-sdk/vue/popover"
import type { ButtonSize, ButtonVariant } from "./button.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/button.css"
import "../css/components/popup.css"

/*
 * UI SDK's Popover: a non-modal dialog anchored to its trigger. The trigger
 * is styled as a kit button (`triggerVariant`, `size`) and its content is
 * the default slot. The panel uses the shared popup layer (popup.css):
 * `title` names it, `description` adds context, and the `content` slot holds
 * anything else (put PopoverClose parts there). Other attrs (open,
 * defaultOpen, v-model:open, modal…) go to Popover.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  ...themeProps,
  title: { type: String, default: undefined },
  description: { type: String, default: undefined },
  triggerVariant: { type: String as PropType<ButtonVariant>, default: "secondary" },
  size: { type: String as PropType<ButtonSize>, default: "md" },
})
</script>

<template>
  <Popover v-bind="$attrs">
    <PopoverTrigger class="ui-button" :data-variant="triggerVariant" :data-size="size" :data-theme="theme">
      <slot />
    </PopoverTrigger>
    <PopoverContent class="ui-popup ui-popup-panel" :side-offset="8" :data-size="size" :data-theme="theme">
      <PopoverTitle v-if="title" class="ui-popup-title">{{ title }}</PopoverTitle>
      <PopoverDescription v-if="description" class="ui-popup-description">{{ description }}</PopoverDescription>
      <slot name="content" />
    </PopoverContent>
  </Popover>
</template>
