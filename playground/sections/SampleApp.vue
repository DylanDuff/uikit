<script setup lang="ts">
import { computed, ref, type PropType } from "vue"
import UiAppShell from "@uikit/components/UiAppShell.vue"
import UiAvatar from "@uikit/components/UiAvatar.vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiIcon from "@uikit/components/UiIcon.vue"
import UiSidebar, { type SidebarEntry } from "@uikit/components/UiSidebar.vue"
import UiTooltip from "@uikit/components/UiTooltip.vue"
import { samplePortraits } from "@uikit/components/avatar.meta"
import type { Theme } from "@uikit/components/theme"

/*
 * A small sample app in a frame, shared by the Sidebar and App shell
 * sections: UiAppShell with a UiSidebar (workspace header, groups, a
 * nested section, badges and shortcuts, an account footer) and a page
 * titled by the current item. Choosing an item makes it current.
 */
defineProps({
  shell: { type: String as PropType<"sidebar" | "inset">, default: "sidebar" },
  sidebar: { type: String as PropType<"sidebar" | "inset">, default: "sidebar" },
  /** "page" follows the page's theme; a theme name (light, dark, glass) pins the sidebar. */
  sidebarTheme: { type: String, default: "page" },
})

const collapsed = defineModel<boolean>("collapsed", { default: false })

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
  <div class="sample-app">
    <UiAppShell :variant="shell" framed>
      <template #sidebar>
        <UiSidebar
          v-model:collapsed="collapsed"
          :items="items"
          :current="current"
          :variant="sidebar"
          :theme="sidebarTheme === 'page' ? undefined : (sidebarTheme as Theme)"
          toggle
          @select="(value: string) => (current = value)"
        >
          <template #header="{ collapsed: rail }">
            <UiTooltip content="Acme Inc." side="right" :disabled="!rail" type="label">
              <button type="button" class="sidebar-workspace">
                <span class="sample-mark" aria-hidden="true">A</span>
                <template v-if="!rail">
                  <span class="sidebar-workspace-name">Acme Inc.</span>
                  <UiIcon name="chevron-down" />
                </template>
              </button>
            </UiTooltip>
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
      </template>
      <template #header>
        <span class="sample-app-title">{{ title }}</span>
        <UiButton size="sm">New Item</UiButton>
      </template>
      <div class="sample-app-cards">
        <div v-for="card in 9" :key="card" class="sample-app-card" />
      </div>
    </UiAppShell>
  </div>
</template>
