<script setup lang="ts">
import { Menu, MenuContent, MenuItem, MenuItemIcon, MenuTrigger } from "@ui-sdk/vue/menu"
import PopupItemContent from "./PopupItemContent.vue"
import UiIcon from "./UiIcon.vue"
import UiTooltip from "./UiTooltip.vue"
import type { BreadcrumbItem } from "./breadcrumb"
import type { BreadcrumbSize } from "./breadcrumb.meta"
import type { NormalizedOption } from "./options"
import type { Theme } from "./theme"
import "../css/layers.css"
import "../css/components/breadcrumb.css"
import "../css/components/popup.css"
import "../css/components/scrollbar.css"

/*
 * The ellipsis standing in for UiBreadcrumb's collapsed crumbs: UI SDK's
 * Menu, its items rendered as links (Enter follows them like a click).
 * Items use the shared popup list (popup.css, PopupItemContent).
 */
defineProps<{ items: BreadcrumbItem[]; label: string; size: BreadcrumbSize; theme?: Theme }>()
const emit = defineEmits<{ navigate: [item: BreadcrumbItem, event: MouseEvent] }>()

const parts = { icon: MenuItemIcon, text: "span" }
const optionOf = (item: BreadcrumbItem): NormalizedOption => ({
  value: item.label,
  label: item.label,
  icon: item.icon,
  disabled: false,
})
</script>

<template>
  <Menu>
    <UiTooltip :content="label" type="label">
      <MenuTrigger class="ui-breadcrumb-overflow">
        <UiIcon name="menu-dots" />
        <span class="ui-visually-hidden">{{ label }}</span>
      </MenuTrigger>
    </UiTooltip>
    <MenuContent
      class="ui-popup ui-popup-list ui-scrollbar ui-breadcrumb-menu"
      align="start"
      :side-offset="6"
      :data-size="size"
      :data-theme="theme"
    >
      <MenuItem v-for="(item, index) in items" :key="index" class="ui-popup-item" :label="item.label">
        <template v-if="item.href" #render="{ props: itemProps }">
          <a v-bind="itemProps" :href="item.href" @click="emit('navigate', item, $event)">
            <PopupItemContent :option="optionOf(item)" :parts="parts" />
          </a>
        </template>
        <PopupItemContent :option="optionOf(item)" :parts="parts" />
      </MenuItem>
    </MenuContent>
  </Menu>
</template>
