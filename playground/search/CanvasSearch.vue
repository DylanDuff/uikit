<script setup lang="ts">
import { computed } from "vue"
import UiCommandPalette from "@uikit/components/UiCommandPalette.vue"
import { usePageNavigation } from "../canvas/navigation"
import { recent, remember } from "./recent"
import { searchOpen } from "./searchOpen"
import SearchPreview from "./SearchPreview.vue"
import { emptyItems, searchItems, targetOf } from "./searchIndex"

/*
 * Search the canvas: the kit's command palette over every page and
 * section (searchIndex.ts), with no button on the canvas: ⌘K / Ctrl+K
 * opens it anywhere, and on phones the page menu's Search row does
 * (searchOpen.ts). Picking a page opens it; picking a section opens its page and
 * glides the camera to it (navigation.ts). Picks are remembered (recent.ts)
 * and listed first while the search is empty.
 */
const page = defineModel<string>({ required: true })
const { showPage, showSection } = usePageNavigation(page)
const startItems = computed(() => emptyItems(recent.value))

function go(value: string) {
  const target = targetOf(value)
  if (!target) {
    return
  }
  remember(value)
  if (target.kind === "page") {
    showPage(target.page.id)
  } else {
    showSection(target.page.id, target.section.id)
  }
}
</script>

<template>
  <UiCommandPalette
    :items="searchItems"
    v-model:open="searchOpen"
    :empty-items="startItems"
    :trigger="false"
    title="Search the playground"
    placeholder="Search pages and components…"
    @action="go"
  >
    <template #preview="{ value, run }">
      <SearchPreview :value="value" :run="run" />
    </template>
  </UiCommandPalette>
</template>
