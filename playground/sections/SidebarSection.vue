<script setup lang="ts">
import { computed, ref, watch } from "vue"
import UiAvatar from "@uikit/components/UiAvatar.vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiIcon from "@uikit/components/UiIcon.vue"
import UiSidebar, { type SidebarEntry } from "@uikit/components/UiSidebar.vue"
import { samplePortraits } from "@uikit/components/avatar.meta"
import { useSectionControl } from "../canvas/sectionState"

/*
 * The sidebar in a small app frame: workspace header, groups, a nested
 * section, badges and shortcuts, an account footer. The pickers set the
 * variant and the starting width; the toggle and nested parents change it
 * live. Choosing an item makes it current and titles the page.
 */
const variant = useSectionControl("variant", "sidebar")
const width = useSectionControl("width", "expanded")

const collapsed = ref(width.value === "collapsed")
watch(width, (value) => (collapsed.value = value === "collapsed"))

const items: SidebarEntry[] = [
  { value: "home", label: "Home", icon: "home", shortcut: "G H" },
  { value: "inbox", label: "Inbox", icon: "inbox", badge: 12 },
  { value: "search", label: "Search", icon: "search", shortcut: "⌘K" },
  {
    type: "group",
    label: "Workspace",
    items: [
      {
        value: "projects",
        label: "Projects",
        icon: "folder",
        items: [
          { value: "website", label: "Website Redesign" },
          { value: "mobile", label: "Mobile App", badge: 3 },
          { value: "archive", label: "Archive" },
        ],
      },
      { value: "reports", label: "Reports", icon: "chart" },
      { value: "members", label: "Members", icon: "user" },
    ],
  },
  { type: "separator" },
  { value: "settings", label: "Settings", icon: "sliders" },
  { value: "keys", label: "API Keys", icon: "key", disabled: true },
]

const current = ref("mobile")
const flat = (entries: SidebarEntry[]): { value: string; label: string; items?: unknown[] }[] =>
  entries.flatMap((entry) =>
    "type" in entry ? (entry.type === "group" ? flat(entry.items) : []) : [entry, ...(entry.items ? flat(entry.items) : [])]
  )
const title = computed(() => flat(items).find((item) => item.value === current.value)?.label ?? "")
</script>

<template>
  <div class="sidebar-demo" :data-variant="variant">
    <UiSidebar
      v-model:collapsed="collapsed"
      :items="items"
      :current="current"
      :variant="variant as 'sidebar' | 'inset'"
      toggle
      @select="(value: string) => (current = value)"
    >
      <template #header="{ collapsed: rail }">
        <button type="button" class="sidebar-workspace" :aria-label="rail ? 'Acme Inc.' : undefined">
          <span class="sidebar-workspace-mark" aria-hidden="true">A</span>
          <template v-if="!rail">
            <span class="sidebar-workspace-name">Acme Inc.</span>
            <UiIcon name="chevron-down" />
          </template>
        </button>
      </template>
      <template #footer="{ collapsed: rail }">
        <div class="sidebar-account">
          <UiAvatar name="Ada Lovelace" :src="samplePortraits[0]" size="sm" status="lime" status-label="Online" />
          <span v-if="!rail" class="sidebar-account-text">
            <span>Ada Lovelace</span>
            <span class="ui-table-secondary">ada@example.com</span>
          </span>
        </div>
      </template>
    </UiSidebar>
    <main class="sidebar-demo-page">
      <header class="sidebar-demo-header">
        <span class="sidebar-demo-title">{{ title }}</span>
        <UiButton size="sm">New Item</UiButton>
      </header>
      <div class="sidebar-demo-cards">
        <div v-for="card in 6" :key="card" class="sidebar-demo-card" />
      </div>
    </main>
  </div>
</template>
