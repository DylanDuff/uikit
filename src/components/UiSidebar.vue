<script setup lang="ts">
import { computed, reactive, type PropType } from "vue"
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/vue/collapsible"
import type { IconName } from "./icons"
import { isSeparatorSegment, toSegments, type ListEntry } from "./options"
import CountText from "./CountText.vue"
import LinkOrButton from "./LinkOrButton.vue"
import UiIcon from "./UiIcon.vue"
import UiTooltip from "./UiTooltip.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/sidebar.css"
import "../css/components/scrollbar.css"

/** A navigation item: a link (`href`) or a button; `items` nest a collapsible sub-list. */
export interface SidebarItem {
  value: string
  label: string
  icon?: IconName
  href?: string
  /** A count or short tag at the end, e.g. 12 or "New". */
  badge?: string | number
  /** Display text for a keyboard shortcut, e.g. "G I". */
  shortcut?: string
  disabled?: boolean
  items?: SidebarItem[]
}

/** What `items` accepts: items, `{ type: "separator" }` and `{ type: "group", label?, items }`. */
export type SidebarEntry = SidebarItem | { type: "separator" } | { type: "group"; label?: string; items: SidebarItem[] }

/*
 * App navigation: a <nav> of items (icon, label, badge or shortcut) in
 * labelled groups with separators. Items with `items` open a nested list
 * (UI SDK's Collapsible). `current` marks the page (aria-current), and a
 * parent opens on its own while one of its children is current.
 * `v-model:collapsed` turns it into an icon rail: labels move to
 * tooltips (UiTooltip, on the right) that name the items, nested lists hide, and pressing a parent expands the
 * sidebar onto that section. `toggle` shows a collapse button in the
 * header. `theme` (light, dark or glass; theme.ts) pins it to that token set,
 * whatever the page's theme. Slots: #header and #footer ({ collapsed, toggle }). Emits
 * `select` with an item's value (links also navigate).
 */
const props = defineProps({
  ...themeProps,
  items: { type: Array as PropType<SidebarEntry[]>, required: true },
  current: { type: String, default: undefined },
  /** sidebar: a full-height panel with an edge rule; inset: a floating card. */
  variant: { type: String as PropType<"sidebar" | "inset">, default: "sidebar" },
  /** Show the built-in collapse toggle in the header. */
  toggle: { type: Boolean, default: false },
  /** Names the navigation landmark. */
  label: { type: String, default: "Main" },
})

const emit = defineEmits<{ select: [value: string] }>()
const collapsed = defineModel<boolean>("collapsed", { default: false })

// Groups and separators reuse the list segmentation (extra item fields are kept).
const segments = computed(() => toSegments(props.items as unknown as ListEntry[]))
const asItems = (items: unknown[]) => items as SidebarItem[]

const opened = reactive<Record<string, boolean>>({})
const holdsCurrent = (item: SidebarItem) => !!item.items?.some((child) => child.value === props.current)
const isOpen = (item: SidebarItem) => opened[item.value] ?? holdsCurrent(item)

function setOpen(item: SidebarItem, open: boolean) {
  // In the rail a parent can't show its list: expand the sidebar onto it instead.
  if (collapsed.value) {
    collapsed.value = false
    opened[item.value] = true
    return
  }
  opened[item.value] = open
}

function toggleCollapsed() {
  collapsed.value = !collapsed.value
}

function select(item: SidebarItem) {
  if (!item.disabled) {
    emit("select", item.value)
  }
}

</script>

<template>
  <nav
    class="ui-sidebar"
    :aria-label="label"
    :data-variant="variant"
    :data-collapsed="collapsed || undefined"
    :data-theme="theme"
  >
    <div v-if="$slots.header || toggle" class="ui-sidebar-header">
      <slot name="header" :collapsed="collapsed" :toggle="toggleCollapsed" />
      <UiTooltip v-if="toggle" :content="collapsed ? 'Expand sidebar' : 'Collapse sidebar'" :side="collapsed ? 'right' : 'bottom'">
        <button type="button" class="ui-sidebar-toggle" :aria-expanded="!collapsed" @click="toggleCollapsed">
          <UiIcon name="panel-left" />
        </button>
      </UiTooltip>
    </div>

    <div class="ui-sidebar-body ui-scrollbar">
      <template v-for="(segment, index) in segments" :key="index">
        <hr v-if="isSeparatorSegment(segment)" class="ui-sidebar-separator" />
        <div v-else class="ui-sidebar-group" :role="segment.label ? 'group' : undefined" :aria-label="segment.label">
          <div v-if="segment.label" class="ui-sidebar-group-label" aria-hidden="true">{{ segment.label }}</div>
          <ul class="ui-sidebar-list">
            <li v-for="item in asItems(segment.items)" :key="item.value">
              <!-- A parent: its nested list opens in a Collapsible. -->
              <Collapsible
                v-if="item.items?.length"
                :open="isOpen(item) && !collapsed"
                class="ui-sidebar-parent"
                @open-change="(open: boolean) => setOpen(item, open)"
              >
                <UiTooltip :content="item.label" side="right" :disabled="!collapsed" type="label">
                  <CollapsibleTrigger
                    class="ui-sidebar-item"
                    :disabled="item.disabled"
                    :data-holds-current="holdsCurrent(item) || undefined"
                  >
                    <UiIcon v-if="item.icon" :name="item.icon" class="ui-sidebar-icon" />
                    <span class="ui-sidebar-label">{{ item.label }}</span>
                    <UiIcon name="chevron-down" class="ui-sidebar-chevron" />
                  </CollapsibleTrigger>
                </UiTooltip>
                <CollapsiblePanel class="ui-sidebar-subpanel">
                  <ul class="ui-sidebar-sublist">
                    <li v-for="child in item.items" :key="child.value">
                      <LinkOrButton
                        :href="child.href"
                        class="ui-sidebar-item ui-sidebar-subitem"
                        :current="child.value === current"
                        :disabled="child.disabled"
                        @click="select(child)"
                      >
                        <span class="ui-sidebar-label">{{ child.label }}</span>
                        <span v-if="child.badge !== undefined" class="ui-sidebar-badge"><CountText :value="child.badge" /></span>
                      </LinkOrButton>
                    </li>
                  </ul>
                </CollapsiblePanel>
              </Collapsible>

              <UiTooltip v-else :content="item.label" side="right" :disabled="!collapsed" type="label">
                <LinkOrButton
                  :href="item.href"
                  class="ui-sidebar-item"
                  :current="item.value === current"
                  :disabled="item.disabled"
                  @click="select(item)"
                >
                  <UiIcon v-if="item.icon" :name="item.icon" class="ui-sidebar-icon" />
                  <span class="ui-sidebar-label">{{ item.label }}</span>
                  <span v-if="item.badge !== undefined" class="ui-sidebar-badge"><CountText :value="item.badge" /></span>
                  <kbd v-else-if="item.shortcut" class="ui-sidebar-shortcut">{{ item.shortcut }}</kbd>
                </LinkOrButton>
              </UiTooltip>
            </li>
          </ul>
        </div>
      </template>
    </div>

    <div v-if="$slots.footer" class="ui-sidebar-footer">
      <slot name="footer" :collapsed="collapsed" :toggle="toggleCollapsed" />
    </div>
  </nav>
</template>
