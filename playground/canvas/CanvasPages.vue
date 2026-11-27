<script setup lang="ts">
import { computed, nextTick, ref } from "vue"
import UiIcon from "@uikit/components/UiIcon.vue"
import UiMenuToggle from "@uikit/components/UiMenuToggle.vue"
import UiTooltip from "@uikit/components/UiTooltip.vue"
import type { IconName } from "@uikit/components/icons"
import OptionSwitcher from "../OptionSwitcher.vue"
import { useCanvas, type CanvasCamera } from "./controller"

/*
 * Page list, stacked vertically. Each page keeps its own camera: leaving a page saves the
 * view, returning restores it, and a first visit fits the page.
 *
 * On narrow screens (playground.css) the list collapses behind a menu
 * toggle beside the current page's name; picking a page closes it.
 */
const props = defineProps<{ pages: readonly { id: string; title: string; icon: IconName }[] }>()
const page = defineModel<string>({ required: true })

const canvas = useCanvas()
const cameras = new Map<string, CanvasCamera>()
const expanded = ref(false)

// The switcher works in titles; the model is the page id.
const titles = computed(() => props.pages.map((entry) => entry.title))
const icons = computed(() => Object.fromEntries(props.pages.map((entry) => [entry.title, entry.icon])))
const current = computed({
  get: () => props.pages.find((entry) => entry.id === page.value)!.title,
  set: (title: string) => switchTo(props.pages.find((entry) => entry.title === title)!.id),
})

async function switchTo(id: string) {
  expanded.value = false
  if (id === page.value) {
    return
  }
  cameras.set(page.value, canvas.camera())
  page.value = id
  // Wait for the new page's sections to render before measuring/restoring.
  await nextTick()
  const saved = cameras.get(id)
  if (saved) {
    canvas.setCamera(saved)
  } else {
    canvas.fit(false)
  }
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
  </div>
</template>
