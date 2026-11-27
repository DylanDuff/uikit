<script setup lang="ts">
import { computed, ref } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiIcon from "@uikit/components/UiIcon.vue"
import UiMenuToggle from "@uikit/components/UiMenuToggle.vue"
import UiTooltip from "@uikit/components/UiTooltip.vue"
import type { IconName } from "@uikit/components/icons"
import OptionSwitcher from "../OptionSwitcher.vue"
import { searchOpen } from "../search/searchOpen"
import { usePageNavigation } from "./navigation"

/*
 * Page list, stacked vertically. Each page keeps its own camera
 * (usePageNavigation, navigation.ts).
 *
 * On narrow screens (playground.css) the list collapses behind a menu
 * toggle beside the current page's name; picking a page closes it. There
 * the list ends in a Search row, since a phone has no ⌘K.
 */
const props = defineProps<{ pages: readonly { id: string; title: string; icon: IconName }[] }>()
const page = defineModel<string>({ required: true })

const { showPage } = usePageNavigation(page)
const expanded = ref(false)

// The switcher works in titles; the model is the page id.
const titles = computed(() => props.pages.map((entry) => entry.title))
const icons = computed(() => Object.fromEntries(props.pages.map((entry) => [entry.title, entry.icon])))
const current = computed({
  get: () => props.pages.find((entry) => entry.id === page.value)!.title,
  set: (title: string) => switchTo(props.pages.find((entry) => entry.title === title)!.id),
})

function switchTo(id: string) {
  expanded.value = false
  showPage(id)
}

function search() {
  expanded.value = false
  searchOpen.value = true
}
</script>

<template>
  <div class="canvas-pages" :data-expanded="expanded">
    <div class="canvas-pages-toggle">
      <UiTooltip content="Pages" side="bottom" type="label">
        <UiMenuToggle v-model:expanded="expanded" aria-controls="canvas-page-list">Pages</UiMenuToggle>
      </UiTooltip>
      <span class="canvas-pages-current"><UiIcon :name="icons[current]" />{{ current }}</span>
    </div>
    <OptionSwitcher
      id="canvas-page-list"
      v-model="current"
      :options="titles"
      :icons="icons"
      label="Pages"
      labelled
      vertical
    />
    <UiButton class="canvas-pages-search" variant="ghost" size="md" icon-start="search" @click="search">Search</UiButton>
  </div>
</template>
