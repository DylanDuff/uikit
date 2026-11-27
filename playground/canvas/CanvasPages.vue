<script setup lang="ts">
import { computed, nextTick } from "vue"
import type { IconName } from "@uikit/components/icons"
import OptionSwitcher from "../OptionSwitcher.vue"
import { useCanvas, type CanvasCamera } from "./controller"

/*
 * Page list, stacked vertically. Each page keeps its own camera: leaving a page saves the
 * view, returning restores it, and a first visit fits the page.
 */
const props = defineProps<{ pages: readonly { id: string; title: string; icon: IconName }[] }>()
const page = defineModel<string>({ required: true })

const canvas = useCanvas()
const cameras = new Map<string, CanvasCamera>()

// The switcher works in titles; the model is the page id.
const titles = computed(() => props.pages.map((entry) => entry.title))
const icons = computed(() => Object.fromEntries(props.pages.map((entry) => [entry.title, entry.icon])))
const current = computed({
  get: () => props.pages.find((entry) => entry.id === page.value)!.title,
  set: (title: string) => switchTo(props.pages.find((entry) => entry.title === title)!.id),
})

async function switchTo(id: string) {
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
  <OptionSwitcher
    v-model="current"
    :options="titles"
    :icons="icons"
    label="Pages"
    labelled
    vertical
  />
</template>
