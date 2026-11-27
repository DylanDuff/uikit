<script setup lang="ts">
import { computed, ref, watch } from "vue"
import { provideWheelProjection } from "@uikit/components/wheel"
import AccentInkwells from "./AccentInkwells.vue"
import CanvasPhoto from "./backdrop/CanvasPhoto.vue"
import CanvasPages from "./canvas/CanvasPages.vue"
import CanvasSection from "./canvas/CanvasSection.vue"
import CanvasToolbar from "./canvas/CanvasToolbar.vue"
import CanvasViewport from "./canvas/CanvasViewport.vue"
import CanvasZoomControls from "./canvas/CanvasZoomControls.vue"
import CanvasSearch from "./search/CanvasSearch.vue"
import { pages } from "./pages"
import { pageTheme } from "./theme"
import ThemeSwitcher from "./ThemeSwitcher.vue"

// The current page lives in the URL hash so a reload stays on it.
const pageFromHash = () => pages.find((page) => `#${page.id}` === location.hash)?.id ?? pages[0].id
const pageId = ref(pageFromHash())
const page = computed(() => pages.find((entry) => entry.id === pageId.value)!)

watch(pageId, (id) => history.replaceState(null, "", `#${id}`), { immediate: true })

// Wheels draw flat on the canvas: real 3D gives every option a GPU layer,
// which every pan and zoom frame pays for (docs/playground.md, Performance).
// The date wheel's "real 3D" state shows the default drum.
provideWheelProjection("flat")
</script>

<template>
  <CanvasViewport>
    <template #backdrop>
      <CanvasPhoto v-if="pageTheme === 'glass'" />
    </template>
    <CanvasSection
      v-for="section in page.sections"
      :id="section.id"
      :key="`${page.id}/${section.id}`"
      :title="section.title"
      :x="section.x"
      :y="section.y"
      :controls="section.controls"
    >
      <component :is="section.component" v-bind="section.props" />
    </CanvasSection>
    <template #overlay>
      <CanvasToolbar position="top-start" label="Pages">
        <CanvasPages v-model="pageId" :pages="pages" />
      </CanvasToolbar>
      <CanvasSearch v-model="pageId" />
      <CanvasToolbar position="bottom-start" label="Theme">
        <ThemeSwitcher />
      </CanvasToolbar>
      <CanvasToolbar position="bottom-center" label="Primary colour">
        <AccentInkwells />
      </CanvasToolbar>
      <CanvasToolbar position="bottom-end" label="Zoom">
        <CanvasZoomControls />
      </CanvasToolbar>
    </template>
  </CanvasViewport>
</template>
